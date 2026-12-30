# /// script
# requires-python = ">=3.11"
# dependencies = ["matplotlib>=3.9", "pypubfigs", "fonttools", "brotli"]
# ///
"""Build the project infographics.

Run from the repository root after `npm install`:
    uv run infographics/build.py            # all five
    uv run infographics/build.py hri height # selected ones
"""

import shutil
import sys
from math import cos, isclose, pi, sin, sqrt
from statistics import mean, stdev

from matplotlib.patches import Arc, Wedge

sys.dont_write_bytecode = True

from kit import GOLD, GRAY, HERE, INK, LINE, MARGIN, MID, NAVY, PALE, ROSE, STEEL, W, Page, rows

OUT = HERE / 'out'
SITE = HERE.parent / 'src/assets/images'
FULL = W - 2 * MARGIN
SOFT = '#7f9fc3'  # lighter navy, for supporting data
# Labels that come from the data files
KOREAN = {
    'Rule of thumb': '한 동에 한 대',
    'Plan A': 'A안',
    'Plan B': 'B안',
    'Plan C': 'C안',
    'Head moves the camera': '머리로 카메라 조종',
    'Operator switches views': '조작자가 화면 전환',
    'System switches views': '시스템이 화면 전환',
    'Fixed to the welding arm': '용접 팔에 고정',
    'Left hand moves the camera': '왼손으로 카메라 조종',
    'Speed-based rule': '속도 기반 규칙',
    'Standard learning from demonstrations': '표준 모방학습',
    'Our model': '이 연구의 모델',
}


def paired_t(a, b):
    d = [x - y for x, y in zip(a, b, strict=True)]
    return mean(d) / (stdev(d) / sqrt(len(d)))


