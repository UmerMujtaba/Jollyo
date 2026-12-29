"""Generates KidduZone's drawn animals, vehicles and song pictures as SVG strings.

Faces share one template (round head, shine, ink eyes, pink cheeks) so every
animal matches the design's AnimalFace style. Vehicles are flat side views on a
100x72 box. Output: preview.html (for checking) and LearnPictures.js (for the app).
"""
import json, math

INK = '#2E2A4F'
CHEEK = '<ellipse cx="26" cy="66" rx="7" ry="4.5" fill="#FF8C8C" opacity=".65"/><ellipse cx="74" cy="66" rx="7" ry="4.5" fill="#FF8C8C" opacity=".65"/>'


def eyes(y=50, dx=12):
    return (f'<circle cx="{50-dx}" cy="{y}" r="5.5" fill="{INK}"/><circle cx="{50+dx}" cy="{y}" r="5.5" fill="{INK}"/>'
            f'<circle cx="{52-dx}" cy="{y-2}" r="2" fill="#fff"/><circle cx="{52+dx}" cy="{y-2}" r="2" fill="#fff"/>')


SMILE = f'<path d="M42 70 Q50 78 58 70" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
SNOUT = f'<ellipse cx="50" cy="66" rx="14" ry="10" fill="#fff" opacity=".7"/><path d="M45 61 h10 l-5 5z" fill="{INK}"/>'


def face(col, behind='', front='', features=None, head=None):
    """behind: drawn before the head (ears, mane). front: on top (snouts, beaks)."""
    head = head or f'<circle cx="50" cy="56" r="38" fill="{col}"/>'
    feats = features if features is not None else eyes() + SMILE + CHEEK
    return (f'<svg viewBox="-14 -16 128 128" xmlns="http://www.w3.org/2000/svg">'
            f'<defs><radialGradient id="g" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'
            f'<ellipse cx="50" cy="106" rx="34" ry="5" fill="{INK}" opacity=".08"/>'
            f'{behind}{head}<circle cx="50" cy="56" r="38" fill="url(#g)"/>{feats}{front}</svg>')


def ears_round(col, inner=None, r=14):
    s = f'<circle cx="22" cy="24" r="{r}" fill="{col}"/><circle cx="78" cy="24" r="{r}" fill="{col}"/>'
    if inner:
        s += f'<circle cx="22" cy="24" r="{r*0.5}" fill="{inner}"/><circle cx="78" cy="24" r="{r*0.5}" fill="{inner}"/>'
    return s


def ears_point(col, inner='#FF9D9D'):
    return (f'<path d="M14 32 L20 4 L42 20Z M86 32 L80 4 L58 20Z" fill="{col}"/>'
            f'<path d="M20 24 L22 13 L31 20Z M80 24 L78 13 L69 20Z" fill="{inner}"/>')


def ears_side(col, inner='#FFB3B3'):
    return (f'<ellipse cx="10" cy="44" rx="16" ry="9" transform="rotate(-20 10 44)" fill="{col}"/>'
            f'<ellipse cx="90" cy="44" rx="16" ry="9" transform="rotate(20 90 44)" fill="{col}"/>'
            f'<ellipse cx="10" cy="44" rx="9" ry="4.5" transform="rotate(-20 10 44)" fill="{inner}"/>'
            f'<ellipse cx="90" cy="44" rx="9" ry="4.5" transform="rotate(20 90 44)" fill="{inner}"/>')


def horns(col='#F6EEE6', edge='#D9CBB3'):
    return (f'<path d="M24 26 C10 22 6 8 14 2 C16 14 24 16 32 20Z" fill="{col}" stroke="{edge}" stroke-width="2"/>'
            f'<path d="M76 26 C90 22 94 8 86 2 C84 14 76 16 68 20Z" fill="{col}" stroke="{edge}" stroke-width="2"/>')


def muzzle(col, nostrils=True, w=22, h=15, y=70):
    s = f'<ellipse cx="50" cy="{y}" rx="{w}" ry="{h}" fill="{col}"/>'
    if nostrils:
        s += f'<ellipse cx="42" cy="{y}" rx="3.5" ry="4.5" fill="{INK}" opacity=".7"/><ellipse cx="58" cy="{y}" rx="3.5" ry="4.5" fill="{INK}" opacity=".7"/>'
    return s


def spots(col, pts):
    return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/>' for x, y, r in pts)


def beak(col='#FFA45C', edge='#EE8636', y=64):
    return f'<path d="M40 {y} Q50 {y-8} 60 {y} Q50 {y+14} 40 {y}Z" fill="{col}" stroke="{edge}" stroke-width="2" stroke-linejoin="round"/><path d="M41 {y+1} H59" stroke="{edge}" stroke-width="2"/>'


