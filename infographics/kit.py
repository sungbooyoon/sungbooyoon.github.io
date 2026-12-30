"""Shared drawing helpers. Coordinates are millimetres with y pointing down."""

import csv
import shutil
import tempfile
from functools import cache
from math import atan2, cos, sin
from pathlib import Path
from urllib.request import urlopen

import matplotlib

matplotlib.use('Agg')
import matplotlib.pyplot as plt
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from matplotlib import font_manager as fm
from matplotlib.patches import Circle, FancyBboxPatch, PathPatch, Polygon, Rectangle, Wedge
from matplotlib.path import Path as MPath
from pypubfigs import friendly_pal

HERE = Path(__file__).resolve().parent
NAVY, ROSE, GOLD = friendly_pal('contrast_three')
INK, GRAY, MID, LINE = '#16263a', '#526174', '#9aa7b4', '#d5dce3'
PALE, PAPER, STEEL, SKIN = '#e9eff5', '#ffffff', '#c3ced9', '#e3b48f'
PT = 72 / 25.4
W = 120
MARGIN = 7


WEIGHTS = {'regular': 450, 'bold': 700, 'black': 800}
# Figtree has no Korean letters, so the Korean graphics take those from Pretendard (SIL Open Font License).
PRETENDARD = 'https://raw.githubusercontent.com/orioncactus/pretendard/v1.3.9/packages/pretendard/dist/public/variable/PretendardVariable.ttf'


def cut_weights(family, source, folder):
    """Cut static weights from a variable font."""
    files = {}
    for name, weight in WEIGHTS.items():
        font = instantiateVariableFont(TTFont(source), {'wght': weight})
        font.flavor = None
        for rec in font['name'].names:
            if rec.nameID in (1, 4, 16):
                rec.string = f'{family} {name}'
            if rec.nameID == 6:
                rec.string = f'{family}-{name}'
        files[name] = folder / f'{family.lower()}-{name}.ttf'
        font.save(files[name])
    return files


@cache
def load_fonts(lang):
    folder = Path(tempfile.mkdtemp())
    figtree = cut_weights('Figtree', HERE.parent / 'node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2', folder)
    if lang == 'en':
        return {name: fm.FontProperties(fname=str(file)) for name, file in figtree.items()}
    download = folder / 'pretendard.ttf'
    with urlopen(PRETENDARD) as response, download.open('wb') as file:
        shutil.copyfileobj(response, file)
    for file in (*figtree.values(), *cut_weights('Pretendard', download, folder).values()):
        fm.fontManager.addfont(file)
    return {name: fm.FontProperties(family=[f'Figtree {name}', f'Pretendard {name}'], weight=weight) for name, weight in WEIGHTS.items()}


plt.rcParams.update({'pdf.fonttype': 42, 'svg.fonttype': 'path', 'svg.hashsalt': 'infographics'})


def rows(name):
    with (HERE / 'data' / name).open(encoding='utf-8', newline='') as src:
        return list(csv.DictReader(src))


