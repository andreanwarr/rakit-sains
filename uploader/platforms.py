"""Alur upload per platform. Tiap fungsi: (page, ep, cfg) -> catatan singkat. Lempar Exception kalau gagal."""
import re
import time

from common import BULAN_ID, DryRun, click_if, log, rx, sched_time, type_into, wait_text


# ======================================================================
# TikTok Studio
# ======================================================================
def _tiktok_already(page, ep):
    """Cek di TikTok Studio > Posts: caption episode ini sudah ada (terjadwal/tayang)? Cegah posting dobel."""
    key = re.sub(r"\s+", " ", ep.data["tiktok"]["caption"]).strip()[:30]
    try:
        page.goto("https://www.tiktok.com/tiktokstudio/content", wait_until="domcontentloaded")
        page.get_by_text(re.compile(r"Posts|Postingan")).first.wait_for(timeout=30000)
        time.sleep(4)
        return key in re.sub(r"\s+", " ", page.locator("body").inner_text())
    except Exception:
        return False


def tiktok(page, ep, cfg):
    d = ep.data["tiktok"]
    if not cfg.get("dry_run") and _tiktok_already(page, ep):
        log("  tiktok: sudah ada di TikTok Studio, nggak diupload ulang")
        return "sudah terjadwal (dicek di Studio)"
    page.goto("https://www.tiktok.com/tiktokstudio/upload", wait_until="domcontentloaded")
    if "login" in page.url:
        raise RuntimeError("TikTok ke-logout, jalankan: rs_upload.py login")
    page.locator('input[type=file][accept*="video"]').first.set_input_files(str(ep.file("video")))
    log("  tiktok: video diunggah, tunggu selesai")
    page.get_by_text(re.compile(r"Uploaded|Diunggah")).first.wait_for(timeout=600000)
    _tiktok_dismiss(page)

    time.sleep(2)
    _tiktok_dismiss(page)  # tur fitur baru sering muncul agak telat
    editor = page.locator('[contenteditable="true"]').first
    time.sleep(2)  # TikTok mengisi nama file sebagai caption awal, tunggu selesai
    type_into(page, editor, d["caption"] + " ", strict=True)
    page.keyboard.press("Escape")  # tutup saran hashtag

    cover = ep.file("cover")
    if cover and cover.exists():
        click_if(page, page.get_by_text(rx("Edit cover", "Edit sampul")), 5000)
        dlg = page.locator('[role="dialog"]').last
        dlg.locator('input[type=file][accept*="image"]').first.set_input_files(str(cover))
        time.sleep(2)
        dlg.get_by_role("button", name=rx("Save", "Simpan")).first.click()
        time.sleep(1)
    _tiktok_dismiss(page)

    _tiktok_dismiss(page)
    st = sched_time(ep, 20)
    if st:
        _tiktok_schedule(page, st)
    # label tombol: Post/Posting, atau saat dijadwal: Schedule/Jadwal/Jadwalkan (beda versi, beda bahasa)
    post = page.locator('button[data-e2e="post_video_button"]')
    if not post.count():
        post = page.get_by_role("button", name=re.compile(r"^\s*(Post|Posting|Schedule|Jadwal|Jadwalkan)\s*$", re.I))
    post.last.scroll_into_view_if_needed()
    if cfg["dry_run"]:
        raise DryRun(f"tiktok siap {'dijadwalkan ' + st.strftime('%d/%m %H:%M') if st else 'posting'}")
    try:
        post.last.click()
        page.wait_for_url(re.compile(r"/tiktokstudio/content"), timeout=180000)
    except Exception:
        time.sleep(10)
        if not _tiktok_already(page, ep):  # klik nge-hang tapi bisa jadi sudah terkirim
            raise
        log("  tiktok: klik Posting nge-hang, tapi videonya sudah ada di Studio")
    return f"dijadwalkan {st.strftime('%d/%m %H:%M')}" if st else "tayang"


TT_BULAN = ["jan", "feb", "mar", "apr", "ma[yi]", "jun", "jul", "a[ug]u|aug", "sep", "o[ck]t", "nov", "de[cs]"]


def _tt_tgl_sama(v, st):
    """'1 Jan 2027' / 'Jan 1, 2027' / '2027-01-01' harus persis hari, bulan, dan tahunnya."""
    v = v.lower()
    if re.fullmatch(r"\s*\d{4}-\d{2}-\d{2}\s*", v):
        return v.strip() == st.strftime("%Y-%m-%d")
    ang = [int(x) for x in re.findall(r"\d+", v)]
    return ":" not in v and st.year in ang and st.day in ang and bool(re.search(TT_BULAN[st.month - 1], v))