# --------------------------------------------------------------------------- 1
def hri(lang):
    data = rows('hri_paired.csv')
    col = lambda k: [float(r[k]) for r in data]
    oc, ol, tc, tl = (col(k) for k in ('overlap_controller', 'overlap_laserdex', 'time_controller_s', 'time_laserdex_s'))
    # The recovered points must reproduce what the paper reports.
    assert len(data) == 11
    assert isclose(mean(oc), 0.514, abs_tol=6e-4) and isclose(stdev(oc), 0.270, abs_tol=6e-4)
    assert isclose(mean(ol), 0.830, abs_tol=6e-4) and isclose(stdev(ol), 0.074, abs_tol=6e-4)
    assert isclose(paired_t(oc, ol), -3.35, abs_tol=0.01) and isclose(paired_t(tc, tl), 9.94, abs_tol=0.01)
    better, faster = sum(b > a for a, b in zip(oc, ol)), sum(b < a for a, b in zip(tc, tl))
    assert (better, faster) == (9, 11)

    p = Page(224, lang)
    t = p.tr
    y = p.header(
        t('Multimodal interface for construction robots', '건설 로봇을 위한 멀티모달 인터페이스'),
        t('Point first,\nthen draw with light', '먼저 가리키고,\n빛으로 그립니다'),
        t(
            'LaserDex lets a worker show a robot where to cut by pointing, drawing with a laser pointer, and speaking.',
            'LaserDex를 쓰면 작업자가 손으로 가리키고 레이저 포인터로 그리고 말로 지시해서 로봇에게 자를 곳을 알려 줄 수 있습니다.',
        ),
    )
    y0 = y + 1
    for i, x0 in enumerate((MARGIN, 61.5)):
        p.rect(x0, y0, 51.5, 54, PALE, 1, 2)
        p.poly([(x0 + 15, y0 + 4), (x0 + 49, y0 + 4), (x0 + 46, y0 + 15), (x0 + 9, y0 + 15)], 'white', 2, STEEL, 0.3)
        target = [(x0 + 29, y0 + 6.3), (x0 + 42, y0 + 6.3), (x0 + 40.4, y0 + 12.4), (x0 + 26.8, y0 + 12.4)]
        p.line([(x0 + 3, y0 + 51), (x0 + 48.5, y0 + 51)], STEEL, 0.5, 2)
        p.rect(x0 + 34.5, y0 + 42, 13, 1.6, STEEL, 5)
        p.line([(x0 + 36, y0 + 43), (x0 + 36, y0 + 50.6)], MID, 0.7, 4)
        p.line([(x0 + 46, y0 + 43), (x0 + 46, y0 + 50.6)], MID, 0.7, 4)
        hand = (x0 + 18.5, y0 + 24.5)
        p.person(x0 + 9.5, y0 + 51, 1, 1, hand, (x0 + 14.2, y0 + 30.5))
        p.rect(x0 + 38.6, y0 + 38.6, 5, 3.6, INK, 6, 0.6)
        if i == 0:
            p.poly([hand, (x0 + 24, y0 + 9.5), (x0 + 45, y0 + 9.5)], GOLD, 3, alpha=0.38)
            p.poly(target, 'none', 4, MID, 0.35, ls=(0, (2, 1.6)))
            p.arm([(x0 + 41, y0 + 38), (x0 + 42.5, y0 + 31.5), (x0 + 36.5, y0 + 28.5), (x0 + 33.5, y0 + 32)])
            p.curve((x0 + 31.5, y0 + 31), (x0 + 28.6, y0 + 25), (x0 + 32.6, y0 + 18), INK, 0.6, 9, 2.4)
            p.bubble(x0 + 11.5, y0 + 15.8, t('“Move”', '“이동”'), INK)
        else:
            p.arm([(x0 + 41, y0 + 38), (x0 + 43.5, y0 + 30), (x0 + 36.5, y0 + 24.5), (x0 + 34.5, y0 + 17.5)])
            p.poly(target, 'none', 4, ROSE, 0.75)
            p.line([(hand[0] + 0.8, hand[1] - 1), target[3]], ROSE, 0.5, 14)
            p.line([hand, (hand[0] + 2.1, hand[1] - 2.9)], INK, 1.1, 14)
            p.dot(*target[3], 1, ROSE, 14, 'white', 0.25)
            p.bubble(x0 + 11.5, y0 + 15.8, t('“Stop”', '“정지”'), INK)
    y = y0 + 60
    for x, head, body in (
        (MARGIN, t('1  Point', '1  가리키기'), t('The robot moves to the right area.', '로봇이 작업할 곳 근처로 이동합니다.')),
        (61.5, t('2  Draw', '2  그리기'), t('The robot follows the laser dot and fits a clean shape.', '로봇이 레이저 점을 따라가며 반듯한 도형으로 다듬습니다.')),
    ):
        p.text(x, y, head, 11.5, INK, 'bold')
        p.para(x, y + 4.8, body, 50, 9.2, GRAY)

    p.footer(
        t(
            'The robot traced each outline without cutting. Overlap is the area shared by the outline and the target, divided by the area the two cover together.',
            '로봇은 실제로 자르지 않고 윤곽만 따라 움직였습니다. 일치율은 그린 도형과 목표가 겹치는 면적을 둘을 합친 전체 면적으로 나눈 값입니다.',
        ),
        t(
            'Source: Yoon, Park, and Ahn (2024), J. Comput. Civ. Eng. 38(3). Points recovered from Fig. 13 and checked against the published statistics. Drawings are schematic.',
            '출처: Yoon, Park, and Ahn (2024), J. Comput. Civ. Eng. 38(3). 개인별 값은 그림 13에서 읽고 논문의 통계값과 대조했습니다. 그림은 개념도입니다.',
        ),
    )
    y = y + 19.5
    p.text(MARGIN, y, t('It was closer to the target, and quicker', '목표에 더 가깝고, 더 빨랐습니다'), 13, INK, 'black')
    p.para(
        MARGIN,
        y + 5,
        t(
            'Compared with a handheld controller. Thin lines are the 11 participants and thick lines are means.',
            '손에 쥐는 조종기와 비교한 결과입니다. 가는 선은 참가자 11명, 굵은 선은 평균입니다.',
        ),
        FULL,
        9.2,
        GRAY,
    )
    top, bottom = y + 21, p.floor - 6.5
    for x0, title, a, b, hi, ticks, fmt in (
        (MARGIN, t('Overlap with the target', '목표와의 일치율'), oc, ol, 1, (0, 0.5, 1), lambda v: f'{v * 100:.0f}%'),
        (65, t('Time to finish', '걸린 시간'), tc, tl, 140, (0, 70, 140), lambda v: t(f'{v:.0f} s', f'{v:.0f}초')),
    ):
        ty = lambda v: bottom - (bottom - top) * v / hi
        p.text(x0, y + 16, title, 9.8, INK, 'bold')
        for tick in ticks:
            p.line([(x0 + 8.5, ty(tick)), (x0 + 48, ty(tick))], LINE, 0.25, 1)
            p.text(x0 + 7.4, ty(tick), fmt(tick), 8.2, GRAY, ha='right', va='center')
        xa, xb = x0 + 18, x0 + 38
        for u, v in zip(a, b):
            p.line([(xa, ty(u)), (xb, ty(v))], MID, 0.3, 3)
        p.line([(xa, ty(mean(a))), (xb, ty(mean(b)))], NAVY, 1.1, 6)
        p.dot(xa, ty(mean(a)), 1.3, NAVY, 7)
        p.dot(xb, ty(mean(b)), 1.3, NAVY, 7)
        p.rect(xa - 11, ty(mean(a)) - 2.3, 9.2, 4.6, 'white', 2)  # keeps the gridline out of the label
        p.text(xa - 2.2, ty(mean(a)), fmt(mean(a)), 10.5, NAVY, 'bold', 'right', 'center')
        p.text(xb + 2.2, ty(mean(b)), fmt(mean(b)), 10.5, NAVY, 'bold', 'left', 'center')
        p.text(xa, bottom + 4.4, t('Controller', '조종기'), 8.8, INK, ha='center')
        p.text(xb, bottom + 4.4, 'LaserDex', 8.8, INK, 'bold', ha='center')
    p.save(
        'hri',
        t('Point first, then draw with light', '먼저 가리키고, 빛으로 그립니다'),
        t(
            'A worker points to send a robot arm to the right part of a ceiling, then draws the exact outline with a laser pointer. '
            f'In a study with 11 participants, mean overlap with the target rose from {mean(oc) * 100:.0f}% with a handheld controller to {mean(ol) * 100:.0f}% with LaserDex, '
            f'improving for {better} of 11. Mean time to finish fell from {mean(tc):.0f} to {mean(tl):.0f} seconds, and all 11 were faster. The robot traced outlines without cutting.',
            '작업자가 손으로 가리켜 로봇 팔을 천장의 작업할 곳으로 보낸 뒤 레이저 포인터로 정확한 윤곽을 그립니다. '
            f'11명이 참가한 실험에서 목표와의 평균 일치율은 조종기를 쓸 때 {mean(oc) * 100:.0f}%, LaserDex를 쓸 때 {mean(ol) * 100:.0f}%였고, 11명 중 {better}명이 LaserDex를 쓸 때 더 정확했습니다. '
            f'평균 작업 시간은 {mean(tc):.0f}초에서 {mean(tl):.0f}초로 줄었고 11명 모두 더 빨랐습니다. 로봇은 실제로 자르지 않고 윤곽만 따라 움직였습니다.',
        ),
        OUT,
    )


# --------------------------------------------------------------------------- 2
def crane(p, x, foot, top, reach, back=6, c=INK, hook=None, z=6):
    p.rect(x - 1, top, 2, foot - top, 'none', z, ec=c, lw=0.35)
    n = int((foot - top) / 3)
    for i in range(n):
        a, b = top + i * (foot - top) / n, top + (i + 1) * (foot - top) / n
        p.line([(x - 1, a), (x + 1, b)] if i % 2 else [(x + 1, a), (x - 1, b)], c, 0.25, z)
    s = 1 if reach > 0 else -1
    p.line([(x - s * back, top), (x + reach, top)], c, 0.8, z)
    p.line([(x - s * back, top), (x, top - 4), (x + reach * 0.75, top)], c, 0.25, z)
    p.line([(x, top), (x, top - 4)], c, 0.5, z)
    p.rect(x - s * back - 1.3, top, 2.6, 2.6, c, z)
    if hook:
        hx, hy = hook
        p.line([(hx, top), (hx, hy)], c, 0.25, z)
        p.line([(hx - 2.8, hy + 2), (hx, hy), (hx + 2.8, hy + 2)], c, 0.25, z)


