"""Balas komentar otomatis di YouTube, TikTok, Instagram & Facebook.

Alur tiap putaran:
  1. ambil komentar yang belum dibalas dari YouTube Studio, TikTok Studio, dan kotak masuk Meta Business Suite
  2. saring: link, kata kasar, promosi/spam, topik sensitif -> DITAHAN (dicek manual di Studio)
  3. sisanya: minta balasan ke endpoint AI milik user (format OpenAI chat/completions)
  4. kirim balasan lewat browser uploader yang sudah login, catat di _replies.json
  5. Instagram & YouTube: sautan lanjutan yang jelas ngarah ke akun kita ikut dibalas (lihat followups())

Setelan disimpan di _uploader/replies_cfg.json (key API tidak pernah keluar dari laptop).
"""
import hashlib
import json
import random
import re
import time
import urllib.error
import urllib.request

from common import HERE, log, login_wanted, now

CFG_FILE = HERE / "replies_cfg.json"
DEFAULT = {
    "enabled": False,
    "url": "",          # mis. https://api.kamu.com/v1/chat/completions
    "key": "",
    "model": "",
    "style": "",        # tambahan gaya (opsional)
    "max_per_run": 6,   # per platform, biar nggak kelihatan kayak bot
    "platforms": ["youtube", "tiktok", "instagram", "facebook"],
    "followup": True,           # balas sautan lanjutan di bawah balasan kita
    "followup_platforms": ["instagram", "youtube"],
    "followup_since": "",       # diisi otomatis saat pertama jalan: sautan sebelum ini tidak dibalas
    "own_names": ["rakit.sains", "rakit_sains", "@rakit_sains", "Rakit Sains", "apa.jadinyaa"],
}

SYSTEM = """Kamu admin akun "Rakit Sains", channel video pendek sains & teknik (format masalah -> solusi, slogan "Sekarang kamu tahu cara rakitnya").
Tugasmu membalas SATU komentar penonton.
Aturan:
- Bahasa Indonesia santai dan ramah, boleh gaya gaul ringan, tetap sopan. Maksimal 2 kalimat pendek, maksimal 1 emoji.
- Jangan bikin fakta atau angka baru di luar keterangan video. Kalau ragu, jangan sebut angka.
- Jangan janji pasti bikin video tertentu. Kalau penonton request topik, bilang requestnya dicatat dan terima kasih.
- Video perbandingan (A vs B): tanggapi pilihan penonton dengan seru, jangan bilang siapa yang benar.
- Kalau penonton koreksi fakta, terima kasih dan bilang akan dicek, jangan berdebat.
- Jangan sebut kamu AI. Jangan pakai tanda kutip di awal/akhir.
- Tulis HANYA kalimat balasannya. Dilarang menambahkan catatan, alasan, tanda panah, label, atau penjelasan kenapa kamu membalas begitu.
- Kalau penonton bilang suara, gambar, atau isi videonya salah/nggak cocok: minta maaf singkat dan bilang akan dicek. Jangan mengarang alasan.
- Jangan menerjemahkan atau mengulang komentar. Selalu tanggapi penontonnya, walau komentarnya bahasa Inggris (balas tetap bahasa Indonesia).
- Jangan memihak: jangan bilang siapa yang seharusnya menang atau siapa yang benar.
- Kalau komentarnya kasar, spam, promosi, politik, SARA, minta data pribadi, atau kamu nggak yakin cara membalasnya, jawab persis: SKIP"""

LINK = re.compile(r"(https?://|www\.|\.com\b|\.id\b|\.ly\b|wa\.me|t\.me|@\w+\.\w)", re.I)
KASAR = re.compile(r"\b(anjing|anjg|anj|bangsat|bgst|goblok|goblog|tolol|kontol|kntl|memek|ngentot|babi|asu|jancok|jancuk|bajingan|kampret|tai|tahi|idiot|bego|setan)\b", re.I)
SPAM = re.compile(r"\b(follow ?back|folback|cek (bio|profil)|promo|diskon|judi|slot|(?:situs|link|bet|main) gacor|togel|pinjol|investasi|dm aku|cek dm|wa 0|whatsapp|subscribe balik|sub balik|giveaway)\b", re.I)
SENSITIF = re.compile(r"\b(kafir|agama|islam|kristen|katolik|hindu|buddha|yahudi|aseng|pki|komunis|presiden|jokowi|prabowo|gibran|anies|ganjar|dpr|partai|pemilu|pilpres|bunuh diri|mati aja)\b", re.I)


def load_rcfg():
    c = dict(DEFAULT)
    if CFG_FILE.exists():
        c.update(json.loads(CFG_FILE.read_text(encoding="utf-8")))
    return c


def save_rcfg(c):
    CFG_FILE.write_text(json.dumps(c, ensure_ascii=False, indent=1), encoding="utf-8")


def store_path(cfg):
    from pathlib import Path
    return Path(cfg["root"]) / "_replies.json"


def load_store(cfg):
    p = store_path(cfg)
    try:
        st = json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return {"items": []}
    rank = {"sent": 5, "approved": 4, "ignored": 3, "held": 2, "failed": 1}
    best = {}
    for x in st.get("items", []):
        k = cid(x["platform"], x["author"], x["comment"])
        x["id"] = k
        if k not in best or rank.get(x.get("state"), 0) > rank.get(best[k].get("state"), 0):
            best[k] = x
    st["items"] = list(best.values())
    return st


def put(cfg, rec=None, last_run=None):
    """Simpan SATU komentar ke versi file terbaru, supaya klik Kirim/Abaikan di Studio nggak ketimpa bot yang lagi jalan."""
    st = load_store(cfg)
    if rec is not None:
        for i, x in enumerate(st["items"]):
            if x["id"] == rec["id"]:
                st["items"][i] = rec
                break
        else:
            st["items"].append(rec)
    if last_run:
        st["last_run"] = last_run
    save_store(cfg, st)


