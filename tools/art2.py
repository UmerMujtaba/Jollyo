"""v3 art: shaded fruits/objects, glossy shapes with faces, nicer vehicles."""
import math
INK = '#2E2A4F'


def rg(id, c0, c1, c2, cx='35%', cy='30%', r='75%'):
    return (f'<radialGradient id="{id}" cx="{cx}" cy="{cy}" r="{r}"><stop offset="0" stop-color="{c0}"/>'
            f'<stop offset=".55" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></radialGradient>')


def lg(id, c0, c1, x2='0', y2='1'):
    return f'<linearGradient id="{id}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></linearGradient>'


def face(x, y, s=1.0, cheeks=True):
    c = (f'<ellipse cx="-11" cy="5" rx="4.5" ry="2.8" fill="#FF8C8C" opacity=".7"/><ellipse cx="11" cy="5" rx="4.5" ry="2.8" fill="#FF8C8C" opacity=".7"/>' if cheeks else '')
    return (f'<g transform="translate({x} {y}) scale({s})">{c}<ellipse cx="-6.5" cy="-1" rx="2.8" ry="3.4" fill="{INK}"/><ellipse cx="6.5" cy="-1" rx="2.8" ry="3.4" fill="{INK}"/>'
            f'<circle cx="-5.6" cy="-2.3" r="1" fill="#fff"/><circle cx="7.4" cy="-2.3" r="1" fill="#fff"/>'
            f'<path d="M-3.6 4.5 Q0 8 3.6 4.5" stroke="{INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>')


def shine(cx, cy, rx, ry, rot=-30, op=.55):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#fff" opacity="{op}" transform="rotate({rot} {cx} {cy})"/>'


def obj(defs, inner, shadow=True):
    sh = f'<ellipse cx="50" cy="93" rx="30" ry="4" fill="{INK}" opacity=".1"/>' if shadow else ''
    return f'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>{defs}</defs>{sh}{inner}</svg>'


LEAF = lambda x, y, rot=0, s=1: (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><path d="M0 0 C6 -10 20 -12 26 -6 C20 2 8 4 0 0Z" fill="#3FC17E"/>'
                                  '<path d="M2 -1 C10 -5 16 -6 22 -6" stroke="#2A9C61" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>')