def _tiktok_schedule(page, st):
    """Pilih 'Jadwalkan', lalu tanggal (DatePicker) dan jam/menit (TimePicker, menit kelipatan 5)."""
    page.locator('input[value="schedule"]').first.evaluate("e => e.click()")
    time.sleep(1.5)
    _tiktok_dismiss(page)
    pick = page.locator(".scheduled-picker")
    pick.wait_for(timeout=15000)
    # tanggal
    pick.locator(".Picker__value").nth(0).click()
    time.sleep(0.8)
    # Bulan dipindah satu-satu dan ditunggu sampai judul kalendernya benar-benar ganti,
    # baru tanggalnya diklik (kalau langsung, yang keklik masih kalender bulan lama).
    baca = """() => { const h = document.querySelector('.DatePicker__header'); return h ? h.innerText.toLowerCase() : ''; }"""

    def bulan():
        t = page.evaluate(baca)
        yy = re.search(r"\d{4}", t)
        for i, nm in enumerate(TT_BULAN):
            if re.search(nm, t):
                return (int(yy.group(0)) if yy else 0) * 12 + i
        raise RuntimeError(f"tiktok: judul kalender tidak kebaca ({t[:40]!r})")

    target = st.year * 12 + st.month - 1
    for _ in range(14):
        kini = bulan()
        if kini >= target:
            break
        for cara in range(3):   # tombol 'berikutnya' = elemen paling kanan di header
            page.evaluate("""(cara) => {
                const h = document.querySelector('.DatePicker__header'), x = h.lastElementChild;
                const s = [x, x.querySelector('svg') || x, [...h.querySelectorAll('svg,button,[role=button]')].pop() || x][cara];
                for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'])
                    if (t === 'click' || cara) s.dispatchEvent(new MouseEvent(t, {bubbles: true, cancelable: true, view: window}));
            }""", cara)
            time.sleep(0.7)
            if bulan() != kini:
                break
        else:
            raise RuntimeError("tiktok: kalender tidak mau pindah bulan")
    if bulan() != target:
        raise RuntimeError("tiktok: bulan di kalender tidak pas")
    ok = page.evaluate("""(d) => {
        const cells = [...document.querySelectorAll('.DatePicker__dayCell')];
        const first = cells.findIndex(c => c.innerText.trim() === '1');
        const cell = cells[first + d - 1];
        if (!cell || cell.innerText.trim() !== String(d)) return 'no cell';
        (cell.querySelector('.DatePicker__day') || cell).click();
        return 'ok';
    }""", st.day)
    if ok != "ok":
        raise RuntimeError(f"tiktok: gagal pilih tanggal ({ok})")
    time.sleep(0.8)
    # jam
    pick.locator(".Picker__value").nth(1).click()
    time.sleep(0.8)
    cols = page.locator(".TimePicker__column")
    cols.nth(0).locator(".TimePicker__item", has_text=re.compile(rf"^{st.hour:02d}$")).first.click()
    time.sleep(0.3)
    cols.nth(1).locator(".TimePicker__item", has_text=re.compile(rf"^{st.minute // 5 * 5:02d}$")).first.click()
    time.sleep(0.5)
    page.keyboard.press("Escape")
    vals = pick.locator(".Picker__value").all_inner_texts()
    want = f"{st.hour:02d}:{st.minute // 5 * 5:02d}"
    if not any(want in v for v in vals) or not any(_tt_tgl_sama(v, st) for v in vals):
        raise RuntimeError(f"tiktok: jadwal tidak terpasang (terbaca {vals}, mau {st:%Y-%m-%d} {want})")
    log(f"  tiktok: dijadwalkan {vals}")


def _tiktok_dismiss(page):
    """Tutup semua pop-up/tur TikTok Studio yang menutupi halaman.
    - "Turn on automatic content checks?" -> Batal (tidak mengubah pengaturan)
    - tur fitur baru (react-joyride, mis. "Fitur pengeditan baru ditambahkan") -> Mengerti/Lewati
    """
    for _ in range(6):
        hit = False
        dlg = page.locator('[role="dialog"]')
        try:
            if dlg.count() and click_if(page, dlg.get_by_role("button", name=rx("Cancel", "Batal")), 500):
                hit = True
        except Exception:
            pass
        for name in [rx("Got it", "Mengerti", "Oke", "OK", "Skip", "Lewati", "Tutup", "Close")]:
            try:
                if click_if(page, page.get_by_role("button", name=name), 500):
                    hit = True
            except Exception:
                pass
        if not hit:
            break
        time.sleep(0.6)
    # tur yang masih nyangkut: buang lapisannya supaya klik nggak ketahan
    try:
        page.evaluate("""() => { document.querySelectorAll('#react-joyride-portal, .react-joyride__overlay, .__floater').forEach(e => e.remove()); }""")
    except Exception:
        pass


