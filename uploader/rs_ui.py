"""Rakit Sains Studio: UI lokal untuk antrean uploader.

  python rs_ui.py        lalu buka http://127.0.0.1:8765 (otomatis terbuka)

Tanpa dependensi tambahan (cuma standard library). Hanya mendengarkan di 127.0.0.1.
"""
import json, time
import mimetypes
import pathlib
import re
import subprocess
import sys
import threading
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Episode, episodes, load_cfg  # noqa: E402

PORT = 8765
PY = sys.executable
PLATFORMS = ["tiktok", "youtube", "meta_reel", "ig_story"]
RUNNING = {}  # nama episode -> Popen


def root():
    return pathlib.Path(load_cfg()["root"])


def safe_dir(name):
    d = (root() / name).resolve()
    if d.parent != root().resolve() or name.startswith(("_", ".")):
        raise ValueError("nama folder tidak valid")
    return d


def ep_json(ep: Episode):
    d = dict(ep.data)
    d["name"] = ep.name
    d["running"] = ep.name in RUNNING and RUNNING[ep.name].poll() is None
    d["files"] = sorted(f.name for f in ep.folder.iterdir() if f.is_file())
    mp3 = sorted(ep.folder.glob("*.mp3"), key=lambda f: f.stat().st_mtime)
    d["vo"] = mp3[-1].name if mp3 else ""
    d["naskah"] = ""
    nk = ep.folder / "naskah.md"
    if nk.exists():  # teks VO = isi code block pertama di naskah.md (siap tempel ke ElevenLabs)
        m = re.search(r"```[a-z]*\n(.*?)\n```", nk.read_text(encoding="utf-8"), re.S)
        d["naskah"] = m.group(1).strip() if m else ""
    try:  # progres pembuatan video, ditulis oleh Claude ke _video.json
        d["vstat"] = json.loads((ep.folder / "_video.json").read_text(encoding="utf-8"))
    except Exception:
        d["vstat"] = None
    for p in PLATFORMS:
        ep.st(p)
    d["status"] = ep.data["status"]
    return d


def replace_vo(d, fname):
    """MP3 baru menggantikan yang lama: file lama dipindah ke _lama/ (tidak dihapus), status video diulang.
    Kalau videonya sudah jadi tapi belum ada platform yang tayang, video & teaser lama ikut dipindah supaya dibuat ulang."""
    old = [f for f in d.glob("*.mp3") if f.name != fname]
    if not old:
        return
    lama = d / "_lama"
    lama.mkdir(exist_ok=True)
    stamp = time.strftime("%Y%m%d-%H%M%S")
    for f in old:
        f.rename(lama / f"{stamp} {f.name}")
    ep = Episode(d)
    if not any(s.get("state") == "done" for s in ep.data.get("status", {}).values()):
        for role in ("video", "story"):
            v = ep.data.get(role)
            if v and (d / v).exists():
                (d / v).rename(lama / f"{stamp} {v}")
    (d / "_video.json").write_text(json.dumps({"state": "menunggu", "step": "VO diganti, video dibuat ulang", "at": time.strftime("%Y-%m-%dT%H:%M:%S%z")}), encoding="utf-8")