OBJ = {
    'Banana': obj(lg('b', '#FFE680', '#F5C326', '1', '1'),
        '<path d="M22 22 C16 50 34 82 68 82 C80 82 88 76 92 68 C84 70 74 68 64 62 C46 52 36 38 32 22 Z" fill="url(#b)" stroke="#E0A91C" stroke-width="2.5" stroke-linejoin="round"/>'
        '<path d="M30 30 C34 52 48 66 70 74" stroke="#FFF3B0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>'
        '<path d="M22 22 L24 12 L32 14 L32 22Z" fill="#8C5C35"/><path d="M90 68 l4 1 -2 3z" fill="#6B4528"/>' + face(60, 64, .85)),
    'Egg': obj(rg('e', '#FFFFFF', '#FFF8EC', '#EADBC2', '40%', '35%', '70%'),
        '<path d="M50 10 C70 10 82 44 82 62 C82 80 68 90 50 90 C32 90 18 80 18 62 C18 44 30 10 50 10Z" fill="url(#e)"/>' + shine(38, 34, 6, 11, 15, .9) + face(50, 64)),
    'Grapes': obj(rg('g', '#C9A8FF', '#9B6BFF', '#6E43D6', '35%', '30%', '70%'),
        '<path d="M50 20 C50 12 56 8 62 8" stroke="#8C5C35" stroke-width="4" fill="none" stroke-linecap="round"/>' + LEAF(54, 16, -20, 1.1)
        + ''.join(f'<circle cx="{x}" cy="{y}" r="11" fill="url(#g)"/><circle cx="{x-4}" cy="{y-4}" r="2.6" fill="#fff" opacity=".7"/>' for x, y in ((38, 32), (60, 32), (28, 50), (49, 50), (70, 50), (38, 68), (60, 68), (49, 85)))
        + face(49, 52, .75, False)),
    'Honey': obj(lg('h', '#FFD45E', '#F29E1F') + lg('hl', '#B97A3F', '#8C5C35'),
        '<path d="M22 40 C22 30 30 28 36 28 H64 C70 28 78 30 78 40 V76 C78 84 72 88 64 88 H36 C28 88 22 84 22 76Z" fill="url(#h)"/>'
        '<rect x="28" y="18" width="44" height="13" rx="5" fill="url(#hl)"/><path d="M30 30 H70 V36 C64 40 62 34 56 40 C52 44 48 36 42 40 C38 42 34 36 30 38Z" fill="#B97A3F" opacity=".5"/>'
        '<rect x="34" y="52" width="32" height="20" rx="7" fill="#FFF8EC"/><path d="M44 58 l6 -4 6 4 v6 l-6 4 -6 -4z" fill="#FFD45E" stroke="#E0A91C" stroke-width="1.5"/>' + shine(30, 50, 4, 12, 0, .45)),
    'Ice Cream': obj(lg('c', '#F7C680', '#D9944A') + rg('s1', '#FFD0E6', '#FF9AC6', '#F06BA8') + rg('s2', '#D9FFF0', '#8FE3C0', '#5ED3A5'),
        '<path d="M30 52 L50 94 L70 52Z" fill="url(#c)" stroke="#C07A35" stroke-width="2.5" stroke-linejoin="round"/>'
        '<path d="M36 60 L60 80 M44 54 L66 70 M64 56 L44 84 M54 54 L38 72" stroke="#C07A35" stroke-width="1.8" opacity=".8"/>'
        '<circle cx="40" cy="46" r="15" fill="url(#s2)"/><circle cx="60" cy="46" r="15" fill="url(#s1)"/><circle cx="50" cy="32" r="17" fill="url(#s1)"/>'
        '<path d="M26 50 C34 58 66 58 74 50 C70 56 62 60 50 60 C38 60 30 56 26 50Z" fill="#fff" opacity=".6"/>'
        '<circle cx="54" cy="13" r="6" fill="#FF4D4F"/><circle cx="52" cy="11" r="2" fill="#fff" opacity=".8"/><path d="M54 8 C55 4 58 2 61 2" stroke="#3FC17E" stroke-width="2" fill="none"/>' + shine(43, 24, 5, 3, -30, .7) + face(50, 36, .8)),
    'Kite': obj('', '<path d="M50 8 L80 40 L50 74 L20 40Z" fill="#FF7A7A"/><path d="M50 8 L80 40 L50 40Z" fill="#FFD84D"/><path d="M20 40 L50 40 L50 74Z" fill="#4DA6FF"/>'
        '<path d="M50 8 L80 40 L50 74 L20 40Z" fill="none" stroke="#2E2A4F" stroke-width="2.5" stroke-linejoin="round" opacity=".25"/><path d="M50 8 V74 M20 40 H80" stroke="#fff" stroke-width="2.5"/>'
        '<path d="M50 74 C42 80 58 84 48 90 C42 94 50 96 52 98" stroke="#2E2A4F" stroke-width="2" fill="none" opacity=".6"/>'
        '<path d="M43 80 l7 3 -7 4z M54 86 l-7 2 6 4z" fill="#5ED3A5"/>' + face(50, 40, .8)),
    'Lamp': obj(lg('l', '#FFE680', '#F5B726'),
        '<path d="M28 48 L38 14 H62 L72 48Z" fill="url(#l)" stroke="#E0A91C" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 44 H70" stroke="#fff" stroke-width="3" opacity=".6"/>'
        '<rect x="46" y="48" width="8" height="32" rx="3" fill="#9AA3B5"/><path d="M30 86 C30 78 70 78 70 86Z" fill="#6B6478"/><ellipse cx="50" cy="52" rx="10" ry="4" fill="#FFF5CC" opacity=".9"/>' + face(50, 32, .8, False)),
    'Mug': obj(lg('m', '#7CC0FF', '#2F86E0', '1', '0'),
        '<path d="M68 40 C88 40 88 72 68 72" stroke="#2F86E0" stroke-width="8" fill="none" stroke-linecap="round"/>'
        '<path d="M22 30 H70 V74 C70 82 64 88 56 88 H36 C28 88 22 82 22 74Z" fill="url(#m)"/><ellipse cx="46" cy="30" rx="24" ry="6" fill="#5A3A22"/><ellipse cx="46" cy="29" rx="20" ry="4" fill="#8C5C35"/>'
        '<path d="M36 20 C32 14 40 12 36 6 M48 20 C44 14 52 12 48 6 M60 20 C56 14 64 12 60 6" stroke="#C9CEDA" stroke-width="3" fill="none" stroke-linecap="round"/>' + shine(30, 52, 3.5, 12, 0, .5) + face(46, 58)),
    'Orange': obj(rg('o', '#FFC48A', '#FF9A3C', '#E8701A'),
        '<circle cx="50" cy="56" r="33" fill="url(#o)"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="1.2" fill="#E8701A" opacity=".6"/>' for x, y in ((30, 60), (66, 44), (70, 66), (40, 78), (58, 80), (36, 42)))
        + '<path d="M50 24 L50 18" stroke="#8C5C35" stroke-width="3" stroke-linecap="round"/>' + LEAF(50, 20, -25, 1) + shine(38, 40, 8, 5, -35, .6) + face(50, 60)),
    'Mango': obj('<linearGradient id="mg" x1="0.1" y1="0.05" x2="0.85" y2="0.95"><stop offset="0" stop-color="#8FD14F"/><stop offset=".35" stop-color="#FFD84D"/><stop offset=".75" stop-color="#FF9A3C"/><stop offset="1" stop-color="#F0574A"/></linearGradient>',
        # Long, tilted kidney shape with a pointed tip: clearly a mango, not a round orange.
        '<g transform="rotate(-28 50 54)"><path d="M50 14 C70 14 80 34 80 54 C80 76 68 92 50 92 C38 92 30 84 30 74 C30 64 38 60 38 50 C38 40 30 34 32 26 C34 18 42 14 50 14Z" fill="url(#mg)"/>'
        '<path d="M44 22 C52 20 60 24 64 32" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/></g>'
        '<path d="M38 18 C38 13 42 10 47 9" stroke="#8C5C35" stroke-width="3.5" fill="none" stroke-linecap="round"/>' + LEAF(46, 12, -5, 1.0) + face(56, 60)),
    'Pencil': obj(lg('p', '#FFE680', '#F5B726', '1', '0'),
        '<g transform="rotate(-35 50 50)"><rect x="40" y="12" width="20" height="60" fill="url(#p)"/><path d="M47 12 V72 M53 12 V72" stroke="#E0A91C" stroke-width="1.5"/><rect x="40" y="2" width="20" height="10" rx="4" fill="#FF9AC6"/><rect x="40" y="10" width="20" height="6" fill="#C9CEDA"/>'
        '<path d="M40 72 L50 94 L60 72Z" fill="#F7D2A0"/><path d="M46 86 L50 94 L54 86Z" fill="#2E2A4F"/></g>' + face(46, 50, .75, False)),
    'Flower': obj(rg('f', '#FFE0F0', '#FF9AC6', '#F06BA8') + rg('fc', '#FFF2A8', '#FFD84D', '#E9B92A'),
        '<path d="M50 56 V92" stroke="#3FC17E" stroke-width="5" stroke-linecap="round"/>' + LEAF(50, 80, -160, 1) + LEAF(50, 74, -20, .9)
        + ''.join(f'<ellipse cx="{50+19*math.cos(a*math.pi/3):.1f}" cy="{38+19*math.sin(a*math.pi/3):.1f}" rx="12" ry="12" fill="url(#f)"/>' for a in range(6))
        + '<circle cx="50" cy="38" r="13" fill="url(#fc)"/>' + face(50, 38, .7, False)),
    'Leaf': obj(lg('lf', '#8FE3C0', '#2A9C61', '1', '1'),
        '<path d="M20 80 C14 40 50 12 86 14 C88 52 60 86 20 80Z" fill="url(#lf)"/><path d="M20 80 C40 60 60 38 80 20 M42 58 L40 40 M56 44 L58 30 M42 58 L60 60" stroke="#E6FFF4" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>'),
    'Comb': obj(lg('cb', '#C4B2FF', '#8767EE'),
        '<rect x="12" y="28" width="76" height="20" rx="9" fill="url(#cb)"/>' + ''.join(f'<rect x="{x}" y="44" width="5" height="30" rx="2.5" fill="#8767EE"/>' for x in range(18, 84, 8)) + '<rect x="18" y="32" width="40" height="4" rx="2" fill="#fff" opacity=".6"/>'),
    'Bag': obj(lg('bg', '#FF9E9E', '#E35B5B'),
        '<path d="M34 34 C34 14 66 14 66 34" stroke="#C98A4B" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="18" y="32" width="64" height="58" rx="16" fill="url(#bg)"/>'
        '<rect x="30" y="56" width="40" height="22" rx="8" fill="#FFE5E5"/><rect x="44" y="50" width="12" height="10" rx="3" fill="#FFD84D"/>' + shine(28, 44, 3.5, 8, 0, .5)),
}