# ======================================================================
# YouTube Studio (Shorts)
# ======================================================================
def youtube(page, ep, cfg):
    d = ep.data["youtube"]
    if not cfg["dry_run"] and _youtube_already(page, cfg, d["title"]):
        return "sudah ada di channel (tidak diupload ulang)"
    page.goto(f"https://studio.youtube.com/channel/{cfg['youtube_channel_id']}/videos/upload?d=ud", wait_until="domcontentloaded")
    if "accounts.google" in page.url:
        raise RuntimeError("YouTube ke-logout, jalankan: rs_upload.py login")
    page.locator('ytcp-uploads-file-picker input[type=file], input[type=file][name=Filedata]').first.set_input_files(str(ep.file("video")))
    title = page.locator("#title-textarea #textbox").first
    title.wait_for(timeout=180000)
    time.sleep(2)
    # YouTube menolak tanda < dan > di judul/deskripsi (tombol Berikutnya mati), ganti dengan ‹ ›
    yt_safe = lambda x: (x or "").replace("<", "‹").replace(">", "›")
    type_into(page, title, yt_safe(d["title"]))
    type_into(page, page.locator("#description-textarea #textbox").first, yt_safe(d["description"]))

    cover = ep.file("cover")
    if cover and cover.exists():
        try:
            page.locator('input#file-loader, ytcp-thumbnails-compact-editor-uploader input[type=file]').first.set_input_files(str(cover))
            time.sleep(2)
        except Exception as e:
            log(f"  youtube: cover dilewati ({e})")

    page.locator('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').first.click()
    for _ in range(3):
        page.locator("#next-button").first.click()
        time.sleep(1.5)
    st = sched_time(ep, 15)
    if st:
        _youtube_schedule(page, st)
    else:
        page.locator('tp-yt-paper-radio-button[name="PUBLIC"]').first.click()
    # tunggu pemrosesan upload cukup sampai tombol publish aktif
    done = page.locator("#done-button")
    for _ in range(120):
        if done.first.get_attribute("aria-disabled") != "true":
            break
        time.sleep(5)
    if cfg["dry_run"]:
        raise DryRun(f"youtube siap {'dijadwalkan ' + st.strftime('%d/%m %H:%M') if st else 'publikasi'}")
    done.first.click()
    # sukses = dialog "Video dipublikasikan" muncul (jangan pakai #close-button: ada yang tersembunyi di halaman)
    try:
        page.locator("ytcp-video-share-dialog").first.wait_for(state="visible", timeout=90000)
        click_if(page, page.locator("ytcp-video-share-dialog #close-button"), 5000)
    except Exception:
        # dialog nggak kelihatan: cek di daftar konten (beberapa kali, daftar kadang telat update)
        for i in range(4):
            if _youtube_already(page, cfg, d["title"]):
                break
            time.sleep(20)
        else:
            raise
    return f"dijadwalkan {st.strftime('%d/%m %H:%M')}" if st else "tayang"


def _youtube_schedule(page, st):
    """Visibilitas > Jadwalkan: ketik tanggal ('15 Des 2026') dan jam ('07.00'), cek hasilnya."""
    page.locator("#second-container-expand-button").first.click()
    time.sleep(1.2)
    page.locator("#datepicker-trigger").first.click()
    time.sleep(0.8)
    dinp = page.locator("ytcp-date-picker input").first
    dinp.click(click_count=3)
    dinp.type(f"{st.day} {BULAN_ID[st.month - 1]} {st.year}", delay=30)
    dinp.press("Enter")
    time.sleep(0.8)
    tinp = page.locator("#time-of-day-container input").first
    tinp.click(click_count=3)
    tinp.type(f"{st.hour:02d}.{st.minute:02d}", delay=30)
    tinp.press("Enter")
    time.sleep(0.8)
    got_d = page.locator("#datepicker-trigger").first.inner_text().strip()
    got_t = tinp.input_value()
    if str(st.day) not in got_d or f"{st.hour:02d}" not in got_t:
        raise RuntimeError(f"youtube: jadwal tidak terpasang (terbaca {got_d} {got_t})")
    log(f"  youtube: dijadwalkan {got_d} {got_t}")


