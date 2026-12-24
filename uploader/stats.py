"""Ambil angka views/likes/komentar dari YouTube Studio, TikTok Studio dan Meta Business Suite
pakai browser uploader yang sudah login. Hasil: <root>/_stats.json (dibaca dashboard di Studio UI).
Cuma membaca, tidak mengubah apa pun di akun."""
import base64
import json
import re
import time

from common import log, login_wanted, now

YT = "https://studio.youtube.com/channel/{cid}/videos/short"
TT = "https://www.tiktok.com/tiktokstudio/content"
MBS = "https://business.facebook.com/latest/insights/content?asset_id={aid}&business_id={bid}"


def num(s):
    """'1.619' / '1,2K' / '1.2K' / '‑‑' / '973' -> int"""
    if s is None:
        return None
    s = str(s).strip().replace("‑", "-").replace("​", "")
    if not s or s.startswith("-"):
        return None
    m = re.match(r"^([\d.,]+)\s*([KkMmRrJjTtBb]{0,3})", s)
    if not m:
        return None
    v, suf = m.group(1), m.group(2).lower()
    if suf:
        v = float(v.replace(",", "."))
        mult = {"k": 1e3, "rb": 1e3, "m": 1e6, "jt": 1e6, "b": 1e9}.get(suf, 1)
        return int(round(v * mult))
    return int(re.sub(r"[.,]", "", v))


PUTUS = re.compile(r"net::ERR|Timeout \d+ms|interrupted by another navigation", re.I)


def _ulang(fn, *a, kali=3):
    """Internet laptop putus / pindah WiFi sebentar: tunggu lalu coba lagi, jangan langsung dianggap gagal."""
    for i in range(kali):
        try:
            return fn(*a)
        except Exception as e:
            if i == kali - 1 or not PUTUS.search(str(e)) or login_wanted(a[-1]):
                raise
            log(f"  koneksi putus ({str(e).splitlines()[0][:60]}), dicoba lagi")
            time.sleep(10)


def _login_wall(page, host_ok):
    return host_ok not in page.url


def youtube(page, cfg):
    page.goto(YT.format(cid=cfg["youtube_channel_id"]), wait_until="domcontentloaded")
    if _login_wall(page, "studio.youtube.com"):
        raise RuntimeError("belum login")
    page.wait_for_selector("ytcp-video-row", timeout=45000)
    page.wait_for_timeout(1500)
    rows = page.evaluate("""() => [...document.querySelectorAll('ytcp-video-row')].map(r => ({
        title: (r.querySelector('#video-title')||{}).innerText || '',
        vis: ((r.querySelector('.tablecell-visibility')||{}).innerText||'').trim(),
        date: ((r.querySelector('.tablecell-date')||{}).innerText||'').split('\\n')[0],
        views: ((r.querySelector('.tablecell-views')||{}).innerText||'').trim(),
        likes: ((r.querySelector('.tablecell-likes')||{}).innerText||'').trim(),
        comments: ((r.querySelector('.tablecell-comments')||{}).innerText||'').trim(),
        vid: (((r.querySelector('a[href*="/video/"]')||{getAttribute(){return ''}}).getAttribute('href')||'').match(/video[/]([\\w-]{11})/)||[])[1]||''}))""")
    # YouTube Studio membagi per halaman (±30 video): klik "berikutnya" sampai habis.
    for _ in range(20):
        nxt = page.locator("#navigate-after")
        if not nxt.count() or nxt.first.get_attribute("aria-disabled") == "true" or not nxt.first.is_visible():
            break
        first = rows[0]["title"] if rows else ""
        nxt.first.click()
        try:
            page.wait_for_function("t => { const e = document.querySelector('ytcp-video-row #video-title'); return e && e.innerText !== t; }", arg=first, timeout=15000)
        except Exception:
            break
        page.wait_for_timeout(1500)
        rows += page.evaluate("""() => [...document.querySelectorAll('ytcp-video-row')].map(r => ({
            title: (r.querySelector('#video-title')||{}).innerText || '',
            vis: ((r.querySelector('.tablecell-visibility')||{}).innerText||'').trim(),
            date: ((r.querySelector('.tablecell-date')||{}).innerText||'').split('\\n')[0],
            views: ((r.querySelector('.tablecell-views')||{}).innerText||'').trim(),
            likes: ((r.querySelector('.tablecell-likes')||{}).innerText||'').trim(),
            comments: ((r.querySelector('.tablecell-comments')||{}).innerText||'').trim(),
        vid: (((r.querySelector('a[href*="/video/"]')||{getAttribute(){return ''}}).getAttribute('href')||'').match(/video[/]([\\w-]{11})/)||[])[1]||''}))""")
    out = []
    for r in rows:
        if r["vis"].lower().startswith(("draf", "draft")):
            continue
        out.append({"title": r["title"].strip(), "date": r["date"], "views": num(r["views"]),
                    "likes": num(r["likes"]), "comments": num(r["comments"]), "vid": r.get("vid", "")})
    return out


