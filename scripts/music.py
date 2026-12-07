#!/usr/bin/env python3
"""Rakit Sains — gabung VO + musik latar dengan ducking (musik turun saat narasi bicara).

Dipanggil otomatis oleh render.py. Bisa juga dipakai sendiri untuk menambah musik ke MP4 yang sudah jadi:

  python scripts/music.py episodes/02-x --video lama.mp4 --out baru.mp4
      (VO diambil dari audio lama.mp4 kalau episode tidak punya vo.mp3; atau pakai --vo file.mp3)

Pengaturan default ada di brand/music/music.json. Episode bisa menimpanya dengan episodes/<ep>/music.json, misalnya
  {"on": false}                                   matikan musik
  {"track": "brand/music/lain.flac"}               ganti lagu (path relatif ke root repo)
  {"level_db": -15, "duck_db": 10}                 atur volume
Keterangan tiap kunci ada di brand/music/README.md.
"""
import argparse, json, pathlib, re, subprocess, sys
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
HOP = 0.01   # 10 ms per frame amplop


def load_cfg(ep=None):
    cfg = json.loads((ROOT / 'brand' / 'music' / 'music.json').read_text())
    if ep is not None:
        p = pathlib.Path(ep) / 'music.json'
        if p.exists():
            cfg.update(json.loads(p.read_text()))
    return cfg


def decode(path, ch):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(path), '-vn', '-f', 'f32le', '-ac', str(ch),
                          '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).astype(np.float64)


def lufs(x):
    """Loudness terintegrasi (EBU R128) lewat ffmpeg."""
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', str(x.shape[1]),
                        '-i', '-', '-af', 'ebur128', '-f', 'null', '-'],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr.decode())
    return float(m[-1])


def smooth(g, attack, release):
    """Haluskan kurva gain (dB): cepat turun (attack), pelan naik (release). Per frame HOP."""
    aa, ar = np.exp(-HOP / attack), np.exp(-HOP / release)
    out = np.empty_like(g); y = g[0]
    for i, v in enumerate(g):
        c = aa if v < y else ar
        y = c * y + (1 - c) * v
        out[i] = y
    return out


def duck_curve(vo, n, cfg):
    """Kurva gain musik (dB relatif) per sampel: 0 saat jeda, -duck_db saat narasi."""
    hop = int(HOP * SR)
    frames = int(np.ceil(n / hop))
    v = np.zeros(frames * hop); v[:min(len(vo), len(v))] = vo[:len(v)]
    rms = np.sqrt(np.mean(v.reshape(frames, hop) ** 2, 1) + 1e-12)
    db = 20 * np.log10(rms)
    loud = db[db > -60]
    ref = np.percentile(loud, 95) if len(loud) else 0
    speech = db > ref - cfg['speech_threshold_db']
    # tahan: jeda pendek antar kata tidak membuat musik naik
    hold = int(cfg['hold'] / HOP)
    held = speech.copy()
    last = -10 ** 9
    for i, s in enumerate(speech):
        if s: last = i
        held[i] = (i - last) <= hold
    target = np.where(held, -float(cfg['duck_db']), 0.0)
    # sedikit maju (lookahead) supaya musik sudah turun saat kata pertama keluar
    la = int(cfg['lookahead'] / HOP)
    if la: target = np.minimum(target, np.concatenate([target[la:], np.full(la, target[-1])]))
    g = smooth(target, cfg['attack'], cfg['release'])
    return np.interp(np.arange(n), np.arange(frames) * hop + hop / 2, g), held


def mix(vo_path, dur, cfg):
    """Kembalikan audio stereo float (n, 2) sepanjang dur detik: VO + musik ber-ducking."""
    n = int(round(dur * SR))
    vo = decode(vo_path, 1)[:, 0]
    vo = np.concatenate([vo, np.zeros(max(0, n - len(vo)))])[:n]
    out = np.repeat(vo[:, None], 2, 1)
    if not cfg.get('on', True):
        return out, None

    track = decode(ROOT / cfg['track'], 2)
    reps = int(np.ceil((n + 1) / len(track)))
    mus = np.tile(track, (reps, 1))[:n]

    # level: musik di jeda = loudness VO + level_db (mis. -17 dB ≈ 14% volume)
    vo_l = lufs(vo[:, None]); mu_l = lufs(track)
    base_db = vo_l + float(cfg['level_db']) - mu_l
    g_db, held = duck_curve(vo, n, cfg)
    gain = 10 ** ((base_db + g_db) / 20)

    t = np.arange(n) / SR
    fi, fo = float(cfg['fade_in']), float(cfg['fade_out'])
    fade = np.ones(n)
    if fi > 0: fade *= np.clip(t / fi, 0, 1)
    if fo > 0: fade *= np.clip((dur - t) / fo, 0, 1)
    out += mus * (gain * fade)[:, None]

    peak = np.max(np.abs(out))
    if peak > 0.97:              # jaga dari clipping tanpa mengubah keseimbangan
        out *= 0.97 / peak

    stats = dict(vo_lufs=round(vo_l, 1), music_track_lufs=round(mu_l, 1),
                 music_gap_lufs=round(vo_l + cfg['level_db'], 1),
                 music_under_vo_lufs=round(vo_l + cfg['level_db'] - cfg['duck_db'], 1),
                 speech_share=round(float(held.mean()), 2), peak=round(float(np.max(np.abs(out))), 3))
    return out, stats


def mux(video, audio, out, dur):
    """Tempel audio float (n,2) ke video (stream video disalin, tidak di-encode ulang)."""
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(video),
                    '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
                    '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-t', f'{dur:.3f}', '-movflags', '+faststart', str(out)],
                   input=audio.astype(np.float32).tobytes(), check=True)


def duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=duration',
                        '-of', 'default=nw=1:nk=1', str(path)], capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def finalize(ep, video, vo, out, cfg=None):
    """Video tanpa audio (atau dengan audio lama) + VO -> MP4 final dengan musik latar."""
    cfg = cfg or load_cfg(ep)
    dur = duration(video)
    audio, stats = mix(vo, dur, cfg)
    mux(video, audio, out, dur)
    return stats


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('ep')
    ap.add_argument('--video', help='MP4 sumber (default: episodes/<ep>/out/<ep>.mp4)')
    ap.add_argument('--vo', help='file VO (default: <ep>/vo.mp3, atau audio dari --video)')
    ap.add_argument('--out', help='MP4 hasil (default: <video>-musik.mp4)')
    ap.add_argument('--off', action='store_true', help='tanpa musik')
    a = ap.parse_args()
    ep = pathlib.Path(a.ep).resolve()
    video = pathlib.Path(a.video) if a.video else ep / 'out' / f'{ep.name}.mp4'
    vo = pathlib.Path(a.vo) if a.vo else (ep / 'vo.mp3' if (ep / 'vo.mp3').exists() else video)
    out = pathlib.Path(a.out) if a.out else video.with_name(video.stem + '-musik.mp4')
    if out.resolve() == video.resolve() or out.resolve() == vo.resolve():
        sys.exit('--out harus file baru')
    cfg = load_cfg(ep)
    if a.off: cfg['on'] = False
    st = finalize(ep, video, vo, out, cfg)
    print(json.dumps(st, ensure_ascii=False))
    print('->', out)