# ---------- Shapes: glossy, chunky, with a friendly face ----------
def poly(n, r, cx=50, cy=54, rot=-90):
    return 'M' + ' L'.join(f'{cx + r * math.cos(math.radians(rot + 360 / n * i)):.1f} {cy + r * math.sin(math.radians(rot + 360 / n * i)):.1f}' for i in range(n)) + 'Z'


def star(cx=50, cy=56, ro=44, ri=21):
    return 'M' + ' L'.join(f'{cx + (ri if i % 2 else ro) * math.cos(math.radians(-90 + 36 * i)):.1f} {cy + (ri if i % 2 else ro) * math.sin(math.radians(-90 + 36 * i)):.1f}' for i in range(10)) + 'Z'


SH_COL = {  # light, base, edge
    'circle': ('#FFB3B3', '#FF7A7A', '#E35B5B'), 'square': ('#FFEB99', '#FFD84D', '#E9B92A'), 'rectangle': ('#A8D4FF', '#4DA6FF', '#2F86E0'),
    'triangle': ('#A8EFD3', '#5ED3A5', '#2FB083'), 'oval': ('#D6C9FF', '#A78BFA', '#8767EE'), 'star': ('#FFEB99', '#FFD84D', '#E9B92A'),
    'heart': ('#FFB3C8', '#FF7A9C', '#E35B80'), 'diamond': ('#A8D4FF', '#4DA6FF', '#2F86E0'), 'pentagon': ('#FFCFA3', '#FFA45C', '#EE8636'),
    'hexagon': ('#A8EFD3', '#5ED3A5', '#2FB083'),
}
SH_GEO = {  # path or element, face (x, y, scale)
    'circle': ('<circle cx="50" cy="52" r="38" {p}/>', (50, 56, 1.15)),
    'square': ('<rect x="14" y="16" width="72" height="72" rx="14" {p}/>', (50, 56, 1.15)),
    'rectangle': ('<rect x="6" y="28" width="88" height="52" rx="12" {p}/>', (50, 56, 1.1)),
    'triangle': ('<path d="M50 12 L91 86 L9 86Z" {p}/>', (50, 66, 1.0)),
    'oval': ('<ellipse cx="50" cy="54" rx="44" ry="29" {p}/>', (50, 56, 1.1)),
    'star': (f'<path d="{star()}" {{p}}/>', (50, 60, .85)),
    'heart': ('<path d="M50 88 C18 66 8 50 10 34 C12 18 32 12 50 30 C68 12 88 18 90 34 C92 50 82 66 50 88Z" {p}/>', (50, 50, 1.05)),
    'diamond': ('<path d="M50 8 L88 52 L50 96 L12 52Z" {p}/>', (50, 54, 1.0)),
    'pentagon': (f'<path d="{poly(5, 42)}" {{p}}/>', (50, 58, 1.1)),
    'hexagon': (f'<path d="{poly(6, 42, rot=0)}" {{p}}/>', (50, 56, 1.1)),
}
SHAPES = {}
for name, (geo, (fx, fy, fs)) in SH_GEO.items():
    lt, base, edge = SH_COL[name]
    p = f'fill="url(#s)" stroke="{edge}" stroke-width="4" stroke-linejoin="round"'
    body = geo.replace('{p}', p)
    gloss = geo.replace('{p}', 'fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".35" transform="translate(50 52) scale(.82) translate(-50 -52)"')
    SHAPES[name] = (f'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>{rg("s", lt, base, edge, "35%", "28%", "80%")}</defs>'
                    f'<ellipse cx="50" cy="96" rx="32" ry="3.5" fill="{INK}" opacity=".1"/>{body}{gloss}{face(fx, fy, fs * 1.3)}</svg>')