def module(p, x, y, w=6.6, h=3.5, c='white', z=5):
    p.rect(x, y, w, h, c, z, ec=INK, lw=0.25)
    p.rect(x + 1, y + 0.9, w - 3.6, h - 1.7, SOFT, z + 0.1)


def modular(lang):
    data = [dict(r, cranes=int(r['cranes']), cost=float(r['cost_krw']) / 1e6, area=float(r['shared_area_m2'])) for r in rows('modular_plans.csv')]
    base, best = data[0], data[1]
    cut = round((1 - best['cost'] / base['cost']) * 100), round((1 - best['area'] / base['area']) * 100)
    assert cut == (7, 28)
    p = Page(220, lang)
    t = p.tr
    y = p.header(
        t('Modular construction', '모듈러 건축'),
        t('One crane per building is not the best plan', '한 동에 크레인 한 대가\n최선은 아닙니다'),
        t(
            'We built a model that chooses how many tower cranes to use, which models, and where to put them.',
            '타워크레인을 몇 대, 어떤 기종으로, 어디에 둘지 정하는 모델을 만들었습니다.',
        ),
    )
    y0 = y + 1
    p.rect(MARGIN, y0, FULL, 58, PALE, 1, 2)
    ground = y0 + 53
    p.line([(MARGIN + 3, ground), (W - MARGIN - 3, ground)], STEEL, 0.6, 2)
    for bx, floors in ((13, 6), (50, 7), (87, 4)):
        for f in range(floors):
            for k in range(3):
                module(p, bx + k * 6.8, ground - 3.7 * (f + 1))
    top = y0 + 13
    roof = ground - 3.7 * 7
    crane(p, 40, ground, top + 5, 32, hook=(59, roof - 6))
    crane(p, 80, ground, top, -30, hook=None)
    module(p, 55.7, roof - 4, c=GOLD, z=7)
    p.rect(50, top - 1.2, 22, 7.6, ROSE, 3, alpha=0.3)
    p.text(61, y0 + 7.2, t('Shared reach', '겹치는 구역'), 9.6, ROSE, 'bold', 'center')
    p.para(86, y0 + 20.5, t('Cranes that share an area can collide or wait.', '겹치는 곳에서는 부딪히거나 서로 기다려야 합니다.'), 26, 9, INK)
    p.para(11, y0 + 7.2, t('The study assumes units of 25 metric tons.', '유닛 하나의 무게를 25톤으로 가정했습니다.'), t(27, 31), 9, INK)

    p.footer(
        t(
            'A planning study of one site layout with six 15-story buildings and 1,170 units. Cost covers crane rental, transport, setup, and removal. The model does not simulate the order of installation.',
            '15층 건물 6개 동, 유닛 1,170개로 이루어진 단지를 대상으로 한 계획 단계 연구입니다. 비용은 크레인의 임대, 운반, 설치, 해체 비용입니다. 유닛을 설치하는 순서는 고려하지 않았습니다.',
        ),
        t(
            'Source: Yoon et al. (2021), Korean J. Constr. Eng. Manag. 22(1), Table 5 and Section 4.3. Plans A to C are plans 9, 14, and 16 there. The drawing is schematic.',
            '출처: 윤성부 외(2021), 한국건설관리학회 논문집 22(1), 표 5와 4.3절. A~C안은 논문의 9, 14, 16번 안입니다. 그림은 개념도입니다.',
        ),
    )
    y = y0 + 68
    p.text(MARGIN, y, t('Plan A costs less and shares less area', 'A안은 비용이 적고 덜 겹칩니다'), 13, INK, 'black')
    y = p.para(
        MARGIN,
        y + 5,
        t(
            f'Against the rule of thumb it saves {cut[0]}% on cost and {cut[1]}% on shared area. Plans B and C share even less area but cost more.',
            f'한 동에 한 대를 두는 방식보다 비용은 {cut[0]}%, 겹치는 면적은 {cut[1]}% 적습니다. B안과 C안은 겹치는 면적이 더 적지만 비용이 더 듭니다.',
        ),
        FULL,
        9.2,
        GRAY,
    )
    xc, xa, wc, wa = 44, 84, 25, 20
    y += 3.5
    p.text(xc, y, t('Cost, million won', '비용(억 원)'), 9, INK, 'bold')
    p.text(xa, y, t('Shared area, m²', '겹치는 면적(m²)'), 9, INK, 'bold')
    step = (p.floor - y - 0.5) / 4
    for i, r in enumerate(data):
        cy = y + 1 + step * (i + 0.5)
        hot = i == 1
        if hot:
            p.rect(MARGIN - 3, cy - step / 2 + 0.6, FULL + 6, step - 0.4, PALE, 1, 1.5)
        p.text(MARGIN, cy - 1.2, t(r['plan'], KOREAN[r['plan']]), 9.6, INK, 'bold')
        for k in range(r['cranes']):
            cx = MARGIN + 1 + k * 3.1
            p.line([(cx, cy + 5.2), (cx, cy + 0.7)], INK, 0.38, 5)
            p.line([(cx - 0.8, cy + 1.9), (cx + 1.7, cy + 1.9)], INK, 0.38, 5)
            p.line([(cx - 0.8, cy + 1.9), (cx, cy + 0.7), (cx + 1.4, cy + 1.9)], INK, 0.16, 5)
            p.rect(cx - 1.1, cy + 1.9, 0.7, 0.9, INK, 5)
        p.text(MARGIN + r['cranes'] * 3.1 + 1.2, cy + 4.8, t(f"{r['cranes']}", f"{r['cranes']}대"), 9, INK)
        c = NAVY if hot else MID if i == 0 else SOFT
        cost, area = t(f"{r['cost']:,.0f}", f"{r['cost'] / 100:.1f}"), f"{r['area']:.0f}"
        for x, w, v, hi, label in ((xc, wc, r['cost'], 1600, cost), (xa, wa, r['area'], 270, area)):
            p.rect(x, cy - 2, w * v / hi, 4.4, c, 4)
            p.text(x + w * v / hi + 1.2, cy + 0.2, label, 9.4, INK, 'bold' if hot else 'regular', va='center')
        p.line([(xc, cy - 3.2), (xc, cy + 3.6)], GRAY, 0.25, 5)
        p.line([(xa, cy - 3.2), (xa, cy + 3.6)], GRAY, 0.25, 5)
    plans = '; '.join(
        t(
            f"{r['plan']}, {r['cranes']} cranes, {r['cost']:,.0f} million won, {r['area']:.0f} square meters shared",
            f"{KOREAN[r['plan']]} 크레인 {r['cranes']}대, {r['cost'] / 100:.1f}억 원, 겹치는 면적 {r['area']:.0f}제곱미터",
        )
        for r in data
    )
    p.save(
        'modular',
        t('One crane per building is not the best plan', '한 동에 크레인 한 대가 최선은 아닙니다'),
        t(
            'Tower cranes lift finished building units, and cranes whose reach overlaps can collide or wait. '
            f'For a planned site with six buildings the study compared: {plans}. Plan A costs {cut[0]}% less and shares {cut[1]}% less area than one crane per building.',
            '타워크레인은 완성된 유닛을 들어 올리는데, 작업 구역이 겹치면 크레인끼리 부딪히거나 서로 기다려야 합니다. '
            f'건물 6개 동을 짓는 단지를 대상으로 네 가지 배치를 비교했습니다. {plans}. A안은 한 동에 한 대를 두는 방식보다 비용이 {cut[0]}%, 겹치는 면적이 {cut[1]}% 적습니다.',
        ),
        OUT,
    )