def _youtube_already(page, cfg, title):
    """True kalau video dengan judul ini sudah Publik/Dijadwalkan di channel (cegah upload dobel)."""
    page.goto(f"https://studio.youtube.com/channel/{cfg['youtube_channel_id']}/videos/short", wait_until="domcontentloaded")
    try:
        page.wait_for_selector("ytcp-video-row", timeout=45000)
    except Exception:
        return False
    time.sleep(1.5)
    rows = page.evaluate("""() => [...document.querySelectorAll('ytcp-video-row')].slice(0, 15).map(r => [
        ((r.querySelector('#video-title')||{}).innerText||'').trim(),
        ((r.querySelector('.tablecell-visibility')||{}).innerText||'').trim()])""")
    t = title.strip().lower()
    return any(r[0].strip().lower() == t and not r[1].lower().startswith(("draf", "draft")) for r in rows)


# ======================================================================
# Meta Business Suite: Reel FB + IG (+ Cerita Facebook)
# ======================================================================
def meta_reel(page, ep, cfg):
    d = ep.data["meta"]
    q = f"asset_id={cfg['meta_asset_id']}&business_id={cfg['meta_business_id']}"
    page.goto(f"https://business.facebook.com/latest/reels_composer?{q}", wait_until="domcontentloaded")
    if "loginpage" in page.url or "login" in page.url:
        raise RuntimeError("Meta ke-logout, jalankan: rs_upload.py login")
    page.get_by_text(rx("Tambahkan Video", "Add video")).first.wait_for(timeout=60000)
    time.sleep(2)

    type_into(page, page.locator('[role="textbox"][contenteditable="true"]').first, d["caption"])

    with page.expect_file_chooser() as fc:
        page.get_by_text(rx("Tambahkan Video", "Add video")).first.click()
    fc.value.set_files(str(ep.file("video")))
    log("  meta: video diunggah, tunggu 100%")
    page.get_by_text("100%").first.wait_for(timeout=900000)

    # gambar mini: pilih saran ke-n (upload gambar sendiri sering ditolak Meta)
    n = int(d.get("thumb_index", 2))
    click_if(page, page.get_by_role("button", name=f"Gambar mini dibuat secara otomatis {n}"), 5000) or \
        click_if(page, page.get_by_role("button", name=f"Auto-generated thumbnail {n}"), 2000)

    nxt = page.get_by_role("button", name=rx("Berikutnya", "Next"))
    share_now = page.get_by_role("button", name=rx("Bagikan sekarang", "Share now"))
    for _ in range(10):
        if share_now.count() and share_now.first.is_visible():
            break
        try:
            nxt.last.click(timeout=5000)
        except Exception:
            pass
        time.sleep(4)  # "Harap tunggu hingga gambar mini diunggah"
    st = sched_time(ep, 25, bump=True)  # Meta: minimal 20 menit ke depan
    if st:
        page.get_by_role("button", name=rx("Jadwal", "Schedule")).first.click()
        time.sleep(1.2)
        _meta_fill_schedule(page, st)
    else:
        share_now.first.click()

    if d.get("fb_story", True):
        sw = page.get_by_role("switch", name=re.compile("Cerita Facebook|Facebook story", re.I))
        if sw.count() and sw.first.get_attribute("aria-checked") != "true":
            sw.first.click()
            time.sleep(1)
            # opsi default "Bagikan cerita ini" (hanya postingan ini), lalu Confirm
            click_if(page, page.get_by_role("button", name=rx("Confirm", "Konfirmasi")), 5000)

    final = page.get_by_role("button", name=rx("Jadwalkan", "Schedule") if st else rx("Bagikan", "Share"))
    if cfg["dry_run"]:
        raise DryRun(f"meta siap {'dijadwalkan ' + st.strftime('%d/%m %H:%M') if st else 'bagikan'}")
    final.last.click()
    if st:
        ok = page.get_by_text(re.compile("dijadwalkan|scheduled|Reel sedang diproses|Perencana", re.I))
    else:
        ok = page.get_by_text(re.compile("Reel sedang diproses|Your reel is being processed|Perencana", re.I))
    err = page.get_by_text(re.compile("tidak bisa diterbitkan|couldn.t be published", re.I))
    for _ in range(90):
        if ok.count() and ok.first.is_visible():
            click_if(page, page.get_by_role("button", name=rx("Selesai", "Done")), 3000)
            return f"dijadwalkan {st.strftime('%d/%m %H:%M')}" if st else "diproses Meta"
        if err.count() and err.first.is_visible():
            raise RuntimeError("Meta menolak: reel tidak bisa diterbitkan (coba lagi nanti)")
        time.sleep(2)
    raise RuntimeError("Meta tidak memberi konfirmasi dalam 3 menit")