# ---------- Vehicles that looked off ----------
W = lambda x, y, r=10: (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}"/><circle cx="{x}" cy="{y}" r="{r*0.5:.1f}" fill="#E3E7EF"/><circle cx="{x}" cy="{y}" r="{r*0.18:.1f}" fill="#9AA3B5"/>')
GROUND = '<ellipse cx="50" cy="68" rx="44" ry="3.5" fill="#2E2A4F" opacity=".08"/>'
veh = lambda defs, body: f'<svg viewBox="0 0 100 72" xmlns="http://www.w3.org/2000/svg"><defs>{defs}</defs>{GROUND}{body}</svg>'
VEH = {
    'Airplane': veh(lg('a', '#FFFFFF', '#DDE6F2'),
        '<path d="M8 38 L4 18 H14 L26 32Z" fill="#FF7A7A"/>'
        '<path d="M10 38 C10 30 18 28 28 28 H78 C90 28 97 34 97 38 C97 44 90 48 78 48 H28 C18 48 10 46 10 38Z" fill="url(#a)" stroke="#C9D3E3" stroke-width="1.5"/>'
        '<path d="M84 31 C90 31 94 34 95 38 H82 Z" fill="#7CC0FF"/>'
        '<path d="M40 40 L26 66 H38 L62 42Z" fill="#3D8BFF"/><path d="M46 36 L36 18 H44 L60 34Z" fill="#236CD9" opacity=".85"/>'
        + ''.join(f'<circle cx="{x}" cy="36" r="3.2" fill="#7CC0FF"/>' for x in (34, 44, 54, 64, 74)) + '<path d="M12 44 H90" stroke="#FF7A7A" stroke-width="2.5"/>'),
    'Scooter': veh(lg('sc', '#C4B2FF', '#8767EE'),
        '<path d="M68 12 L74 46" stroke="#6B6478" stroke-width="5" stroke-linecap="round"/><path d="M62 12 H74" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/>'
        '<path d="M64 28 C82 30 86 46 84 54 H64Z" fill="url(#sc)"/><path d="M14 50 C14 38 26 34 38 36 H64 V54 H18 C15 54 14 52 14 50Z" fill="url(#sc)"/>'
        '<rect x="22" y="30" width="26" height="8" rx="4" fill="#2E2A4F"/><circle cx="82" cy="34" r="3.5" fill="#FFF5CC"/><path d="M20 40 H56" stroke="#fff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>' + W(24, 56, 9) + W(78, 56, 9)),
    'Motor Bike': veh(lg('mb', '#FF9E9E', '#E35B5B'),
        '<path d="M22 54 L38 38 M60 38 L78 54" stroke="#6B6478" stroke-width="4" stroke-linecap="round"/>'
        '<path d="M30 38 C34 26 60 24 66 34 L62 44 H38 C34 44 30 42 30 38Z" fill="url(#mb)"/><rect x="30" y="24" width="22" height="7" rx="3.5" fill="#2E2A4F"/>'
        '<path d="M66 18 L72 34 M64 18 H74" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="30" r="3.5" fill="#FFF5CC"/><path d="M36 36 H58" stroke="#fff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>'
        '<rect x="40" y="44" width="16" height="8" rx="3" fill="#9AA3B5"/>' + W(22, 54, 12) + W(78, 54, 12)),
    'Sports Car': veh(lg('sp', '#FFE680', '#F5B726'),
        '<path d="M8 44 C10 36 22 32 34 30 C42 24 56 22 64 28 C76 30 88 34 92 40 Q95 44 93 50 H8Z" fill="url(#sp)"/><path d="M38 30 C44 25 56 25 62 30Z" fill="#BFE0FF"/>'
        '<path d="M14 40 H88" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/><rect x="86" y="38" width="7" height="4" rx="2" fill="#FFF5CC"/><path d="M4 30 h12 v6 h-12z" fill="#2E2A4F"/>'
        '<rect x="8" y="46" width="86" height="6" rx="3" fill="#E0A91C"/>' + W(26, 54, 9) + W(76, 54, 9)),
}