def tiktok(page, cfg):
    page.goto(TT, wait_until="domcontentloaded")
    if _login_wall(page, "tiktokstudio"):
        raise RuntimeError("belum login")
    sel = '[data-tt="components_PostTable_Container"] [data-tt="components_RowLayout_FlexRow"]'
    page.wait_for_selector(sel, timeout=45000)
    page.wait_for_timeout(2500)
    # Tabelnya virtual: cuma ±8 baris di DOM, sisanya muncul saat kotak tabel di-scroll. Scroll pelan & kumpulkan.
    rows = page.evaluate(f"""async () => {{
        const sel = '{sel}', seen = new Map();
        const grab = () => {{ let n = 0; document.querySelectorAll(sel).forEach(r => {{
            const c = r.innerText.split('\\n').filter(Boolean);
            if (c.length >= 7 && /^\\d+:\\d\\d$/.test(c[0])) {{ const k = c[2] + '|' + c[1].slice(0, 40), im = (r.querySelector('img')||{{}}).src || ''; if (!seen.has(k)) {{ seen.set(k, [c, im]); n++; }} else if (im) seen.get(k)[1] = im; }} }}); return n; }};
        const scroller = () => {{ let e = document.querySelector(sel); while (e && e !== document.body) {{
            const cs = getComputedStyle(e); if (e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(cs.overflowY)) return e; e = e.parentElement; }}
            return null; }};
        grab(); let still = 0, box = null;
        for (let i = 0; i < 200 && still < 6; i++) {{
            box = scroller();
            if (box) box.scrollTop += 250;
            else {{ const rs = document.querySelectorAll(sel); if (rs.length) rs[rs.length - 1].scrollIntoView({{block: 'center'}}); window.scrollBy(0, 250); }}
            await new Promise(r => setTimeout(r, 700));
            still = grab() === 0 ? still + 1 : 0;
        }}
        return {{rows: [...seen.values()]}};
    }}""")
    log(f"  tiktok: {len(rows['rows'])} video terbaca")
    rows = rows["rows"]
    out = []
    for c, img in rows:
        # [durasi, caption, tanggal, privasi, views, likes, komentar]
        if len(c) < 7 or not re.match(r"^\d+:\d\d$", c[0]):
            continue
        out.append({"title": c[1].strip(), "date": c[2], "views": num(c[-3]), "likes": num(c[-2]), "comments": num(c[-1]), "_img": img})
    return out


