"""Rakit Sains uploader: upload otomatis ke TikTok, YouTube Shorts, Reel FB+IG, dan Cerita IG.

  python rs_upload.py login              buka browser uploader, login sekali ke 4 platform
  python rs_upload.py run                upload semua episode yang sudah jatuh tempo (dipanggil Task Scheduler)
  python rs_upload.py run --dry-run      jalankan sampai tepat sebelum tombol publish
  python rs_upload.py status             lihat antrean dan status tiap platform
  python rs_upload.py retry "<folder>"   ulang platform yang gagal untuk satu episode
"""
import argparse
import os
import pathlib
import sys
import time
import traceback

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import DryRun, ask_login, drop_lock, episodes, load_cfg, log, login_open, login_wanted, now, take_lock  # noqa: E402
import platforms  # noqa: E402

KEEP_SUFFIX = (".png", ".jpg", ".md", ".json")


def browser(cfg, pw, headless=None, hidden=False):
    pathlib.Path(cfg["profile_dir"]).mkdir(parents=True, exist_ok=True)
    # Chrome menyimpan posisi jendela terakhir di profil; setelah statistik jalan di luar layar,
    # jendela login/upload bisa ikut nyangkut di pinggir. Selalu set posisinya sendiri.
    extra = ["--window-position=-2400,-2400"] if hidden else ["--window-position=60,40", "--window-size=1440,920", "--start-maximized"]
    return pw.chromium.launch_persistent_context(
        cfg["profile_dir"],
        channel=cfg.get("browser_channel") or None,
        headless=cfg["headless"] if headless is None else headless,
        viewport={"width": 1440, "height": 900},
        locale="id-ID",
        timezone_id="Asia/Jakarta",
        args=["--disable-blink-features=AutomationControlled", "--mute-audio", *extra],
        ignore_default_args=["--enable-automation"],  # Meta suka menolak browser bertanda "dikendalikan otomatis"
    )


def cmd_login(cfg):
    # Satu profil Chrome cuma bisa dipakai satu proses. Kalau statistik/balas komentar lagi jalan,
    # minta mereka berhenti di titik aman lalu tunggu giliran (dulu jendelanya gagal kebuka tanpa pesan).
    if login_open(cfg):
        log("login: jendelanya masih kebuka, cek di taskbar")
        return
    if login_wanted(cfg):
        log("login: permintaan sebelumnya masih nunggu, nggak dibuka dobel")
        return
    if not take_lock(cfg):
        ask_login(cfg, "1")
        log("login: nunggu proses yang lagi jalan selesai, browsernya kebuka sendiri")
        end = time.time() + 20 * 60
        while not take_lock(cfg):
            if time.time() > end:
                ask_login(cfg, "")
                log("login: proses lain belum selesai juga setelah 20 menit, coba lagi nanti")
                return
            time.sleep(3)
    ask_login(cfg, f"open:{os.getpid()}")
    try:
        log("login: browser dibuka")
        _login_window(cfg)
        log("login: browser ditutup, sesi tersimpan")
    except Exception as e:
        log(f"login: browser gagal dibuka ({str(e).splitlines()[0][:160]})")
    finally:
        ask_login(cfg, "")
        drop_lock(cfg)


def _login_window(cfg):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        ctx = browser(cfg, pw, headless=False)
        urls = ["https://studio.youtube.com", "https://www.tiktok.com/tiktokstudio",
                "https://www.facebook.com/login", "https://business.facebook.com/latest/home", "https://www.instagram.com"]
        for i, u in enumerate(urls):
            page = ctx.pages[0] if (i == 0 and ctx.pages) else ctx.new_page()
            try:
                page.goto(u, wait_until="commit", timeout=30000)
            except Exception as e:  # situs error/gangguan: tab tetap terbuka, tinggal reload manual
                print(f"  {u} belum kebuka ({str(e).splitlines()[0]}). Reload tab itu nanti.")
        print("\nLogin di keempat tab (YouTube Rakit Sains, TikTok, Meta Business Suite, Instagram).")
        print("Kalau sudah, TUTUP jendela browsernya. Sesi login tersimpan untuk upload berikutnya.\n")
        try:
            while ctx.pages:
                time.sleep(1)
        except Exception:
            pass
        try:
            ctx.close()
        except Exception:
            pass


def cleanup(ep):
    for f in ep.folder.iterdir():
        if f.is_file() and f.suffix.lower() == ".mp4":
            try:
                f.unlink()
                log(f"  hapus {f.name}")
            except OSError as e:
                log(f"  gagal hapus {f.name}: {e}")