class Page:
    def __init__(self, height, lang='en'):
        self.h = height
        self.lang = lang
        self.fonts = load_fonts(lang)
        self.fig = plt.figure(figsize=(W / 25.4, height / 25.4), facecolor=PAPER)
        self.ax = self.fig.add_axes((0, 0, 1, 1))
        self.ax.set(xlim=(0, W), ylim=(height, 0))
        self.ax.axis('off')
        self.r = self.fig.canvas.get_renderer()
        self.texts = []

    # ---- text -------------------------------------------------------------
    def tr(self, en, ko):
        """The text in the language of this page."""
        return ko if self.lang == 'ko' else en

    def width(self, s, size, weight='regular'):
        t = self.ax.text(0, 0, s, fontsize=size, fontproperties=self.fonts[weight].copy())
        t.set_fontsize(size)
        w = t.get_window_extent(self.r).width / self.fig.dpi * 25.4
        t.remove()
        return w

    def text(self, x, y, s, size=9, c=INK, weight='regular', ha='left', va='baseline', z=20):
        t = self.ax.text(x, y, s, color=c, fontproperties=self.fonts[weight].copy(), ha=ha, va=va, zorder=z)
        t.set_fontsize(size)
        self.texts.append(t)
        return t

    def wrap(self, s, w, size, weight='regular'):
        """Lines that fit w. Narrows the block when that avoids a last line of one word. A no-break space holds two words together."""

        def fit(limit):
            lines, cur = [], ''
            for word in s.split(' '):
                trial = f'{cur} {word}'.strip(' ')
                if cur and self.width(trial, size, weight) > limit:
                    lines.append(cur)
                    cur = word
                else:
                    cur = trial
            return [*lines, cur]

        best = fit(w)
        for k in range(1, 16):
            if len(best) == 1 or ' ' in best[-1]:
                break
            trial = fit(w * (1 - k * 0.02))
            if len(trial) == len(best) and ' ' in trial[-1]:
                return trial
        return best

    def para(self, x, y, s, w, size=9, c=INK, weight='regular', lead=1.32, ha='left'):
        """Wrapped text. Returns the baseline for whatever follows."""
        lines = self.wrap(s, w, size, weight)
        step = size * lead / PT
        for i, line in enumerate(lines):
            self.text(x, y + i * step, line, size, c, weight, ha)
        return y + len(lines) * step

    def header(self, project, title, sub):
        self.text(MARGIN, 9.5, project, 8.8, GRAY, 'bold')
        y = 19
        for part in title.split('\n'):
            y = self.para(MARGIN, y, part, W - 2 * MARGIN, 21, INK, 'black', 1.1)
        return self.para(MARGIN, y - 1.2, sub, W - 2 * MARGIN, 10.2, GRAY, lead=1.34)

    def footer(self, note, source):
        """Note and source block, measured upward from the bottom edge."""
        size, step = 8.2, 8.2 * 1.32 / PT
        w = W - 2 * MARGIN
        count = lambda s: len(self.wrap(s, w, size))
        total = (count(note) + count(source) + 1) * step + 1.5
        y = self.h - 5 - total + step
        self.line([(MARGIN, y - 5.2), (W - MARGIN, y - 5.2)], LINE, 0.25)
        y = self.para(MARGIN, y, note, w, size, INK)
        y = self.para(MARGIN, y + 0.8, source, w, size, GRAY)
        self.text(MARGIN, y + 0.7, self.tr('Sungboo Yoon, sungbooyoon.github.io', '윤성부, sungbooyoon.github.io'), size, GRAY)
        self.floor = self.h - 5 - total - 5

    # ---- shapes -----------------------------------------------------------
    def add(self, patch):
        self.ax.add_patch(patch)
        return patch

    def rect(self, x, y, w, h, c, z=3, r=0, ec='none', lw=0, alpha=1):
        kw = dict(facecolor=c, edgecolor=ec, linewidth=lw * PT, zorder=z, alpha=alpha)
        if r:
            return self.add(FancyBboxPatch((x + r, y + r), w - 2 * r, h - 2 * r, boxstyle=f'round,pad={r},rounding_size={r}', **kw))
        return self.add(Rectangle((x, y), w, h, **kw))

    def dot(self, x, y, r, c, z=5, ec='none', lw=0, alpha=1):
        return self.add(Circle((x, y), r, facecolor=c, edgecolor=ec, linewidth=lw * PT, zorder=z, alpha=alpha))

    def poly(self, pts, c, z=3, ec='none', lw=0, alpha=1, ls='-'):
        return self.add(Polygon(pts, closed=True, facecolor=c, edgecolor=ec, linewidth=lw * PT, zorder=z, alpha=alpha, linestyle=ls, joinstyle='round'))

    def line(self, pts, c=INK, w=0.4, z=4, ls='-', cap='round', alpha=1):
        xs, ys = zip(*pts)
        (ln,) = self.ax.plot(xs, ys, color=c, lw=w * PT, zorder=z, ls=ls, alpha=alpha, solid_capstyle=cap, dash_capstyle=cap, solid_joinstyle='round')
        return ln

    def curve(self, p0, p1, p2, c=INK, w=0.5, z=6, head=0):
        """Quadratic curve with an optional filled arrowhead at p2."""
        end = p2
        if head:
            a = atan2(p2[1] - p1[1], p2[0] - p1[0])
            end = (p2[0] - head * 0.8 * cos(a), p2[1] - head * 0.8 * sin(a))
            self.head(p2, a, c, head, z)
        self.add(PathPatch(MPath([p0, p1, end], [1, 3, 3]), fc='none', ec=c, lw=w * PT, zorder=z, capstyle='round'))

    def head(self, tip, a, c, s=2, z=6):
        pts = [tip] + [(tip[0] - s * cos(a + d), tip[1] - s * sin(a + d)) for d in (-0.45, 0.45)]
        self.poly(pts, c, z)

    def arrow(self, p, q, c=INK, w=0.5, s=2, z=6):
        a = atan2(q[1] - p[1], q[0] - p[0])
        self.line([p, (q[0] - s * 0.8 * cos(a), q[1] - s * 0.8 * sin(a))], c, w, z)
        self.head(q, a, c, s, z)

    def bubble(self, x, y, s, c, size=9):
        w = self.width(s, size, 'bold') + 4
        self.rect(x - w / 2, y - 3, w, 6, c, 12, 2)
        self.text(x, y, s, size, 'white', 'bold', 'center', 'center')

    # ---- figures ----------------------------------------------------------
    def person(self, x, foot, s=1.0, look=1, hand=None, elbow=None, hand2=None, elbow2=None, vest=GOLD, headset=False, seated=False, hat='white', z=8):
        """Side-view worker about 30 mm tall at s=1. `look` is 1 for right, -1 for left."""
        k, d = s, look
        hip = (x, foot - 13.5 * k)
        neck = (x + 0.4 * d * k, foot - 23.5 * k)
        if seated:
            hip = (x, foot - 8 * k)
            neck = (x + 0.2 * d * k, foot - 18 * k)
            self.line([(x - 4 * d * k, hip[1] - 9 * k), (x - 4 * d * k, hip[1] + 2.4 * k), (x + 4 * d * k, hip[1] + 2.4 * k)], GRAY, 0.9 * k, z - 1)
            self.line([(x, hip[1] + 2.4 * k), (x, foot)], GRAY, 0.9 * k, z - 1)
            self.line([hip, (x + 6 * d * k, hip[1]), (x + 6.3 * d * k, foot - 0.7 * k), (x + 8 * d * k, foot - 0.7 * k)], INK, 2.9 * k, z)
        else:
            self.line([hip, (x - 2.4 * d * k, foot - 6.5 * k), (x - 3.4 * d * k, foot - 0.9 * k), (x - 1.8 * d * k, foot - 0.9 * k)], '#2c3e54', 2.8 * k, z)
            self.line([hip, (x + 2.2 * d * k, foot - 6.8 * k), (x + 2.0 * d * k, foot - 0.9 * k), (x + 3.8 * d * k, foot - 0.9 * k)], INK, 2.8 * k, z)
        shoulder = (neck[0], neck[1] + 2.4 * k)
        if hand2:
            self.line([shoulder, elbow2, hand2], '#2c3e54', 2.0 * k, z)
            self.dot(*hand2, 1.15 * k, SKIN, z)
        self.line([(hip[0], hip[1] - 0.6 * k), (neck[0], neck[1] + 2.6 * k)], vest, 5.6 * k, z + 1)
        self.line([(hip[0] - 2.4 * k, (hip[1] + neck[1]) / 2 + 1.2 * k), (hip[0] + 2.8 * k, (hip[1] + neck[1]) / 2 + 1.2 * k)], 'white', 0.8 * k, z + 1, cap='butt')
        hx, hy = neck[0] + 0.5 * d * k, neck[1] - 2.6 * k
        self.line([(neck[0], neck[1] + 0.6 * k), (hx, hy)], SKIN, 1.9 * k, z)
        self.dot(hx, hy, 2.55 * k, SKIN, z + 1)
        if headset:
            self.line([(hx - 2.3 * d * k, hy - 0.5 * k), (hx + 1.2 * d * k, hy - 0.5 * k)], INK, 0.8 * k, z + 2, cap='butt')
            fx = hx + 0.7 * k if d > 0 else hx - 3.5 * k
            self.rect(fx, hy - 1.7 * k, 2.8 * k, 2.4 * k, INK, z + 3, 0.6 * k)
        if hat:
            self.add(Wedge((hx, hy - 0.8 * k), 2.95 * k, 180, 360, facecolor=hat, edgecolor=INK, linewidth=0.3 * k * PT, zorder=z + 2))
            self.line([(hx - 2.9 * k, hy - 0.8 * k), (hx + (3.9 if d > 0 else 2.9) * k, hy - 0.8 * k)] if d > 0 else [(hx - 3.9 * k, hy - 0.8 * k), (hx + 2.9 * k, hy - 0.8 * k)], INK, 0.55 * k, z + 3)
        if hand:
            self.line([shoulder, elbow, hand], INK, 2.1 * k, z + 4)
            self.dot(*hand, 1.25 * k, SKIN, z + 5)
        return hx, hy

    def arm(self, joints, w=2.6, c='white', z=7):
        """Robot arm drawn as outlined links with round joints."""
        self.line(joints, INK, w + 0.6, z)
        self.line(joints, c, w, z + 0.1)
        for x, y in joints[:-1]:
            self.dot(x, y, w * 0.42, STEEL, z + 0.2, INK, 0.3)

    def save(self, name, title, alt, out):
        name += self.tr('', '-ko')
        for t in self.texts:
            b = t.get_window_extent(self.r)
            x0, x1 = b.x0 / self.fig.dpi * 25.4, b.x1 / self.fig.dpi * 25.4
            y1 = self.h - b.y0 / self.fig.dpi * 25.4
            if x0 < 2 or x1 > W - 2 or y1 > self.h - 1:
                print(f'{name}: text near the edge: {t.get_text()!r} {x0:.1f} {x1:.1f} {y1:.1f}')
        boxes = [(t, t.get_window_extent(self.r)) for t in self.texts]
        for i, (a, ba) in enumerate(boxes):
            for b, bb in boxes[i + 1 :]:
                if min(ba.x1, bb.x1) - max(ba.x0, bb.x0) > 1 and min(ba.y1, bb.y1) - max(ba.y0, bb.y0) > 3:
                    print(f'{name}: overlap: {a.get_text()!r} / {b.get_text()!r}')
        meta = {'pdf': {'Title': title, 'Subject': alt, 'CreationDate': None}, 'svg': {'Title': title, 'Description': alt, 'Date': None}, 'png': {'Title': title}}
        for ext, info in meta.items():
            self.fig.savefig(out / f'{name}.{ext}', dpi=300, metadata=info, facecolor=PAPER)
        svg = out / f'{name}.svg'
        svg.write_text('\n'.join(s.rstrip() for s in svg.read_text(encoding='utf-8').splitlines()) + '\n', encoding='utf-8')
        (out / f'{name}.alt.txt').write_text(alt + '\n', encoding='utf-8')
        plt.close(self.fig)