def meta(page, cfg):
    page.goto(MBS.format(aid=cfg["meta_asset_id"], bid=cfg["meta_business_id"]), wait_until="domcontentloaded")
    if _login_wall(page, "business.facebook.com"):
        raise RuntimeError("belum login")
    page.wait_for_selector('[role="row"]', timeout=60000)
    page.wait_for_timeout(4000)
    # Tabel MBS memuat baris tambahan tiap di-scroll ke bawah: scroll sampai jumlah baris berhenti bertambah.
    rows = page.evaluate("""async () => {
        const scroller = () => { let e = document.querySelector('[role="row"]');
            while (e && e !== document.body) { const cs = getComputedStyle(e);
                if (e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(cs.overflowY)) return e; e = e.parentElement; } return null; };
        let last = -1, still = 0;
        for (let i = 0; i < 80 && still < 4; i++) {
            const b = scroller(); if (b) b.scrollTop = b.scrollHeight; else window.scrollTo(0, document.body.scrollHeight);
            await new Promise(r => setTimeout(r, 1200));
            const n = document.querySelectorAll('[role="row"]').length; still = n === last ? still + 1 : 0; last = n;
        }
        return [...document.querySelectorAll('[role="row"]')].map(r => [r.innerText.split('\\n').filter(s => s && s !== '\\u200b'),
            ([...r.querySelectorAll('img')].map(i => i.src).find(u => /cdninstagram|fbcdn/.test(u) && !/static\\./.test(u)) || '')]);
    }""")
    log(f"  meta: {max(0, len(rows) - 1)} baris dimuat")
    out = []
    date_re = re.compile(r"^\d{1,2} \w+( \d{4})? \d{1,2}:\d\d$")
    # kolom dibaca dari judul tabel (urutan kolom MBS bisa berubah)
    head = rows[0][0] if rows else []
    col = {h.strip().lower(): i - 2 for i, h in enumerate(head) if i >= 2}
    def ci(*names, d=None):
        for n in names:
            for h, i in col.items():
                if h.startswith(n):
                    return i
        return d
    iv, il, ic, ish = ci("tayangan", d=0), ci("suka", d=4), ci("komentar", d=5), ci("berbagi", d=6)
    for c, img in rows[1:]:
        di = next((i for i, x in enumerate(c) if date_re.match(x)), None)
        if di is None or len(c) < 3 or c[1].lower().startswith("cerita"):
            continue  # story tidak dihitung
        if re.match(r"^(Cerita Anda|Postingan ini tidak memiliki teks|Rakit Sains (memperbarui|menambahkan))", c[0]):
            continue  # bukan video (story, foto profil/sampul)
        acct = " ".join(c[2:di])
        v = c[di + 1:]
        # kolom: tayangan, jangkauan, pemirsa, interaksi, suka, komentar, berbagi, ...
        g = lambda i: num(v[i]) if len(v) > i else None
        where = "FB+IG" if "Dicrossposting" in acct else ("IG" if "rakit.sains" in acct and "Rakit Sains" not in acct else "FB")
        out.append({"title": c[0].strip(), "date": c[di], "where": where, "views": g(iv), "likes": g(il), "comments": g(ic), "shares": g(ish), "_img": img})
    uniq = {}
    for x in out:  # baris yang sama bisa muncul dua kali saat tabel dimuat ulang
        uniq.setdefault((x["title"], x["date"], x["where"]), x)
    return list(uniq.values())


YT_OV = "https://studio.youtube.com/channel/{cid}/analytics/tab-overview/period-default"
TT_FOL = "https://www.tiktok.com/tiktokstudio/analytics/followers"
TT_OV = "https://www.tiktok.com/tiktokstudio/analytics"
IG_PROF = "https://www.instagram.com/{ig}/"
FB_AUD = "https://business.facebook.com/latest/insights/people?asset_id={aid}&business_id={bid}"


def _text(page, url, host, wait=6000):
    page.goto(url, wait_until="domcontentloaded")
    if _login_wall(page, host):
        raise RuntimeError("belum login")
    page.wait_for_timeout(wait)
    return page.evaluate("() => document.body.innerText")


def _after(txt, label, flags=re.I):
    m = re.search(label + r"\s*\n+\s*([+\-]?[\d.,]+\s*(?:rb|jt|K|M)?)", txt, flags)
    return num(m.group(1).lstrip("+")) if m else None


def _hours(txt):
    m = re.search(r"Waktu tonton \(jam\)\s*\n+\s*([\d.]*\d(?:,\d+)?)\s*(rb|jt)?", txt)   # "1,0 rb" = 1000 jam
    return float(m.group(1).replace(".", "").replace(",", ".")) * {"rb": 1e3, "jt": 1e6}.get(m.group(2), 1) if m else None


