#!/usr/bin/env python3
"""Rakit Sains — rakit satu episode jadi SATU file HTML (bisa diklik dua kali, tanpa server).

  python scripts/build.py episodes/01-whoosh            # out/index.html (dengan VO)
  python scripts/build.py episodes/01-whoosh --novo     # out/index_novo.html (tanpa audio, untuk snapshot/render)
"""
import base64, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
NM = ROOT / 'node_modules'
FONTS = [('Big Shoulders Display', 'big-shoulders-display', [700, 800]),
         ('Plus Jakarta Sans', 'plus-jakarta-sans', [700])]


def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()


def font_css():
    css = ''
    for fam, d, weights in FONTS:
        for w in weights:
            f = NM / '@fontsource' / d / 'files' / f'{d}-latin-{w}-normal.woff2'
            css += ("@font-face{font-family:'%s';font-weight:%d;font-style:normal;font-display:block;"
                    "src:url(data:font/woff2;base64,%s) format('woff2')}\n") % (fam, w, b64(f))
    return css


def build(ep_dir, novo=False):
    ep = pathlib.Path(ep_dir).resolve()
    eng = ROOT / 'engine'
    logo = 'data:image/png;base64,' + b64(ROOT / 'brand' / 'logo.png')
    cfg = (ep / 'config.js').read_text()
    title = cfg.split("TITLE='", 1)[1].split("'", 1)[0] if "TITLE='" in cfg else 'Rakit Sains'
    subs = json.loads((ep / 'subs.json').read_text()) if (ep / 'subs.json').exists() else []
    beats = (ep / 'beats.json').read_text() if (ep / 'beats.json').exists() else '{}'
    js = '\n'.join([
        (eng / 'util.js').read_text(),
        'const B=' + beats + ';',  # waktu ketukan dari scripts/beats.py
        cfg,
        (eng / 'stage.js').read_text(),
        (ep / 'scenes.js').read_text(),
        'const SUBS=' + json.dumps(subs, ensure_ascii=False) + ';',
        (eng / 'player.js').read_text(),
    ])
    html = (eng / 'template.html').read_text()
    vo = '' if novo else 'data:audio/mpeg;base64,' + b64(ep / 'vo.mp3')
    for k, v in [('{{TITLE}}', title), ('{{FONTS}}', font_css()), ('{{CSS}}', (eng / 'base.css').read_text()),
                 ('{{VIEWS}}', (ep / 'views.html').read_text()), ('{{UI}}', (ep / 'ui.html').read_text()),
                 ('{{GSAP}}', (NM / 'gsap' / 'dist' / 'gsap.min.js').read_text()), ('{{JS}}', js),
                 ('{{LOGO}}', logo), ('{{VO}}', vo)]:
        html = html.replace(k, v)
    out = ep / 'out'
    out.mkdir(exist_ok=True)
    dst = out / ('index_novo.html' if novo else 'index.html')
    dst.write_text(html)
    print(dst)
    return dst


if __name__ == '__main__':
    build(sys.argv[1], '--novo' in sys.argv)
