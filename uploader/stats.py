"""Ambil angka views/likes/komentar dari YouTube Studio, TikTok Studio dan Meta Business Suite
pakai browser uploader yang sudah login. Hasil: <root>/_stats.json (dibaca dashboard di Studio UI).
Cuma membaca, tidak mengubah apa pun di akun."""
import json
import re

from common import log, now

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
        comments: ((r.querySelector('.tablecell-comments')||{}).innerText||'').trim()}))""")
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
            comments: ((r.querySelector('.tablecell-comments')||{}).innerText||'').trim()}))""")
    out = []
    for r in rows:
        if r["vis"].lower().startswith(("draf", "draft")):
            continue
        out.append({"title": r["title"].strip(), "date": r["date"], "views": num(r["views"]),
                    "likes": num(r["likes"]), "comments": num(r["comments"])})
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
            if (c.length >= 7 && /^\\d+:\\d\\d$/.test(c[0])) {{ const k = c[2] + '|' + c[1].slice(0, 40); if (!seen.has(k)) {{ seen.set(k, c); n++; }} }} }}); return n; }};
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
    for c in rows:
        # [durasi, caption, tanggal, privasi, views, likes, komentar]
        if len(c) < 7 or not re.match(r"^\d+:\d\d$", c[0]):
            continue
        out.append({"title": c[1].strip(), "date": c[2], "views": num(c[-3]), "likes": num(c[-2]), "comments": num(c[-1])})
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
        return [...document.querySelectorAll('[role="row"]')].map(r => r.innerText.split('\\n').filter(s => s && s !== '\\u200b'));
    }""")
    log(f"  meta: {max(0, len(rows) - 1)} baris dimuat")
    out = []
    date_re = re.compile(r"^\d{1,2} \w+( \d{4})? \d{1,2}:\d\d$")
    # kolom dibaca dari judul tabel (urutan kolom MBS bisa berubah)
    head = rows[0] if rows else []
    col = {h.strip().lower(): i - 2 for i, h in enumerate(head) if i >= 2}
    def ci(*names, d=None):
        for n in names:
            for h, i in col.items():
                if h.startswith(n):
                    return i
        return d
    iv, il, ic, ish = ci("tayangan", d=0), ci("suka", d=4), ci("komentar", d=5), ci("berbagi", d=6)
    for c in rows[1:]:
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
        out.append({"title": c[0].strip(), "date": c[di], "where": where, "views": g(iv), "likes": g(il), "comments": g(ic), "shares": g(ish)})
    uniq = {}
    for x in out:  # baris yang sama bisa muncul dua kali saat tabel dimuat ulang
        uniq.setdefault((x["title"], x["date"], x["where"]), x)
    return list(uniq.values())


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
        try:
            r = fn(page, cfg)
            res["platforms"][name] = r
            log(f"statistik {name}: OK")
        except Exception as e:
            msg = str(e).splitlines()[0][:160]
            res["errors"][name] = msg
            log(f"statistik {name}: gagal ({msg})")
            # pakai angka lama kalau ada, biar dashboard nggak kosong
            if name in old.get("platforms", {}):
                res["platforms"][name] = old["platforms"][name]
    path.write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    return res