def save_store(cfg, st):
    st["items"] = st["items"][-500:]
    p = store_path(cfg)
    tmp = p.with_suffix(".tmp")
    tmp.write_text(json.dumps(st, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(p)


def cid(platform, author, text):
    t = re.sub(r"\s+", " ", clean(text)).strip().lower()[:200]   # spasi/baris baru beda tipis = komen yang sama
    return hashlib.sha1(f"{platform}|{author.strip().lower()}|{t}".encode()).hexdigest()[:16]


UI_NOISE = re.compile(r"\s*(Terjemahkan ke bahasa \w+|Lihat terjemahan|Translate to \w+|See translation|Tampilkan versi asli|Show original)\s*$", re.I)


def clean(text):
    return UI_NOISE.sub("", (text or "").strip()).strip()


GAMBAR = "[gambar/GIF]"   # komentar tanpa teks


def plain(s):
    """Buang emoji & rapikan spasi. YouTube Studio menampilkan emoji sebagai gambar, jadi hilang dari teks halaman."""
    s = re.sub(r"[^\w\s.,!?:;'\"()/&%+\-–—]", " ", s or "")
    s = re.sub(r"\s+", " ", s)
    return re.sub(r"\s+([.,!?])", r"\1", s).strip().lower()


def shown(reply, text):
    k = plain(reply)[:30].strip()
    return bool(k) and k in plain(text)


BOCOR = re.compile(r"→|->|=>|```|[\[\]{}<>]|\bskip(?:ped)?\b|\b(?:note|catatan|prompt|system|user|output|alasan|balasan|reasoning)\s*:|\b(?:sebagai ai|as an ai|language model)\b", re.I)


def odd_reply(out, *ctx):
    """Alasan kalau balasan AI kelihatan rusak (catatan internal bocor, kata nyasar), atau None kalau wajar."""
    ref = " ".join(ctx).lower()
    m = BOCOR.search(out)
    if m and m.group(0).strip().lower() not in ref:
        return f"ada teks aneh: {m.group(0).strip()[:20]}"
    if re.search(r"[,!?;][^\W\d_]{2,}", out):
        return "tanda baca nempel ke kata"
    for w in re.findall(r"\b[A-Z]{5,}\b", out):
        if w.lower() not in ref:
            return f"kata nyasar: {w[:20]}"
    if re.search(r"[\u0400-\u04ff\u0600-\u06ff\u0e00-\u0e7f\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]", out):
        return "ada huruf asing"
    if LINK.search(out):
        return "ada link"
    return None


def screen(text):
    """Alasan menahan komentar, atau None kalau aman dibalas otomatis."""
    t = text.strip()
    if not t:
        return "kosong"
    if LINK.search(t):
        return "ada link"
    if KASAR.search(t):
        return "kata kasar"
    if SPAM.search(t):
        return "promosi/spam"
    if SENSITIF.search(t):
        return "topik sensitif"
    return None   # komentar panjang tetap dibalas; yang dikirim ke AI dipotong 1500 karakter


def api_url(u):
    """Terima base URL (…/v1) atau URL lengkap; kalau belum ada path endpoint, tambahkan /chat/completions."""
    u = (u or "").strip().rstrip("/")
    if u.endswith("/chat/completions") or u.endswith("/completions") or u.endswith("/generate") or u.endswith("/reply"):
        return u
    if u.endswith("/v1") or u.count("/") <= 2:
        return u + "/chat/completions"
    return u


def _content(o):
    if not isinstance(o, dict):
        return None
    try:
        ch = o["choices"][0]
        m = ch.get("message") or ch.get("delta") or {}
        return m.get("content") if isinstance(m, dict) else None or ch.get("text")
    except Exception:
        return o.get("reply") or o.get("text") or o.get("output") or None


def parse_body(raw):
    """Baca jawaban API: JSON biasa (boleh ada baris baru mentah), stream SSE (data: ...), atau beberapa JSON berurutan."""
    raw = raw.strip()
    if raw.startswith("data:") or "\ndata:" in raw:
        parts = []
        for ln in raw.splitlines():
            ln = ln.strip()
            if not ln.startswith("data:"):
                continue
            ln = ln[5:].strip()
            if ln == "[DONE]":
                break
            try:
                c = _content(json.loads(ln, strict=False))
                if c:
                    parts.append(c)
            except Exception:
                pass
        return {"reply": "".join(parts)} if parts else raw
    try:
        return json.loads(raw, strict=False)
    except Exception:
        pass
    dec, i, objs = json.JSONDecoder(strict=False), raw.find("{"), []
    while 0 <= i < len(raw):
        try:
            o, j = dec.raw_decode(raw, i)
        except Exception:
            break
        objs.append(o)
        i = raw.find("{", j)
    if objs:
        texts = [c for c in (_content(o) for o in objs) if c]
        return {"reply": "".join(texts)} if len(objs) > 1 and texts else objs[0]
    return raw


def ask_ai(rc, platform, video, author, text, limit, ctx=None):
    """Minta balasan ke endpoint user. Format OpenAI chat/completions; juga terima {"reply": "..."}."""
    sys_prompt = SYSTEM + (f"\nGaya tambahan dari pemilik akun: {rc['style']}" if rc.get("style") else "")
    user = (f"Platform: {platform}\nKeterangan video: {video[:600]}\nNama penonton: {author}\n"
            + (f"Ini obrolan lanjutan. Komentar awal dari {ctx['parent']}: {ctx['parent_text'][:300]}\n"
               f"Balasan kita sebelumnya: {ctx['ours'][:300]}\n"
               "Sekarang penonton nyaut lagi. Tanggapi sautan barunya, nyambung sama obrolan, jangan ngulang balasan sebelumnya. "
               "Kalau sautannya nggak perlu dijawab atau cuma mancing ribut, jawab SKIP.\n" if ctx else "")
            + f"Komentar: {text[:1500]}{' …(dipotong)' if len(text) > 1500 else ''}\n\n"
            + ("Komentarnya panjang: tanggapi satu poin utamanya saja, hargai pendapatnya, tetap singkat.\n" if len(text) > 300 else "")
            + f"Tulis balasannya saja (maksimal {limit} karakter).")
    body = {"messages": [{"role": "system", "content": sys_prompt}, {"role": "user", "content": user}],
            "max_tokens": 1000, "temperature": 0.8, "stream": False}
    if rc.get("model"):
        body["model"] = rc["model"]
    req = urllib.request.Request(api_url(rc["url"]), data=json.dumps(body).encode(), method="POST",
                                 headers={"Content-Type": "application/json",
                                          "Authorization": f"Bearer {rc.get('key', '')}"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTP {e.code} dari {api_url(rc['url'])}: {e.read().decode('utf-8','replace')[:200]}")
    except urllib.error.URLError as e:
        raise RuntimeError(f"nggak bisa nyambung ke {api_url(rc['url'])}: {e.reason}")
    d = parse_body(raw)
    try:
        if d["choices"][0].get("finish_reason") == "length":
            raise RuntimeError("balasan kepotong (finish_reason=length), tidak dikirim")
    except (KeyError, IndexError, TypeError, AttributeError):
        pass
    out = None
    if isinstance(d, dict):
        try:
            out = d["choices"][0]["message"]["content"]
        except Exception:
            try:
                out = d["choices"][0]["text"]
            except Exception:
                out = d.get("reply") or d.get("text") or d.get("output") or d.get("content")
                if isinstance(out, list):  # format Anthropic-like
                    out = "".join(x.get("text", "") for x in out if isinstance(x, dict))
    elif isinstance(d, str):
        out = d
    if not out:
        raise RuntimeError("balasan API kosong / formatnya tidak dikenali")
    out = re.sub(r"\s*\n+\s*", " ", out.strip()).strip('"').strip("“”").strip()
    if out.upper().startswith("SKIP"):
        return None
    if len(out) < 12 or out.lower() == text.strip().lower():
        raise RuntimeError(f"balasan terlalu pendek/aneh, tidak dikirim: {out[:40]}")
    if len(out) > limit:
        cut = out[:limit]
        out = cut[:max(cut.rfind(". "), cut.rfind("! "), cut.rfind("? "), limit // 2) + 1].strip()
    return out


# ======================================================================
# Sautan lanjutan: penonton nyaut lagi di bawah balasan kita.
MAX_LANJUT = 2   # balasan lanjutan per orang dalam satu obrolan
MENTION = re.compile(r"@([\w.\-]+)")
PENDEK = re.compile(r"^(?:w+k[wk]*|(?:ha|he|hi|ho|hu|ah|eh)+h?|x+d+|lo+l|o+ke*y?|o+k|si+p+|ya+|yo+i?|iya+h?|yup|y|g|nah|oh+|hmm+|mantap+|amin+|makasih|thanks?|siap)$", re.I)


def _nm(n):
    return (n or "").strip().lstrip("@").lower()


DETIK = {"s": 1, "dtk": 1, "detik": 1, "m": 60, "min": 60, "mnt": 60, "menit": 60, "minute": 60, "h": 3600, "hr": 3600, "hour": 3600, "jam": 3600,
         "d": 86400, "day": 86400, "hari": 86400, "w": 604800, "week": 604800, "mgg": 604800, "minggu": 604800,
         "bln": 2592000, "bulan": 2592000, "month": 2592000, "thn": 31536000, "tahun": 31536000, "year": 31536000, "y": 31536000, "sec": 1, "second": 1}


def age_seconds(age):
    """Umur komentar dalam detik, dibulatkan ke yang PALING LAMA ("1 jam" bisa 1 jam 59 menit). None = tidak kebaca."""
    a = (age or "").strip().lower()
    if re.search(r"baru saja|just now", a):
        return 60
    m = re.search(r"(\d+)\s*([a-z]+)", a)
    if not m:
        return None
    u = m.group(2)
    sec = DETIK.get(u) or DETIK.get(u.rstrip("s"))
    return (int(m.group(1)) + 1) * sec if sec else None


def followups(thread, own, since_s):
    """thread = {author, text, video, kids:[{author, text, age}]} (kids urut dari yang lama).
    -> sautan yang ngarah ke kita dan belum dibalas. since_s = detik sejak fitur ini nyala."""
    own = {_nm(o) for o in own}
    kids, out = thread.get("kids") or [], []
    tag = lambda t: {x.lower().rstrip(".") for x in MENTION.findall(t or "")}
    for i, k in enumerate(kids):
        me, text = _nm(k["author"]), clean(k.get("text")).replace("\u200b", "").strip()
        if not me or me in own or not text:
            continue
        # balasan kita sebelum sautan ini yang jadi lawan bicaranya
        ours = [j for j in range(i) if _nm(kids[j]["author"]) in own]
        if not ours:
            continue
        last, t = kids[ours[-1]], tag(text)
        if t & own:
            pass                                    # nge-tag akun kita
        elif t:
            continue                                # nge-tag orang lain
        else:                                       # tanpa tag: cuma kalau orang yang kita balas, tepat di bawah balasan kita
            to = tag(last["text"]) or {_nm(thread["author"])}
            if ours[-1] != i - 1 or me not in to:
                continue
        # sudah dibalas? (balasan kita sesudahnya yang nge-tag dia, atau tanpa tag sama sekali)
        if any(_nm(x["author"]) in own and (me in tag(x["text"]) or not tag(x["text"])) for x in kids[i + 1:]):
            continue
        # orang yang sama nyaut beberapa kali: tanggapi yang paling akhir saja
        if any(_nm(x["author"]) == me and tag(x["text"]) & own for x in kids[i + 1:]):
            continue
        n = sum(1 for x in kids if _nm(x["author"]) in own and (me in tag(x["text"]) or (not tag(x["text"]) and me == _nm(thread["author"]))))
        if n >= MAX_LANJUT + (1 if me == _nm(thread["author"]) else 0):
            continue
        age = age_seconds(k.get("age"))
        if age is None or age > since_s:
            continue
        isi = MENTION.sub("", text).strip()
        kata = re.findall(r"\w+", isi)
        if not kata or all(PENDEK.match(w) for w in kata):
            continue
        out.append({"author": k["author"], "text": text, "video": thread.get("video", ""), "lanjut": True,
                    "parent": thread["author"], "parent_text": thread.get("text", ""), "ours": last["text"]})
    return out


def since_seconds(rc):
    """Detik sejak fitur sautan lanjutan nyala (dicatat sekali di replies_cfg.json)."""
    from datetime import datetime
    if not rc.get("followup_since"):
        cur = load_rcfg()
        cur["followup_since"] = rc["followup_since"] = now().isoformat(timespec="seconds")
        save_rcfg(cur)
    return max(0, (now() - datetime.fromisoformat(rc["followup_since"])).total_seconds())


# ======================================================================
# Pengambil komentar + pengirim balasan per platform.
# collect(page) -> [{author, text, video, key}] ; send(page, item, reply) -> True/False
# ======================================================================
YT_INBOX = ("https://studio.youtube.com/channel/{cid}/comments/inbox?filter=%5B%7B%22isDisabled%22%3Afalse%2C%22isPinned%22%3Atrue%2C%22name%22%3A%22SORT_BY%22%2C%22value%22%3A%22SORT_BY_MOST_RELEVANT%22%7D%2C%7B%22name%22%3A%22ENGAGED_STATUS%22%2C%22value%22%3A%5B%22COMMENT_CATEGORY_NOT_ENGAGED%22%5D%7D%2C%7B%22name%22%3A%22PARENT_ENTITY_CONTENT_TYPE%22%2C%22value%22%3A%5B%22PARENT_ENTITY_CONTENT_TYPE_WATCH%22%2C%22PARENT_ENTITY_CONTENT_TYPE_SHORT%22%2C%22PARENT_ENTITY_CONTENT_TYPE_CREATOR_POST%22%5D%7D%5D")


def yt_collect(page, cfg):
    page.goto(YT_INBOX.format(cid=cfg["youtube_channel_id"]), wait_until="domcontentloaded")
    if "studio.youtube.com" not in page.url:
        raise RuntimeError("YouTube belum login")
    try:
        page.wait_for_selector("ytcp-comment-thread", timeout=30000)
    except Exception:
        return []
    page.wait_for_timeout(2000)
    rows = page.evaluate("""() => [...document.querySelectorAll('ytcp-comment-thread')].map(t => ({
        author: ((t.querySelector('#author-text, #name')||{}).innerText||'').trim(),
        text: ((t.querySelector('#content-text')||{}).innerText||'').trim()
            || [...((t.querySelector('#content-text')||document.createElement('i')).querySelectorAll('img'))].map(i => i.alt||'').join('').trim() || '[gambar/GIF]',
        video: ((t.querySelector('#video-title, .video-title, ytcp-comment-video-thumbnail')||{}).innerText||'').trim(),
        replies: t.innerText.match(/(\\d+) balasan/) ? +t.innerText.match(/(\\d+) balasan/)[1] : 0}))""")
    return [r for r in rows if r["author"] and r["text"] and r["replies"] == 0]


YT_SEMUA = ("https://studio.youtube.com/channel/{cid}/comments/inbox?filter=%5B%7B%22isDisabled%22%3Afalse%2C%22isPinned%22%3Atrue%2C%22name%22%3A%22SORT_BY%22%2C%22value%22%3A%22SORT_BY_NEWEST%22%7D%5D")
YT_THREADS = r"""() => [...document.querySelectorAll('ytcp-comment-thread')].map(t => {
  const one = c => ({author: ((c.querySelector('#metadata #name')||{}).innerText||'').trim(),
    text: ((c.querySelector('#content-text')||{}).innerText||'').trim(),
    age: ((c.querySelector('#metadata')||{}).innerText||'').replace(/\s+/g,' ').split('•').pop().trim()});
  const cs = [...t.querySelectorAll('ytcp-comment')].filter(c => c.getClientRects().length);
  if (!cs.length) return null;
  const m = cs[0].innerText.match(/(\d+) balasan/);
  return {...one(cs[0]), video: ((t.querySelector('#video-title')||{}).innerText||'').trim(), n: m ? +m[1] : 0, kids: cs.slice(1).map(one)};
}).filter(t => t && t.author)"""


def yt_scroll(page, visit, steps=20):
    """Daftar komentar YouTube cuma memuat ±5 baris: scroll pelan sambil memanggil visit(). Berhenti kalau visit() -> True."""
    diam = 0
    for _ in range(steps):
        if visit():
            return True
        moved = page.evaluate("""() => { const t = document.querySelector('ytcp-comment-thread'); let e = t;
            while (e && e !== document.body) { if (e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)) break; e = e.parentElement; }
            if (!e || e === document.body) e = document.scrollingElement;
            const a = e.scrollTop; e.scrollTop = a + Math.max(300, e.clientHeight * 0.7); return e.scrollTop - a; }""")
        page.wait_for_timeout(1600)
        diam = diam + 1 if moved < 5 else 0
        if diam >= 2:
            break
    return bool(visit())


def yt_followups(page, cfg, rc):
    page.goto(YT_SEMUA.format(cid=cfg["youtube_channel_id"]), wait_until="domcontentloaded")
    try:
        page.wait_for_selector("ytcp-comment-thread", timeout=30000)
    except Exception:
        return []
    page.wait_for_timeout(2500)
    seen = {}

    def visit():
        for t in page.evaluate(YT_THREADS):
            k = (t["author"], t["text"][:80], t["video"])
            if k not in seen or len(t["kids"]) >= len(seen[k]["kids"]):
                seen[k] = t
    yt_scroll(page, visit)
    out, since = [], since_seconds(rc)
    for t in seen.values():
        if len(t["kids"]) < t["n"]:   # balasannya belum kebuka semua: jangan nebak, bisa dobel
            continue
        out += followups(t, rc["own_names"], since)
    log(f"  balas youtube: {len(seen)} obrolan dicek, {len(out)} sautan lanjutan")
    return out


def yt_send_lanjut(page, cfg, rc, it, reply):
    page.goto(YT_SEMUA.format(cid=cfg["youtube_channel_id"]), wait_until="domcontentloaded")
    page.wait_for_selector("ytcp-comment-thread", timeout=30000)
    page.wait_for_timeout(2500)
    got = {}

    def visit():
        for t in page.evaluate(YT_THREADS):
            if t["author"] == it["parent"] and t["text"] == it["parent_text"] and len(t["kids"]) >= t["n"]:
                if any(f["author"] == it["author"] and clean(f["text"]) == it["text"] for f in followups(t, rc["own_names"], 10**9)):
                    got["ok"] = True
                    return True
                if any(k["author"] == it["author"] for k in t["kids"]):
                    got["done"] = True
                    return True
    yt_scroll(page, visit)
    if got.get("done"):
        raise RuntimeError("sudah dibalas (dicek ulang sebelum kirim)")
    if not got.get("ok"):
        raise RuntimeError(f"sautan {it['author']} tidak ketemu")
    c = (page.locator("ytcp-comment-replies ytcp-comment")
         .filter(has=page.locator("#metadata #name").filter(has_text=_exact(it["author"])))
         .filter(has=page.locator("#content-text").filter(has_text=MENTION.sub("", it["text"]).strip()[:40])))
    if c.count() != 1:
        raise RuntimeError(f"sautan {it['author']} tidak ketemu pasti ({c.count()} cocok)")
    c = c.first
    c.scroll_into_view_if_needed()
    c.locator("#reply-button").first.click()
    page.wait_for_timeout(1200)
    c.locator("ytcp-commentbox textarea").first.fill("@" + it["author"].lstrip("@") + " " + reply)
    page.wait_for_timeout(500)
    c.locator("ytcp-commentbox #submit-button").first.click()
    it["clicked"] = True
    for _ in range(8):
        page.wait_for_timeout(1500)
        kids = page.evaluate(YT_THREADS)
        if any(shown(reply, k["text"]) for t in kids for k in t["kids"]):
            return True
    return False


def _exact(name):
    return re.compile(r"^\s*" + re.escape(name.strip()) + r"\s*$")


def yt_send(page, it, reply):
    # cari thread berdasarkan NAMA PENONTON + ISI KOMENTAR di elemen masing-masing
    # (jangan has_text di seluruh thread: judul video ikut kebaca, bisa nyasar ke komen lain)
    th = (page.locator("ytcp-comment-thread")
          .filter(has=page.locator("#author-text, #name").filter(has_text=_exact(it["author"]))))
    if re.search(r"\w", it["text"]) and it["text"] != GAMBAR:   # emoji/GIF tidak terbaca sebagai teks: cukup nama penonton
        th = th.filter(has=page.locator("#content-text").filter(has_text=it["text"][:40]))
    if th.count() != 1:
        raise RuntimeError(f"komentar {it['author']} tidak ketemu pasti ({th.count()} cocok)")
    th = th.first
    th.scroll_into_view_if_needed()
    top = th.locator("ytcp-comment").first
    top.get_by_role("button", name="Balas").first.click()
    page.wait_for_timeout(1200)
    box = th.locator("ytcp-commentbox textarea").first
    box.fill(reply)
    page.wait_for_timeout(500)
    th.locator("ytcp-commentbox #submit-button").first.click()
    it["clicked"] = True
    for _ in range(8):   # tunggu sampai balasannya muncul di thread
        page.wait_for_timeout(1500)
        if shown(reply, th.inner_text()):
            return True
    return False


TT_COMMENTS = "https://www.tiktok.com/tiktokstudio/comment"
TT_CELL = '[data-tt="components_CommentCell_FlexColumn"]'


TT_REPLY = re.compile(r"^(Reply|Balas|Jawab)$", re.I)
TT_DEL = re.compile(r"^(Delete|Hapus)$", re.I)
# umur yang masih < 1 minggu. "5m" sengaja tidak masuk (bisa menit / minggu): dibalas setelah lewat 1 jam
TT_BARU = re.compile(r"\d+\s*(d|h|hr|hrs|hari|j|jam|days?|hours?|mnt|menit|min|mins|dtk|detik|s)\b", re.I)


def tt_parse(cells):
    """[nama, ·, umur, komentar, likes, (Lihat n jawaban), Jawab, Hapus, keterangan video] -> yang belum dibalas.
    Baris tambahan di antara likes dan Jawab = sudah ada balasan."""
    out, aneh = [], []
    for c in cells:
        ri = next((i for i, x in enumerate(c) if i >= 5 and TT_REPLY.match(x)), None)
        if len(c) < 7 or c[1] != "·" or ri is None:
            aneh.append(c)
            continue
        if ri > 5 or any(x in ("Creator", "Kreator") for x in c[:3]) or not TT_BARU.search(c[2]):
            continue
        out.append({"author": c[0], "text": c[3], "video": c[-1] if not TT_DEL.match(c[-1]) else ""})
    return out, aneh


def tt_collect(page, cfg):
    page.goto(TT_COMMENTS, wait_until="commit", timeout=90000)
    if "tiktokstudio" not in page.url:
        raise RuntimeError("TikTok belum login")
    try:
        page.wait_for_selector(TT_CELL, timeout=30000)
    except Exception:
        body = re.sub(r"\s+", " ", page.evaluate("() => document.body.innerText"))[:120]
        raise RuntimeError(f"daftar komentar tidak muncul (login/captcha?): {body}")
    page.wait_for_timeout(2500)
    cells = page.evaluate(f"""() => [...document.querySelectorAll('{TT_CELL}')].map(c => c.innerText.split('\\n').map(s=>s.trim()).filter(Boolean))""")
    cells = [c for c in cells if c]
    out, aneh = tt_parse(cells)
    log(f"  balas tiktok: {len(cells)} komentar terbaca, {len(out)} belum dibalas (umur: {', '.join(dict.fromkeys(c[2] for c in cells if len(c) > 2))[:90]})")
    if aneh:
        log(f"  balas tiktok: {len(aneh)} komentar formatnya nggak dikenal, mis. {' | '.join(aneh[0])[:150]}")
    return out


def tt_send(page, it, reply):
    cells = page.locator(TT_CELL).filter(has_text=it["text"][:60]).filter(has_text=it["author"])
    # pilih sel yang baris pertamanya persis nama penonton & baris ke-4 persis komentarnya
    idx = cells.evaluate_all("""(els, a) => els.map((c, i) => [i, c.innerText.split('\\n').map(s => s.trim()).filter(Boolean)])
        .filter(([i, l]) => l[0] === a[0] && l[3] === a[1] && (!a[2] || l.includes(a[2]))).map(([i]) => i)""",
                             [it["author"], it["text"], it.get("video", "")])   # komentar sama di 2 video: bedakan lewat videonya
    if len(idx) != 1:
        raise RuntimeError(f"komentar {it['author']} tidak ketemu pasti ({len(idx)} cocok)")
    cell = cells.nth(idx[0])
    cell.scroll_into_view_if_needed()
    cell.get_by_text(TT_REPLY).first.click()
    page.wait_for_timeout(1000)
    ta = cell.locator('[data-tt="components_CommentInputEditor_FlexRow"] textarea').first
    ta.click()
    ta.type(reply[:150], delay=25)
    page.wait_for_timeout(600)
    cell.locator('button[data-tt="components_CommentInputEditor_TUXButton"]').first.click()
    it["clicked"] = True
    for _ in range(8):   # terkirim = kotak ketiknya kosong lagi / tertutup
        page.wait_for_timeout(1000)
        if page.get_by_text(re.compile(r"Comment posted|(Komentar|Jawaban|Balasan) (diposting|dikirim|terkirim)", re.I)).count():
            return True
        try:
            if not ta.count() or not (ta.input_value(timeout=3000) or "").strip():
                return True
        except Exception:   # kotaknya keburu tertutup
            return True
    return False


def mbs_url(cfg, kind):
    return (f"https://business.facebook.com/latest/inbox/{kind}?asset_id={cfg['meta_asset_id']}"
            f"&business_id={cfg['meta_business_id']}&mailbox_id={cfg['meta_asset_id']}")


MBS_PARSE = r"""(own) => {
  const meta = /^(\d+\s*(dtk|detik|mnt|menit|jam|hari|mgg|minggu|bln|bulan|thn|tahun|[smhdw])|sekitar .*|\d+ suka|baru saja|kemarin)$/i;
  const blocks = [];
  const dateRe = /^(senin|selasa|rabu|kamis|jumat|sabtu|minggu|monday|tuesday|wednesday|thursday|friday|saturday|sunday),? .*\d{4}/i;
  for (const b of [...document.querySelectorAll('a,div[role=button]')].filter(e => e.innerText && e.innerText.trim() === 'Balas')) {
    let c1 = b, lines = [], bi = -1;
    for (let k = 0; k < 10 && c1.parentElement; k++) {   // naik sampai ketemu blok satu komentar
      c1 = c1.parentElement;
      lines = c1.innerText.split('\n').map(s => s.trim()).filter(s => s && s !== '​');
      bi = lines.indexOf('Balas');
      // baris umur / "1 suka" saja belum cukup: naik terus sampai nama penontonnya ikut
      if (bi >= 2 && !meta.test(lines[0])) break;
    }
    if (bi < 2 || meta.test(lines[0]) || lines.filter(l => l === 'Balas').length > 1) continue;
    const author = lines[0];
    const age = lines.slice(1, bi).filter(l => meta.test(l) && !/suka$/i.test(l))[0] || '';
    const body = [];
    for (const l of lines.slice(1, bi)) {
      if (l === '·' || dateRe.test(l)) continue;
      if (meta.test(l)) { if (body.length) break; else continue; }
      body.push(l);
    }
    blocks.push({c1, author, age, text: body.join(' '), x: c1.getBoundingClientRect().x});
  }
  const minX = Math.min(...blocks.map(b => b.x));
  const isOwn = n => own.some(o => n.toLowerCase() === o.toLowerCase());
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const t = blocks[i];
    if (t.x > minX + 15 || isOwn(t.author)) continue;   // balasan bertingkat / komentar kita sendiri
    let replied = false;
    const kids = [];
    for (let j = i + 1; j < blocks.length && blocks[j].x > minX + 15; j++) {   // balasan di bawah komentar ini
      if (isOwn(blocks[j].author)) replied = true;
      kids.push({author: blocks[j].author, text: blocks[j].text, age: blocks[j].age});
    }
    out.push({author: t.author, text: t.text, age: t.age, replied, kids});
  }
  return out;
}"""


MBS_EXPAND = r"""() => {
  const els = [...document.querySelectorAll('a,div[role=button],span')]
    .filter(e => /^Lihat (\d+ )?balasan/.test((e.innerText||'').trim()))
    .filter(e => ![...e.querySelectorAll('*')].some(c => /^Lihat (\d+ )?balasan/.test((c.innerText||'').trim())));
  els.forEach(e => e.click());
  return els.length;
}"""

MBS_CLICK_REPLY = r"""([author, text, nested]) => {
  const meta = /^(\d+\s*(dtk|detik|mnt|menit|jam|hari|mgg|minggu|bln|bulan|thn|tahun|[smhdw])|sekitar .*|\d+ suka|baru saja|kemarin)$/i;
  const norm = s => (s||'').replace(/\s+/g,' ').trim().toLowerCase();
  const cands = [];
  for (const b of [...document.querySelectorAll('a,div[role=button]')].filter(e => (e.innerText||'').trim() === 'Balas')) {
    let c1 = b, lines = [];
    for (let k = 0; k < 10 && c1.parentElement; k++) {
      c1 = c1.parentElement;
      lines = c1.innerText.split('\n').map(s => s.trim()).filter(s => s && s !== '​');
      if (lines.indexOf('Balas') >= 2 && !meta.test(lines[0])) break;
    }
    if (lines.indexOf('Balas') < 2) continue;
    if (norm(lines[0]) !== norm(author)) continue;
    cands.push({b, x: c1.getBoundingClientRect().x, hit: norm(c1.innerText).includes(norm(text).slice(0, 40))});
  }
  if (!cands.length) return false;
  const minX = Math.min(...cands.map(c => c.x));
  if (nested) {   // sautan lanjutan: isinya harus cocok persis, dan cuma satu
    const hit = cands.filter(c => c.hit);
    if (hit.length !== 1) return false;
    hit[0].b.scrollIntoView({block: 'center'});
    hit[0].b.click();
    return true;
  }
  const pick = cands.find(c => c.hit && c.x <= minX + 15) || cands.find(c => c.x <= minX + 15);
  pick.b.scrollIntoView({block: 'center'});
  pick.b.click();
  return true;
}"""


THREAD_IG = re.compile(r"(commented|mengomentari)$")
THREAD_FB = re.compile(r"^[^\n]{1,60} - \S")


def mbs_collect(page, cfg, kind, rc):
    page.goto(mbs_url(cfg, kind), wait_until="domcontentloaded")
    if "business.facebook.com" not in page.url:
        raise RuntimeError("Meta belum login")
    page.wait_for_timeout(7000)
    pat = THREAD_FB if kind == "facebook" else THREAD_IG
    threads = page.get_by_text(pat)
    n = min(threads.count(), 12)
    log(f"  balas {kind}: {threads.count()} thread komentar terbaca")
    found = []
    for i in range(n):
        try:
            th = threads.nth(i)
            find = (th.inner_text() or "").strip()[:40]
            title = th.evaluate("e=>{let p=e;for(let k=0;k<8&&p.parentElement;k++){p=p.parentElement;if(p.innerText.split('\\n').length>=(%d))break;}return p.innerText.split('\\n')[0]}" % (4 if kind == "facebook" else 2))
            th.click()
            page.wait_for_timeout(3500)
            # buka semua "Lihat balasan" supaya kelihatan siapa yang sudah membalas.
            # Klik cuma elemen terdalam (dulu elemen bertumpuk ikut diklik -> buka lalu tutup lagi).
            left = 1
            for _ in range(4):
                left = page.evaluate(MBS_EXPAND)
                if not left:
                    break
                page.wait_for_timeout(2000)
            if left:
                log(f"  balas {kind}: thread {i} dilewati (balasan tidak bisa dibuka, takut dobel)")
                continue
            for r in page.evaluate(MBS_PARSE, rc["own_names"]):
                if not r["replied"] and r["text"]:
                    found.append({"author": r["author"], "text": r["text"], "video": title, "thread": i, "find": find})
                if rc.get("followup") and kind in rc["followup_platforms"]:
                    for f in followups({**r, "video": title}, rc["own_names"], since_seconds(rc)):
                        found.append({**f, "thread": i, "find": find})
        except Exception as e:
            log(f"  balas {kind}: thread {i} dilewati ({str(e).splitlines()[0][:80]})")
    return found


def mbs_send(page, cfg, kind, it, reply):
    # buka ulang kotak masuk & cari thread lewat judul videonya (urutan thread bisa berubah)
    page.goto(mbs_url(cfg, kind), wait_until="domcontentloaded")
    page.wait_for_timeout(6000)
    title = (it.get("find") or it.get("video") or "").strip()[:30]
    th = None
    if title:
        cand = page.get_by_text(title, exact=False)
        if cand.count():
            th = cand.first
    if th is None:
        th = page.get_by_text(THREAD_FB if kind == "facebook" else THREAD_IG).nth(it["thread"])
    th.scroll_into_view_if_needed(timeout=15000)
    th.click(timeout=15000)
    page.wait_for_timeout(3500)
    for _ in range(4):
        if not page.evaluate(MBS_EXPAND):
            break
        page.wait_for_timeout(2000)
    # cek lagi tepat sebelum kirim: kalau ternyata sudah dibalas (mis. manual), jangan kirim
    own = load_rcfg()["own_names"]
    rows = page.evaluate(MBS_PARSE, own)
    if it.get("lanjut") and not any(clean(f["text"]) == it["text"] and f["author"] == it["author"]
                                    for r in rows for f in followups(r, own, 10**9)):
        raise RuntimeError("sudah dibalas (dicek ulang sebelum kirim)")
    for r in rows:
        if not it.get("lanjut") and r["author"].lower() == it["author"].lower() and r["replied"]:
            raise RuntimeError("sudah dibalas (dicek ulang sebelum kirim)")
    if not page.evaluate(MBS_CLICK_REPLY, [it["author"], it["text"], bool(it.get("lanjut"))]):
        raise RuntimeError("tombol Balas untuk komentar ini tidak ketemu")
    page.wait_for_timeout(800)
    # kolom balasan cuma punya aria-placeholder (tanpa label), jadi cari lewat CSS
    box = page.locator('[aria-placeholder^="Balas sebagai"], [aria-placeholder^="Reply as"], '
                       '[aria-placeholder*="Tambahkan komentar"], [aria-placeholder*="Add a comment"], '
                       '[placeholder*="Tambahkan komentar"], [placeholder*="Add a comment"]').first
    box.click(timeout=15000)
    page.keyboard.press("End")
    try:
        cur = (box.input_value() or "").strip()
    except Exception:
        cur = (box.inner_text() or "").strip()
    mention = "@" + it["author"].lstrip("@")
    page.keyboard.type((" " if cur else mention + " ") + reply if not cur.lower().startswith(mention.lower()) else " " + reply, delay=20)
    page.keyboard.press("Enter")
    it["clicked"] = True
    for _ in range(6):
        page.wait_for_timeout(1500)
        if shown(reply, page.inner_text("body")):
            return True
    return False


# ======================================================================
def draft(rc, plat, it):
    """Minta balasan ke AI; kalau hasilnya aneh coba sekali lagi. -> (balasan, alasan_ditahan)"""
    why = None
    for _ in range(2):
        out = ask_ai(rc, plat, it.get("video", ""), it["author"], it["text"], 150 if plat == "tiktok" else 300, it if it.get("lanjut") else None)
        if not out:
            return None, "AI ragu (SKIP)"
        why = odd_reply(out, it["text"], it.get("video", ""), it["author"])
        if not why:
            return out, None
        log(f"balas {plat}: draf buat {it['author']} ditolak ({why})")
    return out, f"balasan AI aneh ({why}), edit dulu"


def run(ctx, cfg):
    rc = load_rcfg()
    if not rc.get("enabled") or not rc.get("url"):
        return
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    page.set_default_timeout(45000)
    stamp = lambda: now().isoformat(timespec="seconds")
    for plat in rc["platforms"]:
        if login_wanted(cfg):
            log("ada permintaan login dari Studio, balas komentar dilanjut nanti")
            break
        try:
            if plat == "youtube":
                items = yt_collect(page, cfg)
                if rc.get("followup") and plat in rc["followup_platforms"]:
                    try:
                        items += yt_followups(page, cfg, rc)
                    except Exception as e:
                        log(f"balas youtube: gagal cek sautan lanjutan ({str(e).splitlines()[0][:150]})")
                    if any(not x.get("lanjut") for x in items):
                        yt_collect(page, cfg)   # balik ke daftar "belum dibalas": yt_send mencari komentar di halaman itu
                        items.sort(key=lambda x: bool(x.get("lanjut")))   # komentar utama dulu, baru sautan (pindah halaman)
            elif plat == "tiktok":
                items = tt_collect(page, cfg)
            elif plat in ("instagram", "facebook"):
                items = mbs_collect(page, cfg, plat, rc)
            else:
                continue
        except Exception as e:
            log(f"balas {plat}: gagal ambil komentar ({str(e).splitlines()[0][:220]})")
            continue
        sent = 0
        for it in items:
            if sent >= rc["max_per_run"]:
                break
            it["text"] = clean(it["text"])
            k = cid(plat, it["author"], it["text"])
            prev = next((x for x in load_store(cfg)["items"] if x["id"] == k), None)   # selalu baca versi terbaru
            if prev and prev["state"] in ("sent", "ignored", "held") and prev.get("reason") != "terlalu panjang":
                continue
            if prev and prev["state"] == "failed" and prev.get("tries", 0) >= 2:
                continue
            rec = prev or {"id": k, "platform": plat, "author": it["author"], "comment": it["text"], "video": it.get("video", "")[:200]}
            if it.get("lanjut"):
                rec.update(lanjut=True, ours=it["ours"][:200])
            if prev and prev["state"] == "approved":
                reply = prev["reply"]
            else:
                why = "komentar gambar/GIF, balas manual" if it["text"] == GAMBAR else screen(it["text"])
                reply = None
                if not why:
                    try:
                        reply, why = draft(rc, plat, it)
                    except Exception as e:
                        log(f"balas {plat}: API gagal ({str(e).splitlines()[0][:120]})")
                        rec.update(state="failed", reason="API: " + str(e)[:120], tries=rec.get("tries", 0) + 1, at=stamp())
                        put(cfg, rec)
                        continue
                if why:
                    rec.update(state="held", reason=why, at=stamp())
                    if reply:
                        rec["reply"] = reply
                    put(cfg, rec)
                    log(f"balas {plat}: komentar {it['author']} ditahan ({why})")
                    continue
            err = None
            try:
                if plat == "youtube":
                    ok = yt_send_lanjut(page, cfg, rc, it, reply) if it.get("lanjut") else yt_send(page, it, reply)
                elif plat == "tiktok":
                    ok = tt_send(page, it, reply)
                else:
                    ok = mbs_send(page, cfg, plat, it, reply)
            except Exception as e:
                ok, err = False, str(e).splitlines()[0][:120]
                if err.startswith("sudah dibalas"):
                    rec.update(state="ignored", reason=err, at=stamp())
                    put(cfg, rec)
                    log(f"balas {plat}: {it['author']} ternyata sudah dibalas, dilewati")
                    continue
            rec.update(reply=reply, at=stamp())
            if ok:
                rec["state"] = "sent"
                rec.pop("reason", None)
                sent += 1
                log(f"balas {plat}: {it['author']} ✓")
            elif it.get("clicked"):   # tombol kirim sudah ditekan: jangan pernah diulang otomatis (bisa dobel)
                rec.update(state="failed", tries=9, reason="sudah dikirim tapi belum kelihatan di halaman. Cek manual, nggak diulang biar nggak dobel")
                log(f"balas {plat}: {it['author']} terkirim tapi belum kelihatan, cek manual")
            else:
                rec.update(state="failed", tries=rec.get("tries", 0) + 1, reason="belum terkirim: " + (err or "tidak diketahui"))
                log(f"balas {plat}: kirim ke {it['author']} gagal ({rec['reason'][:110]})")
            put(cfg, rec)
            time.sleep(random.uniform(8, 20))  # jeda biar wajar
    put(cfg, last_run=stamp())


def test_api(text="Keren banget videonya bang, bahas kereta api dong"):
    rc = load_rcfg()
    return ask_ai(rc, "youtube", "Jembatan Suramadu: 5,4 km di atas laut", "penonton", text, 300)
