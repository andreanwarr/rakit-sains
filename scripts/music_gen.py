#!/usr/bin/env python3
"""Rakit Sains — bikin musik latar ORISINAL (tanpa sampel, tanpa pihak ketiga).

  python scripts/music_gen.py                       # brand/music/rakit-bed-01.flac
  python scripts/music_gen.py --seed 2 --out brand/music/rakit-bed-02.flac

Musiknya disintesis langsung dari angka (numpy): pad, bass, arpeggio, kick & hat lembut,
96 BPM, Am-F-C-G, 16 bar = tepat 40 detik dan nyambung mulus kalau diulang (loop).
Frekuensi 1,5-4 kHz sengaja diturunkan supaya tidak bentrok dengan suara narasi.
Karena dibuat sendiri, tidak ada lisensi pihak ketiga dan tidak terdaftar di Content ID.
Hasil selalu sama untuk seed yang sama. Disimpan FLAC (lossless) supaya loop tetap mulus
(AAC/MP3 menambah jeda di awal file sehingga sambungan loop terdengar).
"""
import argparse, pathlib, subprocess
import numpy as np

SR = 44100
BPM = 96
BEAT = 60 / BPM                 # 0,625 dtk
BAR = int(round(4 * BEAT * SR))  # 110250 sampel
BARS = 16
N = BAR * BARS                   # 40 dtk

ROOT = pathlib.Path(__file__).resolve().parent.parent


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


# akor (MIDI) per bar: Am F C G, diulang
CHORDS = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]]
ROOTS = [45, 41, 48, 43]


