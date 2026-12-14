"""Alur upload per platform. Tiap fungsi: (page, ep, cfg) -> catatan singkat. Lempar Exception kalau gagal."""
import re
import time

from common import DryRun, click_if, log, rx, type_into, wait_text


# ======================================================================
# TikTok Studio
# ======================================================================
def tiktok(page, ep, cfg):
    d = ep.data["tiktok"]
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
    type_into(page, editor, d["caption"] + " ")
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
    post = page.get_by_role("button", name=rx("Post", "Posting"))
    if cfg["dry_run"]:
        raise DryRun("tiktok siap posting")
    post.first.click()
    page.wait_for_url(re.compile(r"/tiktokstudio/content"), timeout=180000)
    return "tayang"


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
    type_into(page, title, d["title"])
    type_into(page, page.locator("#description-textarea #textbox").first, d["description"])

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
    page.locator('tp-yt-paper-radio-button[name="PUBLIC"]').first.click()
    # tunggu pemrosesan upload cukup sampai tombol publish aktif
    done = page.locator("#done-button")
    for _ in range(120):
        if done.first.get_attribute("aria-disabled") != "true":
            break
        time.sleep(5)
    if cfg["dry_run"]:
        raise DryRun("youtube siap publikasi")
    done.first.click()
    # sukses = dialog "Video dipublikasikan" muncul (jangan pakai #close-button: ada yang tersembunyi di halaman)
    try:
        page.locator("ytcp-video-share-dialog").first.wait_for(state="visible", timeout=180000)
        click_if(page, page.locator("ytcp-video-share-dialog #close-button"), 5000)
    except Exception:
        # dialog nggak kelihatan: cek langsung di daftar konten sebelum menyatakan gagal
        if not _youtube_already(page, cfg, d["title"]):
            raise
    return "tayang"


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
    share_now.first.click()

    if d.get("fb_story", True):
        sw = page.get_by_role("switch", name=re.compile("Cerita Facebook|Facebook story", re.I))
        if sw.count() and sw.first.get_attribute("aria-checked") != "true":
            sw.first.click()
            time.sleep(1)
            # opsi default "Bagikan cerita ini" (hanya postingan ini), lalu Confirm
            click_if(page, page.get_by_role("button", name=rx("Confirm", "Konfirmasi")), 5000)

    final = page.get_by_role("button", name=rx("Bagikan", "Share"))
    if cfg["dry_run"]:
        raise DryRun("meta siap bagikan")
    final.last.click()
    ok = page.get_by_text(re.compile("Reel sedang diproses|Your reel is being processed|Perencana", re.I))
    err = page.get_by_text(re.compile("tidak bisa diterbitkan|couldn.t be published", re.I))
    for _ in range(90):
        if ok.count() and ok.first.is_visible():
            click_if(page, page.get_by_role("button", name=rx("Selesai", "Done")), 3000)
            return "diproses Meta"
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
    if cfg["dry_run"]:
        raise DryRun("story siap bagikan")
    page.get_by_role("button", name=rx("Bagikan", "Share")).last.click()
    page.wait_for_url(re.compile("content_calendar|posts"), timeout=180000)
    return "tayang"


ALL = {"tiktok": tiktok, "youtube": youtube, "meta_reel": meta_reel, "ig_story": ig_story}