def start_run(name, extra):
    if name in RUNNING and RUNNING[name].poll() is None:
        return False
    flags = subprocess.CREATE_NO_WINDOW if sys.platform == "win32" else 0
    RUNNING[name] = subprocess.Popen([PY, str(HERE / "rs_upload.py"), *extra, name], cwd=HERE, creationflags=flags)
    return True


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _send(self, code, body, ctype="application/json"):
        if isinstance(body, (dict, list)):
            body = json.dumps(body, ensure_ascii=False).encode()
        elif isinstance(body, str):
            body = body.encode()
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Frame-Options", "DENY")
        self.end_headers()
        self.wfile.write(body)

    def _ok_origin(self):
        """Cuma halaman Studio sendiri yang boleh: cegah situs lain mengirim perintah / membaca data lewat browser."""
        hosts = {f"127.0.0.1:{PORT}", f"localhost:{PORT}"}
        if (self.headers.get("Host") or "").lower() not in hosts:
            return False
        o = self.headers.get("Origin")
        if o is not None and o.lower() not in {"http://" + h for h in hosts}:
            return False
        return (self.headers.get("Sec-Fetch-Site") or "none") in ("none", "same-origin")

    def _deny(self):
        self.close_connection = True
        self._send(403, {"error": "ditolak: bukan dari halaman Studio"})

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        return self.rfile.read(n) if n else b""

    # ---------- GET ----------
    def do_GET(self):
        # buka Studio lewat link dari situs lain masih boleh, tapi data & media tidak
        nav = self.headers.get("Sec-Fetch-Mode") == "navigate" and self.path.split("?")[0] in ("/", "/index.html")
        if not self._ok_origin() and not (nav and (self.headers.get("Host") or "").lower() in (f"127.0.0.1:{PORT}", f"localhost:{PORT}")):
            return self._deny()
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        try:
            if u.path in ("/", "/index.html"):
                return self._send(200, (HERE / "ui" / "index.html").read_bytes(), "text/html; charset=utf-8")
            if u.path == "/api/episodes":
                return self._send(200, [ep_json(e) for e in episodes(root())])
            if u.path == "/api/log":
                p = root() / "_uploader.log"
                lines = p.read_text(encoding="utf-8", errors="replace").splitlines()[-200:] if p.exists() else []
                return self._send(200, {"lines": lines})
            if u.path == "/api/stats":
                f = root() / "_stats.json"
                d = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
                d["running"] = "__stats" in RUNNING and RUNNING["__stats"].poll() is None
                return self._send(200, d)
            if u.path == "/api/config":
                return self._send(200, load_cfg())
            if u.path == "/api/replies":
                import importlib, replies
                importlib.reload(replies)  # pakai versi file terbaru tanpa restart Studio
                rc = replies.load_rcfg()
                rc["key"] = ("••••" + rc["key"][-4:]) if rc.get("key") else ""
                st = replies.load_store(load_cfg())
                items = sorted(st.get("items", []), key=lambda x: x.get("at", ""), reverse=True)[:150]
                return self._send(200, {"cfg": rc, "items": items, "last_run": st.get("last_run"),
                                        "running": "__replies" in RUNNING and RUNNING["__replies"].poll() is None})
            if u.path == "/media":
                f = safe_dir(q["ep"][0]) / pathlib.Path(q["f"][0]).name
                if not f.exists():
                    return self._send(404, {"error": "tidak ada"})
                return self._file(f)
        except Exception as e:
            return self._send(400, {"error": str(e)})
        self._send(404, {"error": "not found"})

    def _file(self, f):
        size = f.stat().st_size
        ctype = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
        rng = self.headers.get("Range")
        start, end = 0, size - 1
        if rng:
            m = re.match(r"bytes=(\d*)-(\d*)", rng)
            if m:
                start = int(m.group(1) or 0)
                end = int(m.group(2)) if m.group(2) else min(size - 1, start + 4 * 1024 * 1024)
        self.send_response(206 if rng else 200)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        if rng:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        with open(f, "rb") as fh:
            fh.seek(start)
            left = end - start + 1
            while left > 0:
                chunk = fh.read(min(262144, left))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except (BrokenPipeError, ConnectionResetError):
                    return
                left -= len(chunk)

    # ---------- POST / PUT ----------
    def do_POST(self):
        if not self._ok_origin():
            return self._deny()
        u = urllib.parse.urlparse(self.path)
        try:
            data = json.loads(self._body() or b"{}")
            name = data.get("name", "")
            if u.path == "/api/save":
                ep = Episode(safe_dir(name))
                for k in ("publish_at", "video", "cover", "story", "tiktok", "youtube", "meta"):
                    if k in data:
                        ep.data[k] = data[k]
                ep.save()
                return self._send(200, ep_json(ep))
            if u.path == "/api/new":
                d = safe_dir(name)
                d.mkdir(exist_ok=True)
                (d / "upload.json").write_text(json.dumps({
                    "publish_at": data["publish_at"], "video": "", "cover": "", "story": "",
                    "tiktok": {"caption": ""}, "youtube": {"title": "", "description": ""},
                    "meta": {"caption": "", "fb_story": True, "thumb_index": 2}, "status": {}},
                    ensure_ascii=False, indent=2), encoding="utf-8")
                return self._send(200, ep_json(Episode(d)))
            if u.path == "/api/run":
                extra = ["run"] + (["--dry-run"] if data.get("dry") else [])
                if data.get("now"):  # majukan jadwal ke sekarang dulu
                    ep = Episode(safe_dir(name))
                    if all(ep.st(p)["state"] == "done" for p in PLATFORMS):
                        raise ValueError("episode ini sudah terjadwal/tayang di semua platform")
                    from common import now
                    ep.data["publish_at"] = now().isoformat(timespec="seconds")
                    ep.save()
                return self._send(200, {"started": start_run(name, extra)})
            if u.path == "/api/retry":
                return self._send(200, {"started": start_run(name, ["retry"])})
            if u.path == "/api/reset":
                ep = Episode(safe_dir(name))
                ep.data["status"][data["platform"]] = {"state": "pending", "attempts": 0}
                ep.save()
                return self._send(200, ep_json(ep))
            if u.path == "/api/stats":
                return self._send(200, {"started": start_run("__stats", ["stats"])})
            if u.path == "/api/replies/cfg":
                import importlib, replies
                importlib.reload(replies)  # pakai versi file terbaru tanpa restart Studio
                rc = replies.load_rcfg()
                for k in ("enabled", "url", "model", "style", "max_per_run", "platforms"):
                    if k in data:
                        rc[k] = data[k]
                if data.get("key"):  # kosong = pakai key lama
                    rc["key"] = data["key"]
                rc["max_per_run"] = max(1, min(20, int(rc.get("max_per_run") or 6)))
                replies.save_rcfg(rc)
                return self._send(200, {"ok": True})
            if u.path == "/api/replies/test":
                import importlib, replies
                importlib.reload(replies)  # pakai versi file terbaru tanpa restart Studio
                try:
                    return self._send(200, {"reply": replies.test_api(data.get("text") or "Keren bang, bahas kereta api dong")})
                except Exception as e:
                    return self._send(200, {"error": str(e)[:300]})
            if u.path == "/api/replies/run":
                return self._send(200, {"started": start_run("__replies", ["replies"])})
            if u.path == "/api/replies/item":
                import importlib, replies
                importlib.reload(replies)  # pakai versi file terbaru tanpa restart Studio
                cfg = load_cfg()
                for it in replies.load_store(cfg)["items"]:
                    if it["id"] == data["id"]:
                        if data["action"] == "approve":
                            it.update(state="approved", reply=(data.get("reply") or "").strip())
                        elif data["action"] == "ignore":
                            it["state"] = "ignored"
                        replies.put(cfg, it)
                return self._send(200, {"ok": True})
            if u.path == "/api/login":
                flags = subprocess.CREATE_NO_WINDOW if sys.platform == "win32" else 0
                subprocess.Popen([PY, str(HERE / "rs_upload.py"), "login"], cwd=HERE, creationflags=flags)
                return self._send(200, {"ok": True})
            if u.path == "/api/open":
                d = safe_dir(name) if name else root()
                if sys.platform == "win32":
                    subprocess.Popen(["explorer", str(d)])
                return self._send(200, {"ok": True})
        except Exception as e:
            return self._send(400, {"error": str(e)})
        self._send(404, {"error": "not found"})

    def do_PUT(self):
        if not self._ok_origin():
            return self._deny()
        # upload file mentah: PUT /api/file?ep=<folder>&f=<nama file>&role=video|cover|story|vo (vo: MP3, video dibuat otomatis)
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        try:
            d = safe_dir(q["ep"][0])
            fname = pathlib.Path(q["f"][0]).name
            n = int(self.headers.get("Content-Length") or 0)
            role = q.get("role", [None])[0]
            if role == "vo":
                replace_vo(d, fname)
            with open(d / fname, "wb") as fh:
                left = n
                while left > 0:
                    chunk = self.rfile.read(min(1 << 20, left))
                    if not chunk:
                        break
                    fh.write(chunk)
                    left -= len(chunk)
            ep = Episode(d)
            if role in ("video", "cover", "story"):
                ep.data[role] = fname
                ep.save()
            return self._send(200, ep_json(ep))
        except Exception as e:
            return self._send(400, {"error": str(e)})


def main():
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), H)
    url = f"http://127.0.0.1:{PORT}"
    print(f"Rakit Sains Studio jalan di {url}  (tutup jendela ini untuk berhenti)")
    threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    srv.serve_forever()


if __name__ == "__main__":
    main()