def accounts(page, cfg):
    """Angka tingkat akun (follower/subscriber + ringkasan) buat pantau pertumbuhan. Cuma membaca."""
    acc, err = {}, {}
    try:
        t = _text(page, YT_OV.format(cid=cfg["youtube_channel_id"]), "studio.youtube.com", 9000)
        acc["youtube"] = {"followers": _after(t, r"Total subscriber"), "views_28d": _after(t, r"Penayangan"),
                          "watch_hours_28d": _hours(t), "subs_28d": _after(t, r"\nSubscriber")}
    except Exception as e:
        err["youtube"] = str(e).splitlines()[0][:120]
    try:
        t = _text(page, TT_FOL, "tiktokstudio", 9000)
        tf = t
        acc["tiktok"] = {"followers": _after(t, r"(?:Total (?:followers|pengikut)|Pengikut total|Jumlah pengikut|Total pengikut)")}
        t = _text(page, TT_OV, "tiktokstudio", 9000)
        acc["tiktok"].update({"views_7d": _after(t, r"(?:Video views|Tayangan video|Penayangan video)"),
                              "profile_views_7d": _after(t, r"(?:Profile views|Tayangan profil|Kunjungan profil)")})
        if acc["tiktok"]["followers"] is None:
            i = max(0, tf.lower().find("ikut") - 120)
            err["tiktok"] = "label follower tidak ketemu: " + re.sub(r"\s+", " ", tf[i:i + 300])
    except Exception as e:
        err["tiktok"] = str(e).splitlines()[0][:120]
    ig = cfg.get("instagram_username", "rakit.sains")
    try:
        t = _text(page, IG_PROF.format(ig=ig), "instagram.com")
        m = re.search(r"([\d.,]+\s*(?:rb|jt|K|M)?)\s*(?:followers|pengikut)", t, re.I)
        acc["instagram"] = {"followers": num(m.group(1)) if m else None}
    except Exception as e:
        err["instagram"] = str(e).splitlines()[0][:120]
    try:   # Insight > Audiens: "Pengikut / Sepanjang Masa / 45"
        t = _text(page, FB_AUD.format(aid=cfg["meta_asset_id"], bid=cfg["meta_business_id"]), "business.facebook.com", 9000)
        m = re.search(r"(?:Pengikut|Followers)[\s\u200b]*(?:Sepanjang Masa|Lifetime)[\s\u200b]*([\d.,]+\s*(?:rb|jt|K|M)?)", t)
        if m:
            acc["facebook"] = {"followers": num(m.group(1))}
        else:
            err["facebook"] = "angka pengikut tidak ketemu"
    except Exception as e:
        err["facebook"] = str(e).splitlines()[0][:120]
    return acc, err


def _growth(root, acc):
    """Simpan 1 snapshot follower per hari ke _growth.json (riwayat 120 hari)."""
    p = root / "_growth.json"
    try:
        h = json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        h = []
    day = now().strftime("%Y-%m-%d")
    snap = {"date": day, **{k: v.get("followers") for k, v in acc.items() if v.get("followers") is not None}}
    if len(snap) > 1:
        h = [x for x in h if x.get("date") != day] + [snap]
        h = sorted(h, key=lambda x: x["date"])[-120:]
        p.write_text(json.dumps(h, ensure_ascii=False, indent=1), encoding="utf-8")
    return h


def _thumbs(ctx, page, res, old):
    """Gambar kecil buat video teratas tiap platform. Alamat gambar TikTok/Meta kedaluwarsa, jadi disimpan langsung
    (72x128, ±4 KB) di _stats.json. Dipakai dashboard kalau videonya nggak punya cover di folder Studio."""
    lama = {}
    for k, L in (old.get("platforms") or {}).items():
        for x in L:
            if x.get("thumb"):
                lama[(k, x.get("where"), x["title"][:40])] = x["thumb"]
    siap = False
    for k, L in res["platforms"].items():
        for w in {x.get("where") for x in L}:
            for x in sorted((x for x in L if x.get("where") == w), key=lambda x: -(x.get("views") or 0))[:3]:
                t = lama.get((k, w, x["title"][:40]))
                url = x.get("_img") or (f"https://i.ytimg.com/vi/{x['vid']}/hqdefault.jpg" if x.get("vid") else "")
                if not t and url:
                    try:
                        r = ctx.request.get(url, timeout=15000)
                        if not r.ok:
                            continue
                        if not siap:
                            page.goto("about:blank")
                            siap = True
                        src = "data:image/jpeg;base64," + base64.b64encode(r.body()).decode()
                        t = page.evaluate("""async u => { const i = new Image(); i.src = u; await i.decode();
                            const W = 72, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H;
                            const s = Math.max(W / i.width, H / i.height), w = i.width * s, h = i.height * s;
                            c.getContext('2d').drawImage(i, (W - w) / 2, (H - h) / 2, w, h); return c.toDataURL('image/jpeg', .8); }""", src)
                    except Exception as e:
                        log(f"  gambar {k}: dilewati ({str(e).splitlines()[0][:80]})")
                if t:
                    x["thumb"] = t
        for x in L:
            x.pop("_img", None)


YT_RET = "https://studio.youtube.com/video/{vid}/analytics/{tab}"
RET_LABEL = r"(?:Tetap menonton|Penonton yang tetap menonton|Dilihat \(vs\. di-?swipe\)|Stayed to watch|Viewed \(vs\. swiped away\))"


