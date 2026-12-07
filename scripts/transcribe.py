#!/usr/bin/env python3
"""VO -> transcript.json dengan timing per kata (faster-whisper, bahasa Indonesia).

  python scripts/transcribe.py episodes/02-xxx/vo.mp3 episodes/02-xxx/transcript.json [--model small]

--model: nama model (diunduh otomatis dari Hugging Face) atau path folder model CTranslate2.
Butuh ffmpeg di PATH.
"""
import argparse, json, subprocess
import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument('audio'); ap.add_argument('out'); ap.add_argument('--model', default='small')
a = ap.parse_args()
pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', a.audio, '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, dtype=np.float32)
model = WhisperModel(a.model, device='cpu', compute_type='int8')
segs, _ = model.transcribe(audio, language='id', word_timestamps=True, beam_size=5)
out = []
for s in segs:
    print(f'{s.start:7.2f}  {s.text.strip()}')
    out.append({'s': s.start, 'e': s.end, 't': s.text, 'w': [(w.start, w.end, w.word) for w in s.words]})
json.dump(out, open(a.out, 'w'), ensure_ascii=False)
print('->', a.out, f'({len(audio)/16000:.1f} dtk)')