def saw(f, n, phase=0.0, fmax=3500.0, tilt=1.6):
    """Saw lembut band-limited (aditif), harmonik atas dilemahkan supaya hangat."""
    t = np.arange(n) / SR
    out = np.zeros(n)
    k_max = max(1, int(fmax // f))
    for k in range(1, k_max + 1):
        out += np.sin(2 * np.pi * k * f * t + k * phase) / k ** tilt
    return out


def env_adsr(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na) ** 2
    e[n - nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e


def add(buf, sig, start):
    """Tambah sinyal ke buffer secara melingkar (supaya loop mulus)."""
    idx = (start + np.arange(len(sig))) % N
    np.add.at(buf, idx, sig)


def place(buf, sig, start):
    end = start + len(sig)
    if end <= N:
        buf[start:end] += sig
    else:
        add(buf, sig, start)


def build(seed):
    rng = np.random.default_rng(seed)
    L, R = np.zeros(N), np.zeros(N)
    kick_env = np.zeros(N)

    for b in range(BARS):
        s0 = b * BAR
        chord = CHORDS[b % 4]
        root = ROOTS[b % 4]

        # pad: tiap nada 2 saw sedikit fals kiri/kanan, ekor 0,8 dtk menyambung ke bar berikut
        n = BAR + int(0.8 * SR)
        e = env_adsr(n, 0.35, 0.9)
        for m in chord + [chord[0] + 12]:
            f = hz(m)
            det = 1 + 0.0035
            ph = rng.uniform(0, 2 * np.pi)
            place(L, 0.055 * e * saw(f / det, n, ph, fmax=2200), s0)
            place(R, 0.055 * e * saw(f * det, n, ph + 1.0, fmax=2200), s0)

        # bass: not 1/8 dengan petikan lembut (sinus + sedikit harmonik 2)
        f = hz(root)
        for i in range(8):
            if i in (3, 7):   # beri napas
                continue
            nn = int(BEAT / 2 * SR * 0.95)
            t = np.arange(nn) / SR
            sig = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 5.0)
            sig *= env_adsr(nn, 0.006, 0.03)
            st = s0 + int(i * BEAT / 2 * SR)
            place(L, 0.16 * sig, st); place(R, 0.16 * sig, st)

        # arpeggio 1/16: nada akor naik-turun, oktaf naik di separuh kedua
        up = 12 if b >= 8 else 0
        notes = [chord[0], chord[1], chord[2], chord[0] + 12]
        pat = [0, 1, 2, 3, 2, 1, 2, 3] * 2
        for i, p in enumerate(pat):
            if (b % 2 == 1) and i in (13, 15):
                continue
            m = notes[p] + 12 + up
            f = hz(m)
            nn = int(0.45 * SR)
            t = np.arange(nn) / SR
            sig = (np.sin(2 * np.pi * f * t) + 0.18 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 9.0)
            sig *= env_adsr(nn, 0.003, 0.05)
            v = 0.070 * (1.0 if i % 4 == 0 else 0.7)
            st = s0 + int(i * BEAT / 4 * SR)
            pan = 0.5 + 0.35 * np.sin(i * 0.9)
            place(L, v * (1 - pan) * 2 * sig, st)
            place(R, v * pan * 2 * sig, st)
            # delay ping-pong 3/16 di sisi seberang
            d = st + int(3 * BEAT / 4 * SR)
            place(L, 0.35 * v * pan * 2 * sig, d)
            place(R, 0.35 * v * (1 - pan) * 2 * sig, d)

        # kick lembut di ketukan 1 & 3
        for beat in (0, 2):
            nn = int(0.35 * SR)
            t = np.arange(nn) / SR
            fsw = 48 + 70 * np.exp(-t * 28)
            ph = 2 * np.pi * np.cumsum(fsw) / SR
            sig = np.sin(ph) * np.exp(-t * 9.0)
            st = s0 + int(beat * BEAT * SR)
            place(L, 0.20 * sig, st); place(R, 0.20 * sig, st)
            ke = np.exp(-t * 6.0)
            place(kick_env, ke, st)

        # hat: noise pendek di 1/8 off-beat, sangat pelan
        for i in range(8):
            nn = int(0.06 * SR)
            t = np.arange(nn) / SR
            nz = rng.standard_normal(nn)
            nz = np.diff(nz, prepend=0)          # buang frekuensi rendah
            sig = nz * np.exp(-t * 70)
            v = 0.010 if i % 2 else 0.005
            st = s0 + int(i * BEAT / 2 * SR)
            pan = 0.65 if i % 2 else 0.35
            place(L, v * (1 - pan) * 2 * sig, st)
            place(R, v * pan * 2 * sig, st)

    # pompa halus dari kick (sidechain) untuk seluruh mix kecuali kick sendiri: cukup terapkan ringan
    pump = 1 - 0.18 * np.clip(kick_env, 0, 1)
    L *= pump; R *= pump

    # reverb: konvolusi melingkar dengan IR noise meluruh 1,8 dtk (loop tetap mulus)
    ir_n = int(1.8 * SR)
    t = np.arange(ir_n) / SR
    for ch, sd in ((0, seed * 7 + 1), (1, seed * 7 + 2)):
        r = np.random.default_rng(sd)
        ir = r.standard_normal(ir_n) * np.exp(-t * 3.4)
        ir[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
        ir /= np.sqrt(np.sum(ir ** 2))
        irf = np.zeros(N); irf[:ir_n] = ir
        x = L if ch == 0 else R
        wet = np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(irf), N)
        if ch == 0: L = 0.78 * L + 0.32 * wet
        else: R = 0.78 * R + 0.32 * wet

    # EQ melingkar: potong < 35 Hz, turunkan 1,5-4 kHz (ruang untuk VO), lembutkan > 8 kHz
    fr = np.fft.rfftfreq(N, 1 / SR)
    g_db = np.zeros_like(fr)
    g_db -= 24 * np.clip((35 - fr) / 35, 0, 1)
    pres = np.exp(-0.5 * (np.log2(np.maximum(fr, 1) / 2600) / 0.7) ** 2)
    g_db -= 6.0 * pres
    g_db -= 8 * np.clip((fr - 8000) / 8000, 0, 1)
    g = 10 ** (g_db / 20)
    L = np.fft.irfft(np.fft.rfft(L) * g, N)
    R = np.fft.irfft(np.fft.rfft(R) * g, N)

    st = np.stack([L, R], 1)
    st /= np.max(np.abs(st)) / 0.89      # puncak -1 dBFS
    return st.astype(np.float32)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seed', type=int, default=1)
    ap.add_argument('--out', default=str(ROOT / 'brand' / 'music' / 'rakit-bed-01.flac'))
    a = ap.parse_args()
    audio = build(a.seed)
    out = pathlib.Path(a.out); out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
                    '-c:a', 'flac', '-sample_fmt', 's16', str(out)],
                   input=audio.tobytes(), check=True)
    print('->', out, f'({N / SR:.1f} dtk loop)')


if __name__ == '__main__':
    main()
