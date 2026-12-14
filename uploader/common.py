"""Bagian bersama: config, episode, log, helper Playwright."""
import datetime as dt
import json
import os
import pathlib
import re
import time

HERE = pathlib.Path(__file__).resolve().parent
WIB = dt.timezone(dt.timedelta(hours=7))


def now():
    return dt.datetime.now(WIB)


# ---------------- config ----------------
DEFAULT_CFG = {
    "root": str(pathlib.Path.home() / "Videos" / "Rakit Sains"),
    "profile_dir": str(pathlib.Path(os.environ.get("LOCALAPPDATA", str(pathlib.Path.home()))) / "RakitSains" / "browser"),
    "browser_channel": "chrome",
    "headless": False,
    "dry_run": False,
    "platforms": ["tiktok", "youtube", "meta_reel", "ig_story"],
    "max_attempts": 3,
    "cleanup_after_publish": True,
    "youtube_channel_id": "UCw93ieZOF_50gxGigyjYi3Q",
    "meta_asset_id": "1382335324973629",
    "meta_business_id": "1878039883536836",
}


def load_cfg():
    cfg = dict(DEFAULT_CFG)
    p = HERE / "config.json"
    if p.exists():
        cfg.update(json.loads(p.read_text(encoding="utf-8")))
    return cfg


# ---------------- log ----------------
_LOG = None


def log(msg):
    global _LOG
    line = f"[{now():%Y-%m-%d %H:%M:%S}] {msg}"
    print(line, flush=True)
    if _LOG is None:
        cfg = load_cfg()
        _LOG = pathlib.Path(cfg["root"]) / "_uploader.log"
    try:
        with open(_LOG, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except OSError:
        pass


# ---------------- episode ----------------
class Episode:
    """Satu folder episode: <root>/<nn> <judul>/upload.json + file media."""

    def __init__(self, folder: pathlib.Path):
        self.folder = folder
        self.path = folder / "upload.json"
        self.data = json.loads(self.path.read_text(encoding="utf-8"))
        self.data.setdefault("status", {})

    @property
    def name(self):
        return self.folder.name

    def file(self, key):
        v = self.data.get(key)
        return self.folder / v if v else None

    def publish_at(self):
        return dt.datetime.fromisoformat(self.data["publish_at"])

    def st(self, platform):
        return self.data["status"].setdefault(platform, {"state": "pending", "attempts": 0})

    def mark(self, platform, state, note=""):
        s = self.st(platform)
        s["state"] = state
        s["at"] = now().isoformat(timespec="seconds")
        if note:
            s["note"] = note[:300]
        if state == "failed":
            s["attempts"] = s.get("attempts", 0) + 1
        self.save()

    def save(self):
        tmp = self.path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.data, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(self.path)

    def schedulable(self, cfg):
        """Video sudah siap dan jam tayang masih di depan: boleh diupload sekarang pakai jadwal bawaan platform."""
        if not cfg.get("schedule_native", True) or self.missing():
            return False
        left = (self.publish_at() - now()).total_seconds() / 60
        return 30 <= left <= 9 * 24 * 60

    def due(self):
        return now() >= self.publish_at()

    def missing(self):
        """Apa yang belum lengkap. Episode yang belum lengkap tidak diupload."""
        m = []
        v = self.file("video")
        if not v or not v.exists():
            m.append("video")
        d = self.data
        if not d.get("tiktok", {}).get("caption", "").strip():
            m.append("caption TikTok")
        if not d.get("youtube", {}).get("title", "").strip():
            m.append("judul YouTube")
        if not d.get("meta", {}).get("caption", "").strip():
            m.append("caption FB+IG")
        return m


def episodes(root):
    root = pathlib.Path(root)
    out = []
    for d in sorted(root.iterdir()):
        if d.is_dir() and (d / "upload.json").exists():
            try:
                out.append(Episode(d))
            except Exception as e:  # json rusak
                log(f"lewati {d.name}: upload.json tidak terbaca ({e})")
    return out


# ---------------- helper Playwright ----------------
def rx(*words):
    """Regex teks tombol yang tahan beda bahasa (Indonesia/Inggris)."""
    return re.compile("^(" + "|".join(re.escape(w) for w in words) + ")$", re.I)


def click_if(page, locator, timeout=1500):
    try:
        locator.first.wait_for(state="visible", timeout=timeout)
        locator.first.click()
        return True
    except Exception:
        return False


def type_into(page, locator, text, clear=True):
    el = locator.first
    el.click()
    if clear:
        page.keyboard.press("Control+A")
        page.keyboard.press("Delete")
    # ketik per baris supaya baris baru jadi Enter di editor contenteditable
    lines = text.split("\n")
    for i, ln in enumerate(lines):
        if ln:
            page.keyboard.type(ln, delay=5)
        if i < len(lines) - 1:
            page.keyboard.press("Shift+Enter")
    time.sleep(0.5)


def wait_text(page, pattern, timeout=120000):
    page.get_by_text(pattern).first.wait_for(state="visible", timeout=timeout)


class DryRun(Exception):
    """Dilempar tepat sebelum klik publish saat dry_run aktif."""


def sched_time(ep, lead_min, bump=False):
    """Waktu jadwal untuk platform ini, atau None kalau harus posting sekarang.
    lead_min: jarak minimal yang diterima platform. bump=True: kalau terlalu mepet (tapi belum lewat),
    jadwal dimundurkan ke sekarang + lead_min (aturan Meta minimal 20 menit)."""
    t = ep.publish_at()
    left = (t - now()).total_seconds() / 60
    if left >= lead_min:
        return t
    if bump and left > 0:
        return now() + dt.timedelta(minutes=lead_min)
    return None


BULAN_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