# --------------------------------------------------------------------------- 3
def safety(lang):
    data = rows('safety_interviews.csv')
    tally = {k: [sum(r[k] == v for r in data) for v in ('yes', 'mixed', 'no')] for k in ('useful', 'easy')}
    assert len(data) == 14 and sum(r['group'] == 'worker' for r in data) == 10
    assert tally == {'useful': [10, 1, 3], 'easy': [0, 1, 13]}
    p = Page(196, lang)
    t = p.tr
    y = p.header(
        t('Smart safety for construction sites', '건설 현장 스마트 안전장비'),
        t('Useful, but not yet easy to use', '유용하지만\n아직 쓰기 쉽지는 않습니다'),
        t(
            'We tried smart safety equipment on three building sites, then interviewed the people who wore and managed it.',
            '건설 현장 세 곳에서 스마트 안전장비를 써 본 뒤, 장비를 착용한 작업자와 관리자를 인터뷰했습니다.',
        ),
    )
    y0 = y + 1
    h = 72
    p.rect(MARGIN, y0, FULL, h, PALE, 1, 2)
    foot = y0 + h - 4
    # scaffold behind the worker
    for x in (41, 87):
        p.line([(x, y0 + 5), (x, foot)], STEEL, 1.1, 2)
    for yy in (y0 + 19, y0 + 46):
        p.line([(41, yy), (87, yy)], STEEL, 0.9, 2)
    p.line([(MARGIN + 3, foot + 0.6), (W - MARGIN - 3, foot + 0.6)], STEEL, 0.6, 2)
    s = 2.05
    cx = 58
    hx, hy = p.person(cx, foot, s, 1, (77, y0 + 38), (69, y0 + 40), (45.5, y0 + 41.5), (50, y0 + 34), hat='white')
    # helmet sensor
    p.rect(hx - 7.6, hy - 6.4, 4, 4.6, ROSE, 15, 0.8, INK, 0.3)
    # wrist band
    p.line([(73.7, y0 + 37), (73.1, y0 + 40.6)], ROSE, 1.8, 17, cap='butt')
    # belt, lanyard and hook
    p.line([(cx - 5.4, foot - 27.5), (cx + 5.6, foot - 27.5)], INK, 1.5, 13, cap='butt')
    p.curve((cx + 5, foot - 27.3), (84, foot - 14), (86.6, y0 + 44), INK, 0.6, 12)
    p.add(Arc((87, y0 + 45.2), 5.4, 6.4, theta1=100, theta2=60, ec=ROSE, lw=1.1 * 2.83, zorder=14))
    p.rect(85, y0 + 47.6, 4, 2.8, ROSE, 15, 0.6, INK, 0.3)

    def call(x, yy, tip, head, body, w, ha='left'):
        p.text(x, yy, head, 9.8, INK, 'bold')
        p.para(x, yy + 4.4, body, w, 8.8, GRAY)
        p.line(tip, INK, 0.25, 16)

    call(11, y0 + 9, [(t(37.5, 25.5), y0 + 8), (hx - 8, hy - 4)], t('Location sensor', '위치 센서'), t('on the helmet', '안전모에 부착'), 24)
    call(91, y0 + 22, [(90, y0 + 21), (73.6, y0 + 36.6)], t('Band', '밴드'), t('detects collapse and body temperature', '쓰러짐과 체온을 감지'), 21)
    call(91, y0 + 53.5, [(90.2, y0 + 53.2), (88.4, y0 + 50.8)], t('Smart hook', '안전고리'), t('reports if it is fastened', '제대로 걸었는지 알림'), 20)
    p.para(11, y0 + 46, t('The sites also tried cameras, gas detectors, and danger-zone sensors.', '카메라와 가스 감지기, 위험 구역 센서도 함께 써 봤습니다.'), 27, 8.8, GRAY)

    p.footer(
        t(
            'Interviews followed a one-month trial at each site: earthwork, framing, and finishing. Researchers coded each answer. With 14 people, the counts describe this group and are not estimates for the industry.',
            '토공사, 골조공사, 마감공사를 하는 현장에서 한 달씩 써 본 뒤 인터뷰했고, 답변은 연구진이 분류했습니다. 14명의 답이므로 업계 전체의 의견으로 볼 수는 없습니다.',
        ),
        t(
            'Source: Kang, Yoon, Park, and Ahn (2024), J. Korea Inst. Constr. Saf. 7(1), Table\u00a06 and Section\u00a04.2. Funded by KOSHA. The drawing is schematic.',
            '출처: 강동우, 윤성부, 박문서, 안창범(2024), 한국건설안전학회 논문집 7(1), 표 6과 4.2절. 안전보건공단 지원. 그림은 개념도입니다.',
        ),
    )
    y = y0 + h + 9.5
    p.text(MARGIN, y, t('What 14 people said about the wearables', '착용형 장비에 대한 14명의 답'), 13, INK, 'black')
    y += 6
    xs = [MARGIN + 2.6 + i * 7.1 + (5 if i > 9 else 0) for i in range(14)]
    p.text(xs[0] - 2.6, y, t('10 workers', '작업자 10명'), 9.2, GRAY)
    p.text(xs[10] - 2.6, y, t('4 managers', '관리자 4명'), 9.2, GRAY)
    y += 1.5
    step = (p.floor - y - 5) / 2
    for i, (key, label, tail) in enumerate(
        (
            ('useful', t('Saw it as useful', '유용하다'), t('10 yes, 1 mixed, 3 no', '그렇다 10, 반반 1, 아니다 3')),
            ('easy', t('Found it easy to use', '쓰기 쉽다'), t('0 yes, 1 mixed, 13 no', '그렇다 0, 반반 1, 아니다 13')),
        )
    ):
        ty = y + step * i + 4.6
        p.text(MARGIN, ty, label, 10, INK, 'bold')
        p.text(W - MARGIN, ty, tail, 9.4, INK, ha='right')
        for x, r in zip(xs, data):
            mark(p, x, ty + 5.4, r[key])
    ky = p.floor - 0.2
    for x, k, s_ in ((MARGIN + 1.6, 'yes', t('Yes', '그렇다')), (MARGIN + 17, 'mixed', t('Mixed', '반반')), (MARGIN + t(36, 31), 'no', t('No', '아니다'))):
        mark(p, x, ky - 1.1, k, 1.6)
        p.text(x + 3, ky, s_, 8.8, GRAY)
    p.save(
        'smart-safety',
        t('Useful, but not yet easy to use', '유용하지만 아직 쓰기 쉽지는 않습니다'),
        t(
            'Workers on three construction sites wore helmet location sensors, bands that detect collapse and body temperature, and smart safety hooks. '
            'Of 14 people interviewed (10 workers and 4 safety managers), 10 saw the wearables as useful, 1 was mixed, and 3 did not. '
            'None found them easy to use: 13 did not and 1 was mixed.',
            '건설 현장 세 곳의 작업자가 안전모 위치 센서, 쓰러짐과 체온을 감지하는 밴드, 스마트 안전고리를 착용했습니다. '
            '인터뷰한 14명(작업자 10명, 안전관리자 4명) 가운데 10명은 착용형 장비가 유용하다고 했고, 1명은 반반, 3명은 그렇지 않다고 했습니다. '
            '쓰기 쉽다고 한 사람은 없었습니다. 13명은 쉽지 않다고 했고 1명은 반반이라고 했습니다.',
        ),
        OUT,
    )