def cmd_run(cfg, only=None):
    if not take_lock(cfg):
        log("uploader lain masih jalan, keluar")
        return
    try:
        todo = []
        for e in episodes(cfg["root"]):
            # dry run untuk satu episode boleh jalan kapan saja, nggak nunggu jadwal
            if (only is None or e.name == only) and (e.due() or e.schedulable(cfg) or (cfg.get("dry_run") and only)):
                kurang = e.missing()
                if kurang and not all(e.st(p)["state"] == "done" for p in cfg["platforms"]):
                    log(f"{e.name}: sudah jadwalnya tapi belum lengkap ({', '.join(kurang)}), dilewati")
                    continue
                todo.append(e)
        # episode yang sudah tayang semua tapi MP4-nya masih ada: bersihkan
        if cfg["cleanup_after_publish"] and not cfg.get("dry_run"):
            for e in todo:
                if all(e.st(p)["state"] == "done" for p in cfg["platforms"]) and any(e.folder.glob("*.mp4")):
                    cleanup(e)
        todo = [e for e in todo if any(_needs(e, p, cfg) for p in cfg["platforms"])]
        if not todo:
            return
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            ctx = browser(cfg, pw)
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.set_default_timeout(60000)
            for ep in todo:
                log(f"== {ep.name} (jadwal {ep.publish_at():%d %b %H:%M})")
                for p in cfg["platforms"]:
                    if not _needs(ep, p, cfg) or p not in ep.data and p not in ("meta_reel", "ig_story"):
                        continue
                    if p == "ig_story" and ep.st("meta_reel")["state"] != "done" and not cfg.get("dry_run"):
                        continue  # story setelah reel tayang
                    early = not ep.due()  # jalur jadwal bawaan (sebelum jam tayang)
                    if early and ep.st(p).get("sched_fail", 0) >= 2:
                        continue  # jadwal bawaan gagal 2x: tunggu jam tayang, lalu posting biasa
                    try:
                        note = platforms.ALL[p](page, ep, cfg)
                        ep.mark(p, "done", note)
                        log(f"  {p}: OK ({note})")
                    except DryRun as e:
                        log(f"  {p}: DRY RUN berhenti sebelum publish ({e})")
                    except Exception as e:
                        if cfg.get("dry_run"):  # uji coba: jangan ubah status / jatah percobaan
                            log(f"  {p}: GAGAL (dry run) {e}")
                        elif early:  # gagal jadwalin: jangan habiskan jatah percobaan posting
                            st_ = ep.st(p)
                            st_["sched_fail"] = st_.get("sched_fail", 0) + 1
                            st_["state"], st_["note"] = "failed", f"gagal jadwalin ({st_['sched_fail']}x): {e}"[:300]
                            ep.save()
                            log(f"  {p}: GAGAL JADWALIN {e}")
                        else:
                            ep.mark(p, "failed", str(e))
                            log(f"  {p}: GAGAL {e}")
                        _shot(page, ep, p)
                        log(traceback.format_exc(limit=2))
                if cfg["cleanup_after_publish"] and all(ep.st(p)["state"] == "done" for p in cfg["platforms"]):
                    cleanup(ep)
            ctx.close()
    finally:
        drop_lock(cfg)


def _needs(ep, p, cfg):
    s = ep.st(p)
    return s["state"] != "done" and s.get("attempts", 0) < cfg["max_attempts"]


def _shot(page, ep, p):
    try:
        page.screenshot(path=str(ep.folder / f"_gagal_{p}_{now():%H%M}.png"))
    except Exception:
        pass


def cmd_status(cfg):
    for ep in episodes(cfg["root"]):
        print(f"{ep.name}  jadwal {ep.publish_at():%a %d %b %H:%M}")
        for p in cfg["platforms"]:
            s = ep.st(p)
            print(f"   {p:10} {s['state']:8} {s.get('at', '')} {s.get('note', '')}")


def stats_due(cfg, hours=1):
    f = pathlib.Path(cfg["root"]) / "_stats.json"
    return not f.exists() or time.time() - f.stat().st_mtime > hours * 3600


def cmd_stats(cfg, wait_min=0):
    end = time.time() + wait_min * 60
    while not take_lock(cfg):
        if time.time() >= end:
            log("uploader lain masih jalan, statistik ditunda")
            return
        time.sleep(20)  # diminta dari Studio: tunggu giliran dulu
    try:
        import stats
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            ctx = browser(cfg, pw, headless=False, hidden=True)
            try:
                stats.collect(ctx, cfg, pathlib.Path(cfg["root"]))
            finally:
                ctx.close()
    finally:
        drop_lock(cfg)


def cmd_replies(cfg, wait_min=0):
    """Balas komentar baru di 4 platform pakai endpoint AI dari setelan Studio."""
    import replies
    rc = replies.load_rcfg()
    if not rc.get("enabled") or not rc.get("url"):
        return
    end = time.time() + wait_min * 60
    while not take_lock(cfg):
        if time.time() >= end:
            log("uploader lain masih jalan, balas komentar ditunda")
            return
        time.sleep(20)  # diminta dari Studio: tunggu giliran dulu
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            ctx = browser(cfg, pw, headless=False, hidden=True)
            try:
                replies.run(ctx, cfg)
            finally:
                ctx.close()
    finally:
        drop_lock(cfg)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["login", "run", "status", "retry", "stats", "replies"])
    ap.add_argument("episode", nargs="?")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    cfg = load_cfg()
    if a.dry_run:
        cfg["dry_run"] = True
    if a.cmd == "login":
        cmd_login(cfg)
    elif a.cmd == "status":
        cmd_status(cfg)
    elif a.cmd == "stats":
        cmd_stats(cfg, wait_min=25)
    elif a.cmd == "replies":
        cmd_replies(cfg, wait_min=25)
    elif a.cmd == "retry":
        for ep in episodes(cfg["root"]):
            if ep.name == a.episode:
                for p in cfg["platforms"]:
                    if ep.st(p)["state"] == "failed":
                        ep.data["status"][p] = {"state": "pending", "attempts": 0}
                ep.save()
        cmd_run(cfg, only=a.episode)
    else:
        cmd_run(cfg, only=a.episode)
        if login_wanted(cfg):
            return
        if a.episode is None and not cfg.get("dry_run") and stats_due(cfg):
            cmd_stats(cfg)  # dashboard diperbarui tiap ±1 jam lewat Task Scheduler
        if a.episode is None and not cfg.get("dry_run") and not login_wanted(cfg):
            cmd_replies(cfg)  # komentar baru dibalas tiap putaran (±15 menit)


if __name__ == "__main__":
    main()