ANIMALS = {
    'Alligator': face('#5ED3A5',
        behind='<circle cx="34" cy="26" r="12" fill="#5ED3A5"/><circle cx="66" cy="26" r="12" fill="#5ED3A5"/>',
        features=eyes(26) + CHEEK,
        front=f'<ellipse cx="50" cy="72" rx="34" ry="16" fill="#8FE3C0"/><path d="M24 70 Q50 82 76 70" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
              '<path d="M32 72 l3 5 3-5 M44 75 l3 5 3-5 M56 75 l3 5 3-5" fill="#fff"/><circle cx="40" cy="64" r="2" fill="#2E2A4F"/><circle cx="60" cy="64" r="2" fill="#2E2A4F"/>'),
    'Gorilla': face('#6B6478', behind=ears_round('#6B6478', '#A69EB5', 11),
        front=f'<path d="M24 56 C24 36 76 36 76 56 C76 76 64 92 50 92 C36 92 24 76 24 56Z" fill="#B8AFC6"/>' + eyes(56, 11) + f'<ellipse cx="44" cy="70" rx="3" ry="2.5" fill="{INK}"/><ellipse cx="56" cy="70" rx="3" ry="2.5" fill="{INK}"/><path d="M42 80 Q50 86 58 80" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
        features=CHEEK),
    'Leopard': face('#FFC94D', behind=ears_round('#FFC94D', '#F09A3E', 12),
        front=spots('#B7772C', [(28, 40, 4), (72, 40, 4), (50, 28, 4), (34, 30, 3), (66, 30, 3), (24, 54, 3), (76, 54, 3)]) + SNOUT),
    'Elephant': face('#A9BCDB', behind='<ellipse cx="10" cy="52" rx="22" ry="28" fill="#8FA6C9"/><ellipse cx="90" cy="52" rx="22" ry="28" fill="#8FA6C9"/><ellipse cx="10" cy="52" rx="13" ry="18" fill="#FFC2D1" opacity=".7"/><ellipse cx="90" cy="52" rx="13" ry="18" fill="#FFC2D1" opacity=".7"/>',
        features=eyes() + CHEEK,
        front='<path d="M50 58 C50 80 44 92 34 94" stroke="#A9BCDB" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M50 58 C50 80 44 92 34 94" stroke="#8FA6C9" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>'),
    'Buffalo': face('#7A5A48', behind=horns() + ears_side('#7A5A48', '#B98F77'),
        features=eyes(48) + CHEEK, front=muzzle('#B98F77')),
    'Wolf': face('#9AA3B5', behind=ears_point('#9AA3B5', '#DDE2EC'),
        front=f'<path d="M30 60 Q50 46 70 60 Q66 84 50 88 Q34 84 30 60Z" fill="#E8ECF4"/><ellipse cx="50" cy="66" rx="6" ry="4.5" fill="{INK}"/><path d="M44 76 Q50 81 56 76" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>',
        features=eyes(48) + CHEEK),
    'Rhinoceros': face('#B5B9C6', behind=ears_side('#B5B9C6', '#DCDFE8'),
        features=eyes(46) + CHEEK,
        front=muzzle('#D5D8E1', y=72) + '<path d="M44 58 L50 34 L56 58Z" fill="#F6EEE6" stroke="#D9CBB3" stroke-width="2" stroke-linejoin="round"/>'),
    'Lion': face('#FFC94D', behind=''.join(f'<circle cx="{50+38*math.cos(a/12*2*math.pi):.1f}" cy="{56+38*math.sin(a/12*2*math.pi):.1f}" r="15" fill="#F09A3E"/>' for a in range(12)),
        front=SNOUT),
    'Tiger': face('#FFA45C', behind=ears_round('#FFA45C', '#fff', 12),
        front='<path d="M50 18 v10 M40 20 l3 9 M60 20 l-3 9" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/><path d="M12 52 h12 M13 62 h10 M88 52 h-12 M87 62 h-10" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/>' + SNOUT),
    'Sheep': face('#4A4560', behind=''.join(f'<circle cx="{50+36*math.cos(a/10*2*math.pi):.1f}" cy="{54+34*math.sin(a/10*2*math.pi):.1f}" r="16" fill="#F6EEE6"/>' for a in range(10)) + ears_side('#4A4560', '#6B6478'),
        head='<ellipse cx="50" cy="60" rx="26" ry="30" fill="#4A4560"/>',
        features=f'<circle cx="40" cy="54" r="5" fill="#fff"/><circle cx="60" cy="54" r="5" fill="#fff"/><circle cx="40" cy="55" r="3" fill="{INK}"/><circle cx="60" cy="55" r="3" fill="{INK}"/><path d="M44 74 Q50 79 56 74" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
        front='<circle cx="50" cy="28" r="10" fill="#F6EEE6"/><circle cx="40" cy="30" r="8" fill="#F6EEE6"/><circle cx="60" cy="30" r="8" fill="#F6EEE6"/>'),
    'Cow': face('#FFFFFF', behind=horns() + ears_side('#FFFFFF', '#FFB3C1'),
        features=eyes(46) + CHEEK,
        front=spots('#4A4560', [(30, 38, 8), (70, 32, 6)]) + muzzle('#FFB3C1', y=72) + '<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
    'Chicken': face('#FFFFFF', behind='<path d="M38 22 C36 8 46 6 48 16 C50 6 60 6 58 18 C62 12 70 16 64 24Z" fill="#FF4D4F"/>',
        features=eyes(50) + CHEEK,
        front=beak(y=62) + '<path d="M46 74 C44 84 56 84 54 74Z" fill="#FF4D4F"/><circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
    'Goat': face('#EFE6D8', behind=horns('#C9B79A', '#A8916E') + ears_side('#EFE6D8', '#FFC2D1'),
        features=eyes(48) + CHEEK,
        front=f'<ellipse cx="50" cy="70" rx="14" ry="10" fill="#fff"/><path d="M45 66 h10 l-5 5z" fill="{INK}"/><path d="M44 86 Q50 104 56 86Z" fill="#D9CBB3"/>'),
    'Dog': face('#E0A86B', behind='<ellipse cx="16" cy="44" rx="12" ry="24" transform="rotate(14 16 44)" fill="#8C5C35"/><ellipse cx="84" cy="44" rx="12" ry="24" transform="rotate(-14 84 44)" fill="#8C5C35"/>',
        front=f'<ellipse cx="50" cy="68" rx="16" ry="12" fill="#F6E2C8"/><ellipse cx="50" cy="62" rx="6" ry="4.5" fill="{INK}"/><path d="M44 74 Q50 79 56 74" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M47 76 h6 v7 a3 3 0 0 1 -6 0z" fill="#FF8C8C"/><circle cx="66" cy="40" r="9" fill="#8C5C35" opacity=".6"/>',
        features=eyes(50) + CHEEK),
    'Goose': face('#FFFFFF', features=eyes(48) + CHEEK,
        front=beak('#FFA45C', '#EE8636', 64) + '<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/><path d="M34 22 Q50 12 66 22" stroke="#EADFCF" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    'Rooster': face('#FFF5CC', behind='<path d="M30 24 C24 6 38 2 42 14 C42 0 58 0 56 14 C62 2 76 8 68 24Z" fill="#FF4D4F"/><path d="M84 40 C104 30 108 60 92 70 C100 56 94 46 84 48Z" fill="#3FC17E"/><path d="M86 52 C104 50 104 76 88 80 C96 70 92 60 84 60Z" fill="#3D8BFF"/>',
        features=eyes(50) + CHEEK,
        front=beak('#FFD84D', '#E9B92A', 62) + '<path d="M46 74 C42 88 58 88 54 74Z" fill="#FF4D4F"/>'),
    'Cat': face('#FFD84D', behind=ears_point('#FFD84D'),
        front=SNOUT + '<path d="M14 62 h14 M16 70 l12 -4 M86 62 h-14 M84 70 l-12 -4" stroke="#2E2A4F" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>'),
    'Horse': face('#C98A4B', behind='<path d="M24 30 L22 2 L42 20Z M76 30 L78 2 L58 20Z" fill="#C98A4B"/><path d="M40 20 C40 6 60 6 60 20 C62 30 54 34 50 36 C46 34 38 30 40 20Z" fill="#6B4528"/>',
        head='<ellipse cx="50" cy="58" rx="32" ry="38" fill="#C98A4B"/>',
        features=eyes(48, 14) + CHEEK,
        front=muzzle('#E8C29A', y=80, w=20, h=13) + '<path d="M44 36 C46 30 54 30 56 36Z" fill="#fff" opacity=".7"/>'),
    'Duck': face('#FFD84D', features=eyes(48) + CHEEK,
        front='<ellipse cx="50" cy="70" rx="20" ry="9" fill="#FFA45C"/><path d="M32 70 H68" stroke="#EE8636" stroke-width="2.5"/><path d="M48 16 C46 6 56 4 56 12 C60 6 66 12 58 18Z" fill="#FFD84D"/>'),
    'Sparrow': face('#C98A4B', features=eyes(48) + CHEEK,
        front='<path d="M28 60 Q50 100 72 60 Q50 72 28 60Z" fill="#F6E2C8"/>' + beak('#4A4560', '#2E2A4F', 60) + '<path d="M30 30 Q50 14 70 30 Q50 26 30 30Z" fill="#8C5C35"/>'),
    'Parrot': face('#3FC17E', behind='<path d="M40 22 C34 4 48 0 50 14 C52 0 66 4 60 22Z" fill="#FF4D4F"/>',
        features=eyes(46) + CHEEK,
        front='<path d="M40 60 Q50 50 60 60 Q62 74 50 82 Q52 70 40 60Z" fill="#FFD84D" stroke="#E9B92A" stroke-width="2" stroke-linejoin="round"/><path d="M22 70 Q30 86 44 88" stroke="#3D8BFF" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M78 70 Q70 86 56 88" stroke="#3D8BFF" stroke-width="8" fill="none" stroke-linecap="round"/>'),
    'Crow': face('#3E3A55', features=f'<circle cx="38" cy="50" r="7" fill="#fff"/><circle cx="62" cy="50" r="7" fill="#fff"/><circle cx="39" cy="51" r="4" fill="{INK}"/><circle cx="63" cy="51" r="4" fill="{INK}"/>' + CHEEK,
        front=beak('#9AA3B5', '#6B6478', 64) + '<path d="M44 20 C42 8 52 6 52 14 C56 6 64 10 56 20Z" fill="#3E3A55"/>'),
}


# ---------- Full bodies: the face above sits on a chibi body (v2: whole animals, not heads) ----------
def _face_inner(svg):
    x = svg.split('>', 1)[1].rsplit('</svg>', 1)[0]
    x = x.replace('<ellipse cx="50" cy="106" rx="34" ry="5" fill="#2E2A4F" opacity=".08"/>', '')
    return x.replace('id="g"', 'id="gH"').replace('url(#g)', 'url(#gH)')


def _leg(x, y, w, h, col, foot=None):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{w/2:.1f}" fill="{col}"/>'
    if foot:
        s += f'<ellipse cx="{x+w/2:.1f}" cy="{y+h-2}" rx="{w/2+0.5:.1f}" ry="3" fill="{foot}"/>'
    return s


TAILS = {
    'curl': lambda c: f'<path d="M84 82 C100 80 102 64 94 60 C90 58 88 64 92 66" stroke="{c}" stroke-width="5" fill="none" stroke-linecap="round"/>',
    'up': lambda c: f'<path d="M84 84 C98 78 98 58 92 50" stroke="{c}" stroke-width="5" fill="none" stroke-linecap="round"/>',
    'tuft': lambda c: f'<path d="M84 84 C98 84 100 70 102 64" stroke="{c}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="103" cy="61" rx="6" ry="8" fill="#B7772C"/>',
    'bushy': lambda c: f'<path d="M82 86 C100 92 110 78 106 64 C100 74 92 78 82 78Z" fill="{c}"/><path d="M104 68 C106 72 104 76 101 78" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
    'long': lambda c: f'<path d="M84 76 C104 76 108 96 100 108 C98 96 92 88 84 86Z" fill="{c}"/>',
    'stub': lambda c: f'<circle cx="88" cy="80" r="5" fill="{c}"/>',
    'thin': lambda c: f'<path d="M85 84 C96 86 98 96 104 94" stroke="{c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    'none': lambda c: '',
}


def quad(face_svg, body, belly, leg, tail='thin', tail_col=None, extra='', leg_h=18, foot=None, body_ry=19):
    back = leg  # back legs a touch darker by opacity layer
    legs = (_leg(33, 86, 11, leg_h - 4, back, foot) + _leg(76, 86, 11, leg_h - 4, back, foot)
            + f'<g opacity=".18"><rect x="33" y="86" width="11" height="{leg_h-4}" rx="5.5" fill="#2E2A4F"/><rect x="76" y="86" width="11" height="{leg_h-4}" rx="5.5" fill="#2E2A4F"/></g>'
            + _leg(45, 88, 12, leg_h, leg, foot) + _leg(63, 88, 12, leg_h, leg, foot))
    return (f'<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">'
            f'<ellipse cx="60" cy="{88+leg_h}" rx="38" ry="4.5" fill="{INK}" opacity=".09"/>'
            + TAILS[tail](tail_col or body) + legs
            + f'<ellipse cx="60" cy="82" rx="30" ry="{body_ry}" fill="{body}"/>'
            + f'<ellipse cx="60" cy="{86+ (body_ry-19)/2:.1f}" rx="17" ry="{body_ry*0.62:.1f}" fill="{belly}"/>' + extra
            + f'<g transform="translate(26.5 4) scale(.67)">{_face_inner(face_svg)}</g></svg>')


def bird(face_svg, body, wing, leg='#FFA45C', extra='', tail=''):
    return (f'<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">'
            f'<ellipse cx="60" cy="110" rx="30" ry="4.5" fill="{INK}" opacity=".09"/>'
            f'<path d="M51 96 V108 M46 108 H56 M69 96 V108 M64 108 H74" stroke="{leg}" stroke-width="4" stroke-linecap="round" fill="none"/>'
            + tail + f'<ellipse cx="60" cy="82" rx="27" ry="21" fill="{body}"/>'
            f'<path d="M80 74 C94 78 94 96 78 98 C84 90 82 82 76 78Z" fill="{wing}"/><path d="M40 74 C26 78 26 96 42 98 C36 90 38 82 44 78Z" fill="{wing}"/>' + extra
            + f'<g transform="translate(26.5 2) scale(.67)">{_face_inner(face_svg)}</g></svg>')


_stripes = '<path d="M40 70 l6 8 M52 66 l2 9 M66 66 l-2 9 M78 70 l-6 8" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/>'
_lspots = spots('#B7772C', [(42, 76, 3.5), (54, 70, 3), (70, 72, 3.5), (78, 82, 3), (46, 88, 2.5)])
_cspots = spots('#4A4560', [(40, 78, 7), (76, 74, 6), (66, 92, 4)])
_wool = ''.join(f'<circle cx="{60+28*math.cos(a/12*2*math.pi):.1f}" cy="{82+16*math.sin(a/12*2*math.pi):.1f}" r="9" fill="#F6EEE6"/>' for a in range(12))
SPEC = {
    'Lion': lambda f: quad(f, '#FFC94D', '#FFE7A8', '#FFC94D', 'tuft', '#F0B13E'),
    'Tiger': lambda f: quad(f, '#FFA45C', '#FFF1E3', '#FFA45C', 'curl', '#FFA45C', _stripes),
    'Leopard': lambda f: quad(f, '#FFC94D', '#FFF1D0', '#FFC94D', 'curl', '#FFC94D', _lspots),
    'Elephant': lambda f: quad(f, '#A9BCDB', '#C3D1E8', '#A9BCDB', 'thin', '#8FA6C9', leg_h=20, foot='#E6ECF5', body_ry=21),
    'Buffalo': lambda f: quad(f, '#7A5A48', '#9B7A66', '#6B4C3B', 'tuft', '#6B4C3B', foot='#4A3328'),
    'Wolf': lambda f: quad(f, '#9AA3B5', '#E8ECF4', '#9AA3B5', 'bushy', '#9AA3B5'),
    'Rhinoceros': lambda f: quad(f, '#B5B9C6', '#D5D8E1', '#B5B9C6', 'thin', '#9AA0B0', leg_h=17, body_ry=21),
    'Gorilla': lambda f: quad(f, '#6B6478', '#B8AFC6', '#5A5468', 'none', extra='<path d="M30 72 C18 84 20 100 30 104 M90 72 C102 84 100 100 90 104" stroke="#6B6478" stroke-width="10" fill="none" stroke-linecap="round"/>'),
    'Alligator': lambda f: ('<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><ellipse cx="62" cy="108" rx="46" ry="4" fill="#2E2A4F" opacity=".09"/>'
        '<path d="M80 84 C100 84 112 92 118 100 C104 98 92 96 80 98Z" fill="#3FB98A"/>'
        + _leg(30, 92, 10, 14, '#3FB98A') + _leg(78, 92, 10, 14, '#3FB98A') + _leg(42, 94, 10, 13, '#5ED3A5') + _leg(66, 94, 10, 13, '#5ED3A5')
        + '<ellipse cx="58" cy="90" rx="40" ry="13" fill="#5ED3A5"/><ellipse cx="58" cy="95" rx="28" ry="6" fill="#8FE3C0"/>'
        + '<path d="M36 80 l4 -6 4 6 M50 78 l4 -6 4 6 M64 78 l4 -6 4 6 M78 80 l4 -6 4 6" fill="#3FB98A"/>'
        + f'<g transform="translate(26.5 6) scale(.67)">{_face_inner(f)}</g></svg>'),
    'Sheep': lambda f: quad(f, '#F6EEE6', '#FFFFFF', '#4A4560', 'stub', '#F6EEE6', _wool),
    'Cow': lambda f: quad(f, '#FFFFFF', '#FFE3EA', '#FFFFFF', 'tuft', '#EADFCF', _cspots + '<ellipse cx="60" cy="82" rx="30" ry="19" fill="none" stroke="#EADFCF" stroke-width="2"/>', foot='#4A4560'),
    'Goat': lambda f: quad(f, '#EFE6D8', '#FFFFFF', '#E3D7C3', 'stub', '#EFE6D8', foot='#A8916E'),
    'Dog': lambda f: quad(f, '#E0A86B', '#F6E2C8', '#E0A86B', 'up', '#C98A4B', '<path d="M44 66 Q60 74 76 66" stroke="#FF7A7A" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="72" r="3.5" fill="#FFD84D"/>'),
    'Cat': lambda f: quad(f, '#FFD84D', '#FFF5CC', '#FFD84D', 'curl', '#F5C432', '<path d="M42 74 q4 4 8 0 M70 74 q4 4 8 0" stroke="#E9B92A" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    'Horse': lambda f: quad(f, '#C98A4B', '#E8C29A', '#C98A4B', 'long', '#6B4528', leg_h=22, foot='#4A3328'),
    'Chicken': lambda f: bird(f, '#FFFFFF', '#F4EEE4', extra='<ellipse cx="60" cy="82" rx="27" ry="21" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
    'Rooster': lambda f: bird(f, '#FFF5CC', '#FFA45C', tail='<path d="M82 76 C104 60 112 86 96 96 C102 84 96 78 86 80Z" fill="#3FC17E"/><path d="M84 84 C106 80 108 104 92 104 C98 96 94 90 84 90Z" fill="#3D8BFF"/>'),
    'Duck': lambda f: bird(f, '#FFD84D', '#F5C432'),
    'Goose': lambda f: bird(f, '#FFFFFF', '#EFE6D8', extra='<ellipse cx="60" cy="82" rx="27" ry="21" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
    'Sparrow': lambda f: bird(f, '#C98A4B', '#8C5C35', leg='#C9A27E', extra='<ellipse cx="60" cy="88" rx="15" ry="11" fill="#F6E2C8"/>'),
    'Parrot': lambda f: bird(f, '#3FC17E', '#3D8BFF', leg='#9AA3B5', tail='<path d="M54 98 L50 116 L60 104 L70 116 L66 98Z" fill="#FF4D4F"/>', extra='<ellipse cx="60" cy="88" rx="13" ry="10" fill="#FFD84D"/>'),
    'Crow': lambda f: bird(f, '#3E3A55', '#2A2740', leg='#6B6478'),
}
ANIMALS = {k: SPEC[k](v) if k in SPEC else v for k, v in ANIMALS.items()}

# ---------- Vehicles: flat side views, 100 x 72 ----------
W = lambda x, y, r=10: (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}"/><circle cx="{x}" cy="{y}" r="{r*0.45:.1f}" fill="#C9CEDA"/>')
WIN = '#E3F1FF'
GROUND = '<ellipse cx="50" cy="68" rx="44" ry="3.5" fill="#2E2A4F" opacity=".08"/>'


def veh(body):
    return f'<svg viewBox="0 0 100 72" xmlns="http://www.w3.org/2000/svg">{GROUND}{body}</svg>'


def car(col, dark, extra='', roof='M24 34 L32 18 H60 L72 34Z'):
    return (f'<path d="{roof}" fill="{col}"/><path d="M29 32 L35 21 H48 V32Z M52 32 V21 H59 L68 32Z" fill="{WIN}"/>'
            f'<rect x="8" y="32" width="84" height="22" rx="9" fill="{col}"/><rect x="8" y="46" width="84" height="8" rx="4" fill="{dark}"/>'
            f'<rect x="84" y="36" width="8" height="5" rx="2.5" fill="#FFF5CC"/><rect x="8" y="36" width="6" height="5" rx="2.5" fill="#FF8C8C"/>'
            f'{extra}' + W(28, 56) + W(72, 56))


VEHICLES = {
    'Car': veh(car('#FF7A7A', '#E35B5B')),
    'Police Car': veh(car('#3D8BFF', '#236CD9', extra='<rect x="40" y="10" width="20" height="8" rx="3" fill="#FF4D4F"/><rect x="50" y="10" width="10" height="8" rx="3" fill="#3D8BFF"/><rect x="30" y="38" width="40" height="7" rx="3" fill="#fff"/>')),
    'Sports Car': veh('<path d="M10 40 C20 30 34 26 46 26 C60 26 70 34 90 38 Q94 40 92 50 H8 Q6 44 10 40Z" fill="#FFD84D"/><path d="M34 34 C40 28 52 28 60 34Z" fill="#E3F1FF"/><rect x="8" y="46" width="86" height="6" rx="3" fill="#E9B92A"/><path d="M8 34 h10 v6 h-10z" fill="#2E2A4F"/>' + W(26, 54, 9) + W(76, 54, 9)),
    'Jeep': veh(f'<rect x="10" y="22" width="56" height="16" rx="4" fill="#3FC17E"/><rect x="16" y="25" width="18" height="11" rx="3" fill="{WIN}"/><rect x="38" y="25" width="22" height="11" rx="3" fill="{WIN}"/><rect x="8" y="34" width="86" height="20" rx="6" fill="#3FC17E"/><rect x="8" y="46" width="86" height="8" rx="4" fill="#2A9C61"/><rect x="2" y="34" width="10" height="16" rx="4" fill="#2E2A4F"/>' + W(30, 56, 11) + W(74, 56, 11)),
    'Bus': veh(f'<rect x="6" y="12" width="88" height="42" rx="10" fill="#FFD84D"/><rect x="6" y="44" width="88" height="10" rx="5" fill="#E9B92A"/>' + ''.join(f'<rect x="{x}" y="18" width="14" height="14" rx="3" fill="{WIN}"/>' for x in (12, 30, 48, 66)) + '<rect x="82" y="18" width="8" height="24" rx="3" fill="#E3F1FF"/>' + W(26, 56) + W(74, 56)),
    'Truck': veh(f'<rect x="6" y="14" width="58" height="36" rx="5" fill="#3D8BFF"/><path d="M66 26 H82 L94 38 V50 H66Z" fill="#FF7A7A"/><path d="M70 29 H81 L89 38 H70Z" fill="{WIN}"/><rect x="6" y="46" width="88" height="8" rx="4" fill="#2E2A4F" opacity=".8"/>' + W(22, 56) + W(46, 56) + W(80, 56)),
    'Petrol Tanker': veh(f'<rect x="6" y="18" width="60" height="28" rx="14" fill="#FFA45C"/><rect x="6" y="28" width="60" height="6" fill="#fff" opacity=".7"/><path d="M68 24 H82 L94 36 V50 H68Z" fill="#3D8BFF"/><path d="M72 27 H81 L89 36 H72Z" fill="{WIN}"/><rect x="6" y="46" width="88" height="8" rx="4" fill="#2E2A4F" opacity=".8"/>' + W(22, 56) + W(46, 56) + W(80, 56)),
    'Ambulance': veh(f'<rect x="6" y="14" width="62" height="38" rx="6" fill="#FFFFFF" stroke="#EADFCF" stroke-width="2"/><path d="M68 24 H82 L94 36 V52 H68Z" fill="#FFFFFF" stroke="#EADFCF" stroke-width="2"/><path d="M72 27 H81 L89 36 H72Z" fill="{WIN}"/><path d="M32 22 h10 v8 h8 v10 h-8 v8 h-10 v-8 h-8 v-10 h8z" fill="#FF4D4F"/><rect x="6" y="44" width="88" height="5" fill="#FF4D4F"/><rect x="58" y="8" width="10" height="6" rx="2" fill="#3D8BFF"/>' + W(26, 56) + W(76, 56)),
    'Tractor': veh(f'<rect x="40" y="16" width="26" height="24" rx="4" fill="#3FC17E"/><rect x="44" y="20" width="18" height="13" rx="3" fill="{WIN}"/><rect x="40" y="36" width="54" height="16" rx="5" fill="#3FC17E"/><rect x="80" y="26" width="5" height="12" rx="2" fill="#2E2A4F"/><circle cx="34" cy="48" r="18" fill="#2E2A4F"/><circle cx="34" cy="48" r="9" fill="#FFD84D"/><circle cx="80" cy="56" r="10" fill="#2E2A4F"/><circle cx="80" cy="56" r="4.5" fill="#FFD84D"/>'),
    'Scooter': veh('<path d="M70 18 L76 48" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/><path d="M64 16 H78" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/><path d="M18 44 C20 32 40 30 50 34 H72 L76 50 H18Z" fill="#A78BFA"/><rect x="26" y="28" width="24" height="7" rx="3.5" fill="#2E2A4F"/>' + W(24, 56, 9) + W(78, 56, 9)),
    'Motor Bike': veh('<path d="M24 54 L42 34 H60 L78 54" stroke="#2E2A4F" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M34 34 C38 24 58 22 64 30 L60 38 H40Z" fill="#FF4D4F"/><rect x="32" y="22" width="20" height="7" rx="3.5" fill="#2E2A4F"/><path d="M66 22 L74 32 M70 20 H80" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/>' + W(22, 54, 12) + W(78, 54, 12)),
    'Airplane': veh('<path d="M8 36 C8 28 16 26 26 26 H80 C92 26 96 32 96 36 C96 40 92 44 80 44 H26 C16 44 8 42 8 36Z" fill="#FFFFFF" stroke="#EADFCF" stroke-width="2"/><path d="M44 36 L30 62 H42 L62 36Z" fill="#3D8BFF"/><path d="M44 34 L34 10 H44 L60 34Z" fill="#3D8BFF"/><path d="M10 30 L4 14 H12 L22 28Z" fill="#FF7A7A"/>' + ''.join(f'<circle cx="{x}" cy="34" r="3" fill="#3D8BFF"/>' for x in (36, 46, 56, 66)) + '<path d="M84 30 C90 30 92 34 92 36 H82Z" fill="#E3F1FF"/>'),
    'Helicopter': veh('<path d="M14 8 H86" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/><rect x="47" y="8" width="6" height="10" fill="#2E2A4F"/><path d="M30 34 C30 22 40 16 54 16 C70 16 76 26 76 36 C76 46 66 50 54 50 H38 C33 50 30 44 30 34Z" fill="#FFD84D"/><path d="M58 22 C68 22 72 28 72 34 H56Z" fill="#E3F1FF"/><path d="M30 32 H8 L4 24" stroke="#FFD84D" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 56 H74 M44 50 V56 M64 50 V56" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/>'),
    'Boat': veh('<path d="M50 6 V42" stroke="#8C5C35" stroke-width="4"/><path d="M52 8 L80 38 H52Z" fill="#FFFFFF" stroke="#EADFCF" stroke-width="2"/><path d="M48 14 L26 38 H48Z" fill="#FF7A7A"/><path d="M10 44 H90 L80 60 H20Z" fill="#3D8BFF"/><path d="M10 44 H90 L88 48 H12Z" fill="#236CD9"/><path d="M4 64 Q14 58 24 64 T44 64 T64 64 T84 64 T100 64" stroke="#4DA6FF" stroke-width="3" fill="none" opacity=".6"/>'),
}


# ---------- Everyday objects for the mixed quiz (100 x 100) ----------
def obj(inner):
    return f'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="92" rx="30" ry="4" fill="{INK}" opacity=".08"/>{inner}</svg>'

FACE = lambda x, y, s=1: (f'<g transform="translate({x} {y}) scale({s})"><circle cx="-6" cy="0" r="2.6" fill="{INK}"/><circle cx="6" cy="0" r="2.6" fill="{INK}"/>'
                         f'<path d="M-4 6 Q0 9 4 6" stroke="{INK}" stroke-width="2" fill="none" stroke-linecap="round"/></g>')

OBJECTS = {
    'Banana': obj('<path d="M18 30 C20 70 60 88 86 66 C80 64 76 62 74 58 C56 72 34 62 30 30Z" fill="#FFD84D" stroke="#E9B92A" stroke-width="3" stroke-linejoin="round"/><path d="M24 30 L30 22" stroke="#8C5C35" stroke-width="5" stroke-linecap="round"/>' + FACE(54, 60)),
    'Egg': obj('<path d="M50 10 C70 10 82 44 82 62 C82 80 68 90 50 90 C32 90 18 80 18 62 C18 44 30 10 50 10Z" fill="#FFFFFF" stroke="#EADFCF" stroke-width="3"/><ellipse cx="38" cy="36" rx="6" ry="10" fill="#fff" opacity=".9"/>' + FACE(50, 62)),
    'Grapes': obj('<path d="M50 22 C52 14 58 10 64 10" stroke="#8C5C35" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 18 C66 10 80 16 78 24 C70 26 60 24 54 18Z" fill="#3FC17E"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="10" fill="#9B6BFF" stroke="#7C4EE0" stroke-width="2"/>' for x, y in ((38,32),(58,32),(28,48),(48,48),(68,48),(38,64),(58,64),(48,80))) + '<circle cx="35" cy="29" r="3" fill="#fff" opacity=".5"/>'),
    'Honey': obj('<rect x="24" y="30" width="52" height="56" rx="16" fill="#FFC94D" stroke="#E9B92A" stroke-width="3"/><rect x="28" y="22" width="44" height="12" rx="4" fill="#C98A4B"/><path d="M24 46 C34 54 40 44 48 52 C56 60 64 46 76 52 V46 H24Z" fill="#F09A3E"/><rect x="36" y="58" width="28" height="16" rx="5" fill="#fff"/><text x="50" y="70" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="9" fill="#8C5C35">HONEY</text>'),
    'Ice Cream': obj('<path d="M32 50 L50 92 L68 50Z" fill="#F0B46B" stroke="#C98A4B" stroke-width="3" stroke-linejoin="round"/><path d="M38 58 L58 78 M44 52 L62 70 M56 52 L42 72" stroke="#C98A4B" stroke-width="2"/><circle cx="50" cy="36" r="18" fill="#FF9AC6"/><circle cx="36" cy="46" r="10" fill="#FF9AC6"/><circle cx="64" cy="46" r="10" fill="#FF9AC6"/><circle cx="50" cy="16" r="6" fill="#FF4D4F"/>' + FACE(50, 38, .9)),
    'Kites': obj('<path d="M50 8 L80 40 L50 74 L20 40Z" fill="#FF7A7A" stroke="#E35B5B" stroke-width="3" stroke-linejoin="round"/><path d="M50 8 V74 M20 40 H80" stroke="#fff" stroke-width="3"/><path d="M50 74 C44 82 56 86 48 94" stroke="#4DA6FF" stroke-width="3" fill="none"/><path d="M44 84 l6 -4 0 8z M52 90 l-6 -3 0 7z" fill="#FFD84D"/>'),
    'Lamp': obj('<path d="M30 46 L40 14 H60 L70 46Z" fill="#FFD84D" stroke="#E9B92A" stroke-width="3" stroke-linejoin="round"/><rect x="47" y="46" width="6" height="34" fill="#9AA3B5"/><rect x="32" y="78" width="36" height="10" rx="5" fill="#6B6478"/><circle cx="50" cy="50" r="5" fill="#FFF5CC"/>'),
    'Log': obj('<rect x="14" y="40" width="66" height="34" rx="17" fill="#C98A4B"/><path d="M22 50 H60 M26 62 H70" stroke="#8C5C35" stroke-width="3" stroke-linecap="round"/><ellipse cx="80" cy="57" rx="12" ry="17" fill="#F0C48A" stroke="#C98A4B" stroke-width="3"/><ellipse cx="80" cy="57" rx="6" ry="9" fill="none" stroke="#C98A4B" stroke-width="2"/><path d="M36 40 C34 30 42 26 44 32" stroke="#3FC17E" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    'Mug': obj('<rect x="22" y="26" width="46" height="58" rx="12" fill="#4DA6FF" stroke="#2F86E0" stroke-width="3"/><path d="M68 40 C86 40 86 70 68 70" stroke="#2F86E0" stroke-width="7" fill="none"/><ellipse cx="45" cy="30" rx="20" ry="5" fill="#8C5C35"/><path d="M36 18 C32 12 40 10 36 4 M50 18 C46 12 54 10 50 4" stroke="#C9CEDA" stroke-width="3" fill="none" stroke-linecap="round"/>' + FACE(45, 56)),
    'Nurse': obj('<path d="M22 92 C22 70 34 62 50 62 C66 62 78 70 78 92Z" fill="#FFFFFF" stroke="#EADFCF" stroke-width="3"/><circle cx="50" cy="42" r="20" fill="#F2C9A0"/><path d="M30 34 C30 16 70 16 70 34 C62 26 38 26 30 34Z" fill="#6B4528"/><path d="M34 24 H66 L62 12 H38Z" fill="#FFFFFF" stroke="#EADFCF" stroke-width="2"/><path d="M47 14 h6 v3 h3 v6 h-3 v3 h-6 v-3 h-3 v-6 h3z" fill="#FF4D4F"/>' + FACE(50, 44) + '<path d="M46 74 h8 v4 h4 v8 h-4 v4 h-8 v-4 h-4 v-8 h4z" fill="#FF4D4F"/>'),
    'Orange': obj('<circle cx="50" cy="56" r="32" fill="#FFA45C" stroke="#EE8636" stroke-width="3"/><path d="M50 24 C52 16 58 12 64 14 C62 22 56 24 50 24Z" fill="#3FC17E"/><circle cx="38" cy="44" r="5" fill="#fff" opacity=".5"/>' + FACE(50, 60)),
    'Mango': obj('<path d="M30 30 C54 14 86 32 80 62 C74 88 40 92 26 72 C16 58 18 38 30 30Z" fill="#FFC94D" stroke="#E9B92A" stroke-width="3"/><path d="M60 72 C70 64 76 52 74 40 C82 54 78 74 60 72Z" fill="#FF8A3D" opacity=".6"/><path d="M40 26 C40 18 46 14 52 14" stroke="#8C5C35" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M48 18 C58 8 72 14 70 22 C62 24 54 22 48 18Z" fill="#3FC17E"/>' + FACE(46, 56)),
    'Pencil': obj('<g transform="rotate(-35 50 50)"><rect x="40" y="10" width="20" height="62" fill="#FFD84D" stroke="#E9B92A" stroke-width="3"/><rect x="40" y="4" width="20" height="10" rx="4" fill="#FF9AC6"/><rect x="40" y="12" width="20" height="5" fill="#C9CEDA"/><path d="M40 72 L50 94 L60 72Z" fill="#F0C48A" stroke="#C98A4B" stroke-width="2" stroke-linejoin="round"/><path d="M46 86 L50 94 L54 86Z" fill="#2E2A4F"/></g>'),
    'Flower': obj('<path d="M50 56 V92" stroke="#3FC17E" stroke-width="5"/><path d="M50 78 C40 66 28 70 30 76 C36 82 44 80 50 78Z" fill="#3FC17E"/>' + ''.join(f'<circle cx="{50+20*math.cos(a*math.pi/3):.1f}" cy="{38+20*math.sin(a*math.pi/3):.1f}" r="12" fill="#FF9AC6"/>' for a in range(6)) + '<circle cx="50" cy="38" r="12" fill="#FFD84D"/>' + FACE(50, 38, .7)),
    'Sea': obj('<rect x="8" y="14" width="84" height="74" rx="20" fill="#E3F1FF"/><circle cx="74" cy="30" r="9" fill="#FFD84D"/><path d="M8 54 Q20 46 32 54 T56 54 T80 54 T92 54 V88 H8Z" fill="#4DA6FF"/><path d="M8 68 Q20 60 32 68 T56 68 T80 68 T92 68 V88 H8Z" fill="#2F86E0"/><path d="M30 42 l6 -6 6 6" stroke="#2E2A4F" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
    'Leaf': obj('<path d="M20 80 C14 40 50 12 86 14 C88 52 60 86 20 80Z" fill="#5ED3A5" stroke="#38B383" stroke-width="3" stroke-linejoin="round"/><path d="M20 80 C40 60 60 38 80 20 M42 58 L40 40 M56 44 L58 30 M42 58 L60 60" stroke="#38B383" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    'Comb': obj('<rect x="12" y="30" width="76" height="18" rx="8" fill="#A78BFA" stroke="#8767EE" stroke-width="3"/>' + ''.join(f'<rect x="{x}" y="46" width="5" height="28" rx="2.5" fill="#A78BFA"/>' for x in range(18, 84, 8))),
    'Bag': obj('<path d="M34 34 C34 16 66 16 66 34" stroke="#C98A4B" stroke-width="6" fill="none"/><rect x="18" y="32" width="64" height="56" rx="14" fill="#FF7A7A" stroke="#E35B5B" stroke-width="3"/><rect x="30" y="54" width="40" height="22" rx="7" fill="#FFE5E5"/><rect x="44" y="48" width="12" height="10" rx="3" fill="#FFD84D"/>'),
}
OBJECTS['Jet'] = VEHICLES['Airplane'].replace('viewBox="0 0 100 72"', 'viewBox="0 -14 100 100"')
OBJECTS['Bus'] = VEHICLES['Bus'].replace('viewBox="0 0 100 72"', 'viewBox="0 -14 100 100"')
OBJECTS['Car'] = VEHICLES['Car'].replace('viewBox="0 0 100 72"', 'viewBox="0 -14 100 100"')

# ---------- v3 art (shaded objects, glossy shapes, nicer vehicles) ----------
import art2
for _k, _v in art2.OBJ.items():
    OBJECTS['Kites' if _k == 'Kite' and 'Kites' in OBJECTS else _k] = _v
VEHICLES.update(art2.VEH)
OBJECTS['Jet'] = VEHICLES['Airplane'].replace('viewBox="0 0 100 72"', 'viewBox="0 -14 100 100"')
OBJECTS['Car'] = VEHICLES['Car'].replace('viewBox="0 0 100 72"', 'viewBox="0 -14 100 100"')
SHAPES = art2.SHAPES
OBJECTS['Kite'] = OBJECTS['Kites']

# ---------- v4 art: every Letter Town word ----------
import art3
_a3, _o3 = art3.build(globals())
for _k, _v in _a3.items():
    ANIMALS.setdefault(_k, _v)
for _k, _v in _o3.items():
    OBJECTS.setdefault(_k, _v)


def _uniq_ids(table, prefix):
    import re as _re
    out = {}
    for k, v in table.items():
        slug = prefix + _re.sub(r'[^a-z0-9]', '', k.lower())
        ids = set(_re.findall(r'id="([^"]+)"', v))
        for i in ids:
            v = v.replace(f'id="{i}"', f'id="{slug}{i}"').replace(f'url(#{i})', f'url(#{slug}{i})')
        out[k] = v
    return out

# ---------- Songs: one picture per nursery song ----------
STAR = 'M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9z'


def scene(bg, inner):
    return f'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" rx="24" fill="{bg}"/>{inner}</svg>'


def inner(svg):  # strip outer svg for reuse
    return svg.split('>', 1)[1].rsplit('</svg>', 1)[0]


SONGS = {
    'Twinkle Twinkle': scene('#3B2F7A', '<circle cx="78" cy="22" r="10" fill="#FFF5CC"/><circle cx="83" cy="18" r="9" fill="#3B2F7A"/><g fill="#fff"><circle cx="16" cy="18" r="1.8"/><circle cx="34" cy="12" r="1.3"/><circle cx="18" cy="80" r="1.8"/><circle cx="84" cy="78" r="1.5"/></g>'
                         f'<path d="M0 82 C30 72 70 92 100 78 V100 H0Z" fill="#A78BFA" opacity=".5"/><g transform="translate(22 20) scale(2.4)"><path d="{STAR}" fill="#FFD84D" stroke="#E9B92A" stroke-width="1.2" stroke-linejoin="round"/><circle cx="9.6" cy="12.2" r="1" fill="{INK}"/><circle cx="14.4" cy="12.2" r="1" fill="{INK}"/><path d="M10.4 14.3 Q12 15.6 13.6 14.3" stroke="{INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g>'),
    'Baby Shark': scene('#E3F1FF', '<path d="M0 70 C25 62 75 78 100 68 V100 H0Z" fill="#4DA6FF" opacity=".35"/><path d="M14 52 C26 30 62 28 76 48 C62 66 28 70 14 52Z" fill="#7CA6D9"/><path d="M74 48 L92 34 V62Z" fill="#7CA6D9"/><path d="M44 34 L52 18 L58 36Z" fill="#7CA6D9"/>'
                    f'<path d="M20 54 C34 62 56 62 70 52 C56 60 34 60 20 54Z" fill="#fff"/><circle cx="30" cy="46" r="4" fill="{INK}"/><circle cx="31" cy="45" r="1.4" fill="#fff"/><path d="M22 56 Q28 60 34 56" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="84" cy="20" r="4" fill="#fff" opacity=".8"/><circle cx="76" cy="12" r="2.5" fill="#fff" opacity=".8"/>'),
    'Old MacDonald': scene('#DDF7EC', '<path d="M0 74 C30 66 70 80 100 70 V100 H0Z" fill="#5ED3A5" opacity=".5"/><path d="M14 44 L40 24 L66 44 V80 H14Z" fill="#FF7A7A"/><path d="M10 46 L40 20 L70 46" stroke="#E35B5B" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="54" width="20" height="26" rx="2" fill="#fff"/><path d="M30 54 L50 80 M50 54 L30 80" stroke="#FF7A7A" stroke-width="3"/>'
                      '<circle cx="80" cy="30" r="10" fill="#FFD84D"/><rect x="72" y="52" width="8" height="28" rx="3" fill="#C98A4B"/><circle cx="76" cy="48" r="14" fill="#3FC17E"/>'),
    'Five Ducks': scene('#E3F1FF', '<path d="M0 66 C25 58 75 74 100 64 V100 H0Z" fill="#4DA6FF" opacity=".4"/>' + ''.join(
        f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="10" cy="14" rx="11" ry="7" fill="#FFD84D"/><circle cx="16" cy="5" r="6" fill="#FFD84D"/><path d="M21 5 L27 7 L21 9Z" fill="#FFA45C"/><circle cx="17" cy="4" r="1.3" fill="{INK}"/></g>'
        for x, y, s in ((8, 58, 1.1), (34, 62, .95), (56, 58, .85), (74, 62, .75), (66, 40, .7))) + '<circle cx="18" cy="20" r="9" fill="#FFD84D" opacity=".9"/>'),
    'Eating Sugar': scene('#FFE5E5', f'<rect x="22" y="30" width="56" height="48" rx="10" fill="#fff"/><rect x="22" y="30" width="56" height="14" rx="7" fill="#FF9AC6"/><path d="M34 30 C34 18 66 18 66 30" stroke="#EADFCF" stroke-width="5" fill="none"/>'
                      f'<rect x="38" y="52" width="10" height="10" rx="2" fill="#F4EEE4" stroke="#EADFCF" stroke-width="1.5"/><rect x="52" y="56" width="10" height="10" rx="2" fill="#F4EEE4" stroke="#EADFCF" stroke-width="1.5"/><path d="M76 20 l2 5 5 1 -4 3 1 5 -4-3 -4 3 1-5 -4-3 5-1z" fill="#FFD84D"/>'),
    'Humpty Dumpty': scene('#FFF5CC', '<g fill="#FF9A6B">' + ''.join(f'<rect x="{x}" y="{y}" width="22" height="10" rx="2"/>' for x, y in ((4, 70), (28, 70), (52, 70), (76, 70), (16, 82), (40, 82), (64, 82))) + '</g>'
                       f'<ellipse cx="50" cy="44" rx="20" ry="26" fill="#FFFFFF" stroke="#EADFCF" stroke-width="2"/><rect x="30" y="50" width="40" height="7" fill="#3D8BFF"/><circle cx="43" cy="38" r="3" fill="{INK}"/><circle cx="57" cy="38" r="3" fill="{INK}"/><path d="M42 46 Q50 52 58 46" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
    'Rain Rain Go Away': scene('#E3F1FF', '<g fill="#9AA3B5"><circle cx="34" cy="34" r="14"/><circle cx="52" cy="28" r="16"/><circle cx="68" cy="36" r="12"/><rect x="22" y="34" width="58" height="14" rx="7"/></g>'
                           + ''.join(f'<path d="M{x} {y} q-3 6 0 8 q3 -2 0 -8z" fill="#4DA6FF"/>' for x, y in ((30, 58), (44, 66), (58, 58), (72, 66), (38, 80), (64, 80))) + '<circle cx="84" cy="16" r="8" fill="#FFD84D"/>'),
    'Ba Ba Black Sheep': scene('#DDF7EC', '<path d="M0 76 C30 68 70 84 100 74 V100 H0Z" fill="#5ED3A5" opacity=".5"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="11" fill="#3E3A55"/>' for x, y in ((34, 44), (48, 38), (62, 44), (40, 56), (58, 56), (70, 52))) +
                           f'<ellipse cx="26" cy="46" rx="10" ry="12" fill="#3E3A55"/><circle cx="23" cy="44" r="2.2" fill="#fff"/><rect x="40" y="62" width="5" height="14" rx="2" fill="#3E3A55"/><rect x="58" y="62" width="5" height="14" rx="2" fill="#3E3A55"/><circle cx="82" cy="20" r="8" fill="#FFD84D"/>'),
    'Wheels on the Bus': scene('#FFF5CC', inner(VEHICLES['Bus']).replace(GROUND, '').join(['<g transform="translate(5 18) scale(.9)">', '</g>'])),
}


def esc(s):
    return json.dumps(s)


js = ['// Generated by tools (kzart/gen.py): drawn pictures for the Speak boards and songs.',
      '// Every picture uses the app palette; nothing is downloaded.',
      "import React from 'react';",
      "import { SvgXml } from 'react-native-svg';", '']
ANIMALS, VEHICLES, OBJECTS, SHAPES, SONGS = (_uniq_ids(ANIMALS, 'a'), _uniq_ids(VEHICLES, 'v'), _uniq_ids(OBJECTS, 'o'), _uniq_ids(SHAPES, 's'), _uniq_ids(SONGS, 'm'))
for name, table in (('ANIMAL_SVG', ANIMALS), ('VEHICLE_SVG', VEHICLES), ('SONG_SVG', SONGS), ('OBJECT_SVG', OBJECTS), ('SHAPE_SVG', SHAPES)):
    js.append(f'export const {name} = {{')
    for k, v in table.items():
        js.append(f'  {esc(k)}: {esc(v)},')
    js.append('};')
js += ['',
       'const norm = s => String(s || \'\').trim().toLowerCase();',
       'const find = (table, key) => table[Object.keys(table).find(k => norm(k) === norm(key))];',
       '',
       '// Returns null when there is no drawing for this name, so callers can fall back.',
       'export const AnimalPic = ({ name, size = 96 }) => { const x = find(ANIMAL_SVG, name); return x ? <SvgXml xml={x} width={size} height={size} /> : null; };',
       'export const VehiclePic = ({ name, size = 110 }) => { const x = find(VEHICLE_SVG, name); return x ? <SvgXml xml={x} width={size} height={size * 0.72} /> : null; };',
       'export const SongPic = ({ name, size = 68 }) => { const x = find(SONG_SVG, name); return x ? <SvgXml xml={x} width={size} height={size} /> : null; };',
       'export const hasAnimalPic = n => !!find(ANIMAL_SVG, n);',
       'export const hasVehiclePic = n => !!find(VEHICLE_SVG, n);',
       'export const hasSongPic = n => !!find(SONG_SVG, n);',
       'export const ObjectPic = ({ name, size = 96 }) => { const x = find(OBJECT_SVG, name); return x ? <SvgXml xml={x} width={size} height={size} /> : null; };',
       'export const hasObjectPic = n => !!find(OBJECT_SVG, n);',
       'export const hasShapePic = n => !!find(SHAPE_SVG, n);',
       'export const ShapePic = ({ name, size = 90 }) => { const x = find(SHAPE_SVG, name); return x ? <SvgXml xml={x} width={size} height={size} /> : null; };', '']

DRAWN = '''
// Any drawn picture for a word (animal, vehicle, object), or null so callers can fall back to a photo.
const ALIAS = { flower: 'Flower', rose: 'Flower', ballon: null, hen: 'Chicken', kitten: 'Cat', bunny: 'Rabbit', 'ice cream': 'Ice Cream', yacht: 'Boat', truck: 'Truck', fox: null };
export const hasDrawnPic = n => { const k = ALIAS[norm(n)] !== undefined ? ALIAS[norm(n)] : n; return !!k && (hasAnimalPic(k) || hasVehiclePic(k) || hasObjectPic(k)); };
export const DrawnPic = ({ name, size = 120 }) => {
  const k = ALIAS[norm(name)] !== undefined ? ALIAS[norm(name)] : name;
  if (!k) return null;
  if (hasAnimalPic(k)) return <AnimalPic name={k} size={size} />;
  if (hasObjectPic(k)) return <ObjectPic name={k} size={size} />;
  if (hasVehiclePic(k)) return <VehiclePic name={k} size={size} />;
  return null;
};
'''
js.append(DRAWN)
open('/home/claude/kzart/LearnPictures.js', 'w').write('\n'.join(js))

cells = []
for title, table, w, h in (('Shapes', SHAPES, 110, 110), ('Objects', OBJECTS, 110, 110), ('Animals', ANIMALS, 140, 140), ('Vehicles', VEHICLES, 150, 108), ('Songs', SONGS, 110, 110)):
    cells.append(f'<h2>{title}</h2><div class="g">')
    for k, v in table.items():
        cells.append(f'<figure><div style="width:{w}px;height:{h}px">{v.replace("<svg ", f"<svg width=\"{w}\" height=\"{h}\" ")}</div><figcaption>{k}</figcaption></figure>')
    cells.append('</div>')
open('/home/claude/kzart/preview.html', 'w').write(
    '<html><body style="background:#FFFBF5;font-family:sans-serif;margin:16px"><style>.g{display:flex;flex-wrap:wrap;gap:10px}figure{margin:0;background:#fff;border-radius:16px;padding:8px;text-align:center;font-size:13px}</style>'
    + ''.join(cells) + '</body></html>')
print('ok', len(ANIMALS), len(VEHICLES), len(SONGS))