def mark(p, x, y, state, r=2.5):
    if state == 'yes':
        p.dot(x, y, r, NAVY, 5, NAVY, 0.4)
    else:
        p.dot(x, y, r, 'white', 5, NAVY if state == 'mixed' else ROSE, 0.45)
        if state == 'mixed':
            p.add(Wedge((x, y), r, 90, 270, facecolor=NAVY, zorder=6))
        else:
            k = r * 0.36
            p.line([(x - k, y - k), (x + k, y + k)], ROSE, 0.4, 6)
            p.line([(x - k, y + k), (x + k, y - k)], ROSE, 0.4, 6)


# --------------------------------------------------------------------------- 4
def viewpoint(lang):
    times = rows('viewpoint_times.csv')
    f1 = [(r['method'], float(r['f1'])) for r in rows('viewpoint_f1.csv')]
    assert round((f1[2][1] / f1[1][1] - 1) * 100) == 11  # the paper's 11% improvement
    p = Page(276, lang)
    t = p.tr
    y = p.header(
        t('Viewpoint control for remote welding', '원격 용접 로봇의 카메라 조종'),
        t('Turn your head\nto move the camera', '고개를 돌리면\n카메라가 따라옵니다'),
        t(
            'An operator welding by remote robot sees only what the camera shows. We compared five ways to control it.',
            '로봇으로 멀리서 용접하는 조작자는 카메라 화면만 볼 수 있습니다. 카메라를 조종하는 방법 다섯 가지를 비교했습니다.',
        ),
    )
    y0 = y + 1
    for i, x0 in enumerate((MARGIN, 61.5)):
        p.rect(x0, y0, 51.5, 50, PALE, 1, 2)
        g = y0 + 47
        p.line([(x0 + 3, g), (x0 + 48.5, g)], STEEL, 0.5, 2)
        # beam
        p.rect(x0 + 21, y0 + 5, 27, 1.7, MID, 3)
        p.rect(x0 + 21, y0 + 13, 27, 1.7, MID, 3)
        p.rect(x0 + 21, y0 + 6.7, 27, 6.3, STEEL, 2.9)
        seam = (x0 + 31.5, y0 + 14.7)
        p.rect(x0 + 26, y0 + 40, 21, 3.4, INK, 5, 0.8)
        for wx in (30, 43):
            p.dot(x0 + wx, y0 + 44.6, 2.3, GRAY, 5.5, INK, 0.4)
        tip = (x0 + 32, y0 + 17)
        p.arm([(x0 + 32, y0 + 39.6), (x0 + 28, y0 + 32), (x0 + 33, y0 + 25.5), tip], 2.4)
        p.dot(*seam, 1.5, GOLD, 9)
        for a in range(0, 360, 45):
            p.line([(seam[0] + 2 * cos(a * pi / 180), seam[1] + 2 * sin(a * pi / 180)), (seam[0] + 3 * cos(a * pi / 180), seam[1] + 3 * sin(a * pi / 180))], GOLD, 0.35, 9)
        if i == 0:
            cam = (x0 + 36.6, y0 + 24.4)
            p.poly([(cam[0] - 0.4, cam[1] - 2), (x0 + 29, y0 + 13), (x0 + 38, y0 + 13)], NAVY, 4, alpha=0.22)
            p.line([(x0 + 33, y0 + 24.5), cam], INK, 1.1, 8)
        else:
            cam = (x0 + 43, y0 + 24)
            p.arm([(x0 + 42, y0 + 39.6), (x0 + 45.5, y0 + 32), cam], 2.4)
            p.poly([(cam[0] - 1, cam[1] - 1.8), (x0 + 24, y0 + 13), (x0 + 41, y0 + 13)], NAVY, 4, alpha=0.22)
            p.curve((x0 + 47.8, y0 + 27), (x0 + 49.5, y0 + 21), (x0 + 45, y0 + 18.4), ROSE, 0.7, 12, 2.2)
        p.rect(cam[0] - 2, cam[1] - 2, 4, 3.4, NAVY, 11, 0.6, INK, 0.3)
        hx, hy = p.person(x0 + 9, g, 0.95, 1, (x0 + 17, g - 15), (x0 + 12, g - 12.6), headset=True, seated=True, hat=None, vest=SOFT)
        if i:
            p.curve((hx - 3.4, hy - 4), (hx + 1, hy - 8), (hx + 5, hy - 3.6), ROSE, 0.7, 12, 2.2)
    y = y0 + 55.5
    for x, head, body in (
        (MARGIN, t('Camera on the welding arm', '용접 팔에 단 카메라'), t('The view moves whenever the robot moves.', '로봇이 움직일 때마다 화면도 움직입니다.')),
        (61.5, t('Camera on its own arm', '따로 움직이는 카메라'), t('The view follows the operator’s head.', '화면이 조작자의 머리를 따라 움직입니다.')),
    ):
        p.text(x, y, head, 10, INK, 'bold')
        p.para(x, y + 4.6, body, 50, 9.2, GRAY)

    p.footer(
        t(
            'All work was done in virtual reality, not with a real robot. Head control was reliably faster than the fixed and hand-controlled cameras, but not than either switching mode.',
            '모두 가상현실에서 한 실험이며 실제 로봇은 쓰지 않았습니다. 머리로 조종하는 방법은 고정된 카메라나 손으로 조종하는 카메라보다 통계적으로 유의하게 빨랐지만, 화면을 전환하는 두 방법과는 유의한 차이가 없었습니다.',
        ),
        t(
            'Sources: Yoon, Park, and Ahn (2025), Autom. Constr. 172, 106053, with medians and quartiles read from Fig. 6; and Adv. Eng. Inform. 68, 103665, Table\u00a02. Drawings are schematic.',
            '출처: Yoon, Park, and Ahn (2025), Autom. Constr. 172, 106053(중앙값과 사분위수는 그림 6에서 읽음), Adv. Eng. Inform. 68, 103665, 표 2. 그림은 개념도입니다.',
        ),
    )
    y += 18.5
    p.text(MARGIN, y, t('Head control had the shortest median time', '머리로 조종할 때 걸린 시간의 중앙값이 가장 짧았습니다'), 13, INK, 'black')
    y = p.para(
        MARGIN,
        y + 5,
        t(
            'Minutes to weld ten seams, 20 participants. Dots are medians, bars span the middle half. Switching alternates between the two setups.',
            '참가자 20명이 이음매 10곳을 용접하는 데 걸린 시간(분)입니다. 점은 중앙값, 막대는 가운데 절반의 범위입니다. ‘전환’은 위의 두 카메라를 오가는 방법입니다.',
        ),
        FULL,
        9.2,
        GRAY,
    )
    x0, x1 = 54, 101
    tx = lambda v: x0 + (x1 - x0) * v / 15
    y += 4
    p.text(W - MARGIN, y - 1.6, t('Median', '중앙값'), 8.8, GRAY, ha='right')
    for tick in (0, 5, 10, 15):
        p.line([(tx(tick), y), (tx(tick), y + 35)], LINE, 0.25, 1)
        p.text(tx(tick), y + 39, str(tick), 8.6, GRAY, ha='center')
    for i, r in enumerate(times):
        cy = y + 3.5 + i * 7
        a, m, b = (float(r[k]) / 60 for k in ('q1_s', 'median_s', 'q3_s'))
        hot = i == 0
        p.text(MARGIN, cy, t(r['technique'], KOREAN[r['technique']]), 9.2, INK, 'bold' if hot else 'regular', va='center')
        p.rect(tx(a), cy - 1.4, tx(b) - tx(a), 2.8, NAVY if hot else MID, 3, 0.8, alpha=0.35)
        p.dot(tx(m), cy, 1.5, NAVY if hot else GRAY, 6)
        p.text(W - MARGIN, cy, f'{m:.1f}', 10, NAVY if hot else INK, 'bold' if hot else 'regular', 'right', 'center')
    y += 46
    # 14 of 20 gave the top score
    for k in range(20):
        px, py = MARGIN + 1.7 + (k % 10) * 4.1, y + (k // 10) * 7
        c = NAVY if k < 14 else STEEL
        p.dot(px, py - 0.2, 1.05, c, 5)
        p.line([(px, py + 2.3), (px, py + 3.4)], c, 2.1, 5)
    p.text(53, y + 3.4, t('14 of 20', '20명 중 14명이'), 13, NAVY, 'black')
    p.para(53, y + 8, t('participants gave head control the top score for preference.', '머리로 조종하는 방법에 가장 높은 선호도 점수를 줬습니다.'), 60, 9.2, INK)
    y += 22.5
    p.text(MARGIN, y, t('Can software learn when to switch views?', '언제 화면을 바꿀지 모델이 배울 수 있을까요?'), 13, INK, 'black')
    y = p.para(
        MARGIN,
        y + 5,
        t(
            'Match with people’s own switches, where 1 is perfect (F1 score). Tested on recordings from two people.',
            '사람이 화면을 바꾼 순간과 얼마나 일치하는지를 나타내는 F1 점수입니다. 1이면 완전히 일치합니다. 두 사람의 기록으로 시험했습니다.',
        ),
        FULL,
        9.2,
        GRAY,
    )
    bx, bw = 71, 33
    for i, (name, v) in enumerate(f1):
        cy = y + 2 + i * 6.4
        hot = i == 2
        p.text(MARGIN, cy, t(name, KOREAN[name]), 9.2, INK, 'bold' if hot else 'regular', va='center')
        p.rect(bx, cy - 2, bw, 4, PALE, 2)
        p.rect(bx, cy - 2, bw * v, 4, NAVY if hot else MID, 3)
        p.text(W - MARGIN, cy, f'{v:.2f}', 10, NAVY if hot else INK, 'bold' if hot else 'regular', 'right', 'center')
    med = ', '.join(f"{t(r['technique'].lower(), KOREAN[r['technique']])} {float(r['median_s']) / 60:.1f}{t('', '분')}" for r in times)
    p.save(
        'viewpoint',
        t('Turn your head to move the camera', '고개를 돌리면 카메라가 따라옵니다'),
        t(
            'A camera fixed to the welding arm moves with the robot, while a camera on its own arm can follow the operator’s head. '
            f'In virtual reality, 20 participants welded ten seams with five techniques. Median minutes: {med}. Fourteen of 20 gave head control the top preference score. '
            'A model trained to predict when people switch views scored 0.63 on a timing score where 1 is perfect, against 0.57 for a standard method and 0.17 for a speed-based rule.',
            '용접 팔에 고정한 카메라는 로봇과 함께 움직이고, 따로 움직이는 카메라는 조작자의 머리를 따라 움직일 수 있습니다. '
            f'가상현실에서 20명이 다섯 가지 방법으로 이음매 10곳을 용접했습니다. 걸린 시간의 중앙값은 {med}입니다. 20명 중 14명이 머리로 조종하는 방법에 가장 높은 선호도 점수를 줬습니다. '
            '사람이 화면을 바꾸는 순간을 예측하도록 학습한 모델의 점수는 0.63으로(1이면 완전히 일치), 표준 모방학습 0.57, 속도 기반 규칙 0.17보다 높았습니다.',
        ),
        OUT,
    )


# --------------------------------------------------------------------------- 5
def height(lang):
    data = {r['type']: int(r['deaths']) for r in rows('height_deaths.csv')}
    total, falls = sum(data.values()), data['Falls']
    assert (total, falls) == (356, 198) and round(falls / total * 1000) == 556
    p = Page(256, lang)
    t = p.tr
    y = p.header(
        t('Robots for work at height', '고소작업 로봇'),
        t('Falls cause most accident deaths in Korean construction', '건설업 사고사망의\n절반 이상이 추락입니다'),
        t(
            f'Of {total} construction workers counted as killed in accidents in 2023, {falls} died in falls. Each dot is one person.',
            f'2023년 건설업 사고사망자로 집계된 {total}명 가운데 {falls}명이 추락으로 숨졌습니다. 점 하나가 한 사람입니다.',
        ),
    )
    y += 1.5
    cols, pitch = 40, FULL / 40
    for i in range(total):
        p.dot(MARGIN + pitch * (i % cols + 0.5), y + pitch * (i // cols + 0.5), 1.02, ROSE if i < falls else STEEL, 3)
    y += pitch * 9 + 4.6
    p.text(MARGIN, y, t(f'{falls} falls ({falls / total * 100:.0f}%)', f'추락 {falls}명({falls / total * 100:.0f}%)'), 10, ROSE, 'bold')
    p.text(W - MARGIN, y, t(f'{total - falls} other accidents', f'그 밖의 사고 {total - falls}명'), 10, GRAY, ha='right')

    y += 11
    p.text(MARGIN, y, t('Send the robot up, keep people down', '로봇은 위에서, 사람은 아래에서'), 13, INK, 'black')
    y0 = y + 4
    h = 68
    p.rect(MARGIN, y0, FULL, h, PALE, 1, 2)
    g = y0 + h - 5
    p.line([(MARGIN + 3, g), (W - MARGIN - 3, g)], STEEL, 0.6, 2)
    # steel frame
    p.rect(40, y0 + 4, 69, 2, MID, 3)
    p.rect(40, y0 + 6, 69, 6, STEEL, 2.9)
    p.rect(40, y0 + 12, 69, 2, MID, 3)
    p.rect(103, y0 + 14, 5, h - 19, STEEL, 2.5)
    # base, scissor lift, platform
    p.rect(62, g - 9, 32, 6, INK, 6, 1)
    for wx in (67, 89):
        p.dot(wx, g - 2.8, 2.8, GRAY, 7, INK, 0.5)
    lo, hi = g - 9, y0 + 41
    n = 2
    for k in range(n):
        a, b = lo - (lo - hi) * k / n, lo - (lo - hi) * (k + 1) / n
        p.line([(66, a), (90, b)], NAVY, 1, 5)
        p.line([(90, a), (66, b)], NAVY, 1, 5)
    p.rect(61, hi - 2, 34, 2.4, INK, 6, 0.6)
    p.rect(74, hi - 12, 8, 10.5, 'white', 7, 1.4, INK, 0.4)
    p.rect(75.4, hi - 15.6, 5.2, 3.8, INK, 7, 1.2)
    p.dot(78.8, hi - 13.7, 0.7, GOLD, 9)
    p.arm([(75, hi - 9), (68, hi - 11), (66.5, hi - 19), (70, y0 + 16.5)], 2.1, z=8)
    p.arm([(81, hi - 9), (89, hi - 9.5), (92, hi - 16), (100, hi - 17)], 2.1, z=8)
    p.dot(70.4, y0 + 14.6, 1.4, GOLD, 10)
    for a in range(0, 360, 45):
        p.line([(70.4 + 2 * cos(a * pi / 180), y0 + 14.6 + 2 * sin(a * pi / 180)), (70.4 + 3 * cos(a * pi / 180), y0 + 14.6 + 3 * sin(a * pi / 180))], GOLD, 0.35, 10)
    p.line([(101.6, hi - 21), (101.6, hi - 13)], ROSE, 2.2, 10)
    p.rect(103, hi - 22, 1, 28, ROSE, 4)
    p.person(18, g, 1, 1, (28.5, g - 17), (22.6, g - 15.4), headset=True, hat='white')
    for r_ in (4, 7, 10):
        th = [(-0.55 + 1.1 * k / 10) for k in range(11)]
        p.line([(30 + r_ * cos(t), g - 19 + r_ * sin(t)) for t in th], NAVY, 0.5, 6, alpha=0.8)
    p.para(11, y0 + 8, t('People guide and check from the ground with XR headsets', '사람은 지상에서 XR 헤드셋으로 로봇을 이끌고 확인합니다'), 27, 9, INK)
    for tx, ty, s, end in (
        (45, hi - 7, t('Two arms', '양팔'), (66, hi - 11)),
        (45, hi + 8.5, t('Lift', '리프트'), (67, hi + 6)),
        (30.5, g - 5.6, t('Self-driving base', '자율주행 하부'), (61.5, g - 5.6)),
    ):
        p.text(tx, ty, s, 9, INK, 'bold', va='center')
        p.line([(tx + p.width(s, 9, 'bold') + 1, ty), end], INK, 0.25, 9)

    p.footer(
        t(
            'Speeds are project goals set to match or exceed skilled workers, not results. The robots are in development. XR covers virtual and augmented reality.',
            '속도는 숙련공과 같거나 더 빠르게 잡은 과제 목표이며 결과가 아닙니다. 로봇은 개발하고 있습니다. XR은 가상현실과 증강현실을 아우르는 말입니다.',
        ),
        t(
            'Sources: Ministry of Employment and Labor, Korea, accident deaths approved for compensation in 2023 (press release, 30 April 2024); SNU Construction Engineering & Management Lab project page. The drawing is schematic.',
            '출처: 고용노동부 보도자료(2024년 4월 30일), 2023년 유족급여 승인 기준 사고사망자. 서울대학교 건설기술연구실 과제 소개. 그림은 개념도입니다.',
        ),
    )
    y = y0 + h + 9
    p.text(MARGIN, y, t('One robot, three jobs, and the speed we aim for', '로봇 한 대로 하는 세 가지 작업과 목표 속도'), 13, INK, 'black')
    y += 11.5
    for x, name, num, unit, tool in (
        (MARGIN, t('Welding steel', '철골 용접'), '18.8', t('cm per minute', 'cm/분'), 'weld'),
        (44, t('Painting walls', '벽면 도장'), '8.9', t('m² per hour', 'm²/시간'), 'roll'),
        (81, t('Spraying fireproofing', '내화뿜칠'), '11.2', t('m² per hour', 'm²/시간'), 'spray'),
    ):
        ix, iy = x + 5, y
        p.dot(ix, iy, 5, PALE, 2)
        if tool == 'weld':
            p.line([(ix - 3, iy + 2.6), (ix + 0.2, iy - 0.4)], INK, 1.2, 5)
            p.dot(ix + 1.3, iy - 1.5, 1, GOLD, 6)
            for a in range(0, 360, 60):
                p.line([(ix + 1.3 + 1.5 * cos(a * pi / 180), iy - 1.5 + 1.5 * sin(a * pi / 180)), (ix + 1.3 + 2.2 * cos(a * pi / 180), iy - 1.5 + 2.2 * sin(a * pi / 180))], GOLD, 0.35, 6)
        elif tool == 'roll':
            p.rect(ix - 3, iy - 3, 5.4, 2.2, ROSE, 6, 0.4)
            p.line([(ix + 2.4, iy - 1.9), (ix + 3.3, iy - 1.9), (ix + 3.3, iy + 0.4), (ix, iy + 0.4), (ix, iy + 3.4)], INK, 0.6, 5)
        else:
            p.line([(ix - 3.4, iy), (ix - 0.8, iy)], INK, 1.6, 5)
            for dy in (-2.4, -1.2, 0, 1.2, 2.4):
                for k in (1, 2, 3):
                    p.dot(ix - 0.2 + k * 1.1, iy + dy * k / 3, 0.34, GRAY, 6)
        p.text(x + 12, y + 1.9, num, 16, NAVY, 'black')
        p.text(x, y + 9.8, unit, 9.2, GRAY)
        p.text(x, y + 14.4, name, 9.2, INK, 'bold')
    y += 23
    w3 = FULL / 3
    for i, lines in enumerate(
        (
            (t('Adapt', '상용 로봇으로'), t('commercial robots', '시작')),
            (t('Move to the', '새 로봇에'), t('new robot', '기술 이전')),
            (t('Test in Gimje', '김제 시험장과'), t('and on real sites', '실제 현장에서 실증')),
        )
    ):
        x = MARGIN + i * w3
        p.poly([(x, y), (x + w3 - 3, y), (x + w3 - 0.4, y + 5.4), (x + w3 - 3, y + 10.8), (x, y + 10.8), (x + 2.6 if i else x, y + 5.4)], PALE, 3)
        p.text(x + 4, y + 4.7, lines[0], 8.8, INK, 'bold')
        p.text(x + 4, y + 8.7, lines[1], 8.8, INK, 'bold')
    p.text(MARGIN, y + 15.4, '2025', 9, GRAY)
    p.text(W - MARGIN, y + 15.4, '2029', 9, GRAY, ha='right')
    p.save(
        'work-at-height',
        t('Falls cause most accident deaths in Korean construction', '건설업 사고사망의 절반 이상이 추락입니다'),
        t(
            f'In 2023, {falls} of {total} workers killed in construction accidents in Korea died in falls ({falls / total * 100:.0f}%). '
            'The project is developing one robot with a self-driving base, a lift, and two arms, guided by people on the ground using XR headsets. '
            'Target speeds are 18.8 cm per minute for welding, 8.9 square meters per hour for painting, and 11.2 square meters per hour for spraying fireproofing. These are goals, not results. The project runs from 2025 to 2029.',
            f'2023년 건설업 사고사망자 {total}명 가운데 {falls}명({falls / total * 100:.0f}%)이 추락으로 숨졌습니다. '
            '이 프로젝트는 스스로 이동하는 하부와 리프트, 두 팔을 갖춘 로봇을 개발하며, 사람은 지상에서 XR 헤드셋으로 로봇을 이끕니다. '
            '목표 속도는 용접이 1분에 18.8cm, 도장이 1시간에 8.9제곱미터, 내화뿜칠이 1시간에 11.2제곱미터입니다. 결과가 아니라 목표입니다. 프로젝트는 2025년부터 2029년까지 진행합니다.',
        ),
        OUT,
    )


ALL = {'hri': hri, 'modular': modular, 'safety': safety, 'viewpoint': viewpoint, 'height': height}

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for key in sys.argv[1:] or ALL:
        for lang in ('en', 'ko'):
            ALL[key](lang)
        print('built', key)
    for png in OUT.glob('*.png'):
        name = png.stem.removesuffix('-ko')
        shutil.copyfile(png, SITE / f'project-{name}-infographic{png.stem[len(name):]}.png')