def _persen(txt):
    """Kartu YouTube: '27,1%\\nTetap menonton\\n72,9%\\nMelewati'. Angkanya ADA DI ATAS label.
    Dulu yang diambil angka di bawahnya (yang melewati), jadi kebalik. Label duluan cuma cadangan."""
    n = r"(\d{1,3}(?:[.,]\d+)?)\s*%"
    m = re.search(n + r"\s*" + RET_LABEL, txt, re.I)
    if not m and not re.search(r"Melewati|Swiped away", txt, re.I):
        m = re.search(RET_LABEL + r"\s*" + n, txt, re.I)
    v = float(m.group(1).replace(",", ".")) if m else None
    return v if v is not None and v <= 100 else None


def _retensi(page, res, old, root, maks=10):
    """% 'tetap menonton' per video YouTube. Paling banyak 10 video sekali jalan supaya nggak lama;
    yang belum punya angka didahulukan, video < 7 hari diperbarui tiap 20 jam. Cuma membaca."""
    L = res["platforms"].get("youtube") or []
    lama = {x.get("vid"): x for x in old.get("platforms", {}).get("youtube", []) if x.get("vid")}
    t = time.time()
    antre = []
    for i, x in enumerate(L):
        o = lama.get(x.get("vid"), {})
        for k in ("tahan", "tahan_at"):
            if o.get(k) is not None:
                x[k] = o[k]
        if x.get("tahan") is not None and o.get("tahan_v") != 2:   # data sebelum 25 Des 2026 = % melewati
            x["tahan"] = round(100 - x["tahan"], 1)
        x["tahan_v"] = 2
        if not x.get("vid") or (x.get("views") or 0) < 30:
            continue
        umur = t - (x.get("tahan_at") or 0)
        if x.get("tahan") is None and umur > 6 * 3600 or i < 18 and umur > 20 * 3600:
            antre.append((x.get("tahan") is not None, i, x))
    antre.sort(key=lambda a: a[:2])
    dapat = 0
    for _, _, x in antre[:maks]:
        txt = ""
        for tab in ("tab-interest_viewers/period-default", "tab-overview/period-default"):
            txt = _text(page, YT_RET.format(vid=x["vid"], tab=tab), "studio.youtube.com", 7000)
            v = _persen(txt)
            if v is not None:
                x["tahan"] = v
                dapat += 1
                break
        else:
            (root / "_tmp").mkdir(exist_ok=True)
            (root / "_tmp" / "retensi_debug.txt").write_text(page.url + "\n" + txt[:6000], encoding="utf-8")
        x["tahan_at"] = int(t)
    if antre:
        log(f"statistik retensi: {dapat} dari {min(len(antre), maks)} video kebaca, sisa antrean {max(0, len(antre) - maks)}")


def collect(ctx, cfg, root):
    path = root / "_stats.json"
    try:
        old = json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        old = {}
    res = {"updated_at": now().isoformat(timespec="seconds"), "platforms": {}, "errors": {}}
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    page.set_default_timeout(60000)
    for name, fn in [("youtube", youtube), ("tiktok", tiktok), ("meta", meta)]:
        if login_wanted(cfg):
            log("ada permintaan login dari Studio, statistik dilanjut nanti")
            return old
        try:
            r = _ulang(fn, page, cfg)
            res["platforms"][name] = r
            log(f"statistik {name}: OK")
        except Exception as e:
            msg = str(e).splitlines()[0][:160]
            res["errors"][name] = msg
            log(f"statistik {name}: gagal ({msg})")
            # pakai angka lama kalau ada, biar dashboard nggak kosong
            if name in old.get("platforms", {}):
                res["platforms"][name] = old["platforms"][name]
    try:
        _thumbs(ctx, page, res, old)
    except Exception as e:
        log(f"statistik gambar: dilewati ({str(e).splitlines()[0][:100]})")
        for L in res["platforms"].values():
            for x in L:
                x.pop("_img", None)
    try:
        if "youtube" not in res["errors"]:
            _retensi(page, res, old, root)
    except Exception as e:
        log(f"statistik retensi: dilewati ({str(e).splitlines()[0][:100]})")
    try:
        acc, aerr = accounts(page, cfg)
        res["accounts"] = {**old.get("accounts", {}), **acc}   # yang gagal dibaca pakai angka terakhir
        if aerr:
            res["accounts_errors"] = aerr
        res["growth"] = _growth(root, acc)
        log(f"statistik akun: {', '.join(f'{k} {v.get("followers")}' for k, v in acc.items())}")
    except Exception as e:
        log(f"statistik akun: gagal ({str(e).splitlines()[0][:120]})")
        res["accounts"], res["growth"] = old.get("accounts", {}), old.get("growth", [])
    path.write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    return res
