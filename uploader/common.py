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


# ---------------- kunci (cuma 1 proses browser sekaligus) ----------------
def pid_alive(pid):
    if pid <= 0:
        return False
    if os.name == "nt":  # jangan os.kill(pid, 0) di Windows: itu mengirim Ctrl+C
        try:
            import ctypes
            k = ctypes.WinDLL("kernel32", use_last_error=True)
            k.OpenProcess.restype = ctypes.c_void_p
            h = k.OpenProcess(0x1000, False, pid)  # PROCESS_QUERY_LIMITED_INFORMATION
            if not h:
                return ctypes.get_last_error() == 5  # akses ditolak = prosesnya ada
            code = ctypes.c_ulong()
            ok = k.GetExitCodeProcess(ctypes.c_void_p(h), ctypes.byref(code))
            k.CloseHandle(ctypes.c_void_p(h))
            return bool(ok) and code.value == 259  # STILL_ACTIVE
        except Exception:  # nggak bisa dicek: anggap masih hidup (aman)
            return True
    try:
        os.kill(pid, 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


def _lock_path(cfg):
    return pathlib.Path(cfg["root"]) / "_uploader.lock"


def take_lock(cfg):
    """True kalau dapat giliran. Kunci milik proses yang sudah mati (laptop mati, proses ditutup paksa) langsung diambil alih."""
    p = _lock_path(cfg)
    for _ in range(2):
        try:
            fd = os.open(p, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            os.write(fd, str(os.getpid()).encode())
            os.close(fd)
            return True
        except FileExistsError:
            try:
                txt, age = p.read_text().strip(), time.time() - p.stat().st_mtime
            except OSError:
                continue
            if age < 10 or (txt.isdigit() and pid_alive(int(txt)) and age < 3 * 3600):
                return False
            log("kunci lama milik proses yang sudah mati, dilanjutkan")
            p.unlink(missing_ok=True)
    return False


def _login_path(cfg):
    return pathlib.Path(cfg["root"]) / "_login.req"


def login_wanted(cfg):
    """True kalau user baru klik "Login ulang" (maks. 20 menit lalu): kerjaan latar minggir dulu supaya browsernya bisa dibuka."""
    try:
        return time.time() - _login_path(cfg).stat().st_mtime < 1200 and _login_path(cfg).read_text().strip() == "1"
    except OSError:
        return False


def login_open(cfg):
    """True kalau jendela login dari klik sebelumnya masih kebuka."""
    try:
        t = _login_path(cfg).read_text().strip()
        return t.startswith("open:") and pid_alive(int(t[5:]))
    except (OSError, ValueError):
        return False


def ask_login(cfg, state):
    """state: "1" = nunggu giliran, "open:<pid>" = jendela kebuka, "" = selesai."""
    try:
        _login_path(cfg).write_text(state)
    except OSError:
        pass


def drop_lock(cfg):
    p = _lock_path(cfg)
    try:
        if p.read_text().strip() == str(os.getpid()):
            p.unlink()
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


def _alnum(t):
    """Huruf & angka saja: emoji, spasi, dan baris baru bisa beda bentuk di tiap editor."""
    return "".join(c for c in (t or "") if c.isalnum())


def type_into(page, locator, text, clear=True, strict=False):
    """Ketik teks lalu cek hasilnya. Editor kadang memindah kursor ke awal di tengah ketikan
    (caption kebalik/kepotong), jadi kalau beda diketik ulang, maksimal 3x.
    strict=True: tetap beda sesudah 3x -> error, supaya caption rusak nggak ikut terposting."""
    el = locator.first
    lines = text.split("\n")
    for attempt in range(3 if clear else 1):
        el.click()
        if clear:
            page.keyboard.press("Control+A")
            page.keyboard.press("Delete")
            time.sleep(0.5 + attempt)
            el.click()
        # ketik per baris supaya baris baru jadi Enter di editor contenteditable
        for i, ln in enumerate(lines):
            if ln:
                page.keyboard.type(ln, delay=5 + 15 * attempt)
            if i < len(lines) - 1:
                page.keyboard.press("Shift+Enter")
        time.sleep(0.8)
        if not clear or _alnum(el.inner_text()) == _alnum(text):
            return
        log(f"  teks di editor beda dari aslinya, ketik ulang ({attempt + 1}/3)")
    if strict:
        raise RuntimeError("caption di editor tetap beda dari aslinya, posting dibatalkan")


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