# ======================================================================
# Meta Business Suite: Cerita Instagram (teaser <= 60 dtk)
# ======================================================================
def ig_story(page, ep, cfg):
    story = ep.file("story")
    if not story or not story.exists():
        return "tidak ada file story, dilewati"
    q = f"asset_id={cfg['meta_asset_id']}&business_id={cfg['meta_business_id']}"
    page.goto(f"https://business.facebook.com/latest/story_composer/?{q}", wait_until="domcontentloaded")
    page.get_by_text(rx("Tambahkan foto/video", "Add photo/video")).first.wait_for(timeout=60000)
    time.sleep(2)

    # tujuan: Instagram saja (Cerita Facebook sudah ikut reel)
    page.get_by_role("combobox").first.click()
    time.sleep(1)
    opts = page.get_by_role("option")
    for i in range(opts.count()):
        o = opts.nth(i)
        txt = (o.inner_text() or "").lower()
        checked = o.get_attribute("aria-selected") == "true" or o.get_attribute("aria-checked") == "true"
        want = "rakit.sains" in txt
        if checked != want:
            o.click()
            time.sleep(0.5)
    page.keyboard.press("Escape")

    with page.expect_file_chooser() as fc:
        page.get_by_text(rx("Tambahkan foto/video", "Add photo/video")).first.click()
    fc.value.set_files(str(story))
    page.get_by_role("button", name=rx("Edit")).first.wait_for(timeout=300000)
    time.sleep(3)
    st = sched_time(ep, 25, bump=True)
    if st:
        page.get_by_role("button", name=rx("Jadwalkan", "Schedule")).first.click()
        time.sleep(1.2)
        _meta_fill_schedule(page, st)
    if cfg["dry_run"]:
        raise DryRun(f"story siap {'dijadwalkan ' + st.strftime('%d/%m %H:%M') if st else 'bagikan'}")
    page.get_by_role("button", name=rx("Jadwalkan", "Schedule") if st else rx("Bagikan", "Share")).last.click()
    page.wait_for_url(re.compile("content_calendar|posts|planner"), timeout=180000)
    return f"dijadwalkan {st.strftime('%d/%m %H:%M')}" if st else "tayang"


def _meta_fill_schedule(page, st):
    """Isi semua kolom jadwal Meta (FB dan IG punya baris sendiri): tanggal dd/mm/yyyy, jam & menit (spinbutton)."""
    dates = page.locator('input[placeholder="dd/mm/yyyy"]')
    hours = page.locator('[role="spinbutton"][aria-label="jam"], [role="spinbutton"][aria-label="hour"]')
    mins = page.locator('[role="spinbutton"][aria-label="menit"], [role="spinbutton"][aria-label="minute"]')
    dates.first.wait_for(timeout=15000)
    for i in range(dates.count()):
        dates.nth(i).click(click_count=3)
        dates.nth(i).type(st.strftime("%d/%m/%Y"), delay=30)
        dates.nth(i).press("Enter")
        page.keyboard.press("Escape")
        time.sleep(0.4)
    for loc, val in ((hours, st.hour), (mins, st.minute)):
        for i in range(loc.count()):
            loc.nth(i).focus()
            page.keyboard.type(f"{val:02d}", delay=60)
            time.sleep(0.2)
    got = [(hours.nth(i).get_attribute("aria-valuenow"), mins.nth(i).get_attribute("aria-valuenow")) for i in range(hours.count())]
    if not got or any(int(h or -1) != st.hour or int(m or -1) != st.minute for h, m in got):
        raise RuntimeError(f"meta: jadwal tidak terpasang (terbaca {got}, mau {st:%H:%M})")
    log(f"  meta: dijadwalkan {st:%d/%m %H:%M} ({len(got)} kolom)")


ALL = {"tiktok": tiktok, "youtube": youtube, "meta_reel": meta_reel, "ig_story": ig_story}
