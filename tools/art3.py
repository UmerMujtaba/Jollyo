"""v4 art: the pictures for the Letter Town words (A–Z), in the same style as the rest.

build(G) gets gen.py's globals (face, quad, bird, ears_*, muzzle, SNOUT, eyes, CHEEK, ...)
and returns (animals, objects). Animals are whole chibi animals; objects are shaded
100x100 pictures with a small face, like art2.
"""
import math
from art2 import rg, lg, shine, obj, LEAF, face as oface

INK = '#2E2A4F'


def build(G):
    face, quad, bird = G['face'], G['quad'], G['bird']
    ears_round, ears_point, ears_side, horns = G['ears_round'], G['ears_point'], G['ears_side'], G['horns']
    muzzle, SNOUT, eyes, CHEEK, SMILE, spots = G['muzzle'], G['SNOUT'], G['eyes'], G['CHEEK'], G['SMILE'], G['spots']

    A = {}
    # ---------- animals ----------
    A['Bear'] = quad(face('#C98A4B', behind=ears_round('#C98A4B', '#E8C29A', 13), features=eyes(50) + CHEEK,
                          front='<ellipse cx="50" cy="68" rx="16" ry="12" fill="#E8C29A"/><ellipse cx="50" cy="63" rx="6" ry="4.5" fill="#2E2A4F"/><path d="M44 71 Q50 76 56 71" stroke="#2E2A4F" stroke-width="3" fill="none" stroke-linecap="round"/>'),
                     '#C98A4B', '#E8C29A', '#B07A4F', 'stub', '#B07A4F')
    antlers = ('<path d="M30 26 C24 14 26 4 30 0 M28 14 C20 12 18 6 18 2 M70 26 C76 14 74 4 70 0 M72 14 C80 12 82 6 82 2" '
               'stroke="#8C5C35" stroke-width="5" fill="none" stroke-linecap="round"/>')
    A['Deer'] = quad(face('#C98A4B', behind=antlers + ears_side('#C98A4B', '#F2C9A0'), front=SNOUT),
                     '#C98A4B', '#F2E0C8', '#B07A4F', 'stub', '#F6EEE6',
                     spots('#F6EEE6', [(42, 74, 3), (54, 70, 3), (68, 72, 3), (76, 80, 2.5)]), leg_h=21, foot='#6B4528')
    A['Kangaroo'] = quad(face('#D9A066', behind='<path d="M26 32 L22 -2 L42 22Z M74 32 L78 -2 L58 22Z" fill="#D9A066"/><path d="M28 24 L26 6 L36 20Z M72 24 L74 6 L64 20Z" fill="#F2C9A0"/>',
                              front=SNOUT),
                         '#D9A066', '#F2D9B8', '#C48850', 'long', '#C48850',
                         '<path d="M46 88 Q60 100 74 88 Q60 94 46 88Z" fill="#C48850" opacity=".6"/>', leg_h=20)
    monkey_face = ('<path d="M30 60 C30 40 44 38 50 46 C56 38 70 40 70 60 C70 78 60 86 50 86 C40 86 30 78 30 60Z" fill="#F2C9A0"/>'
                   + eyes(56, 10) + '<ellipse cx="50" cy="70" rx="4" ry="3" fill="#2E2A4F"/><path d="M42 76 Q50 82 58 76" stroke="#2E2A4F" stroke-width="3" fill="none" stroke-linecap="round"/>' + CHEEK)
    A['Monkey'] = quad(face('#8C5C35', behind=ears_round('#8C5C35', '#F2C9A0', 14), features=monkey_face),
                       '#8C5C35', '#F2C9A0', '#7A4E2C', 'curl', '#7A4E2C')
    panda_face = ('<ellipse cx="37" cy="52" rx="11" ry="13" transform="rotate(-20 37 52)" fill="#2E2A4F"/><ellipse cx="63" cy="52" rx="11" ry="13" transform="rotate(20 63 52)" fill="#2E2A4F"/>'
                  '<circle cx="38" cy="52" r="4" fill="#fff"/><circle cx="62" cy="52" r="4" fill="#fff"/><ellipse cx="50" cy="66" rx="6" ry="4.5" fill="#2E2A4F"/>'
                  '<path d="M44 74 Q50 79 56 74" stroke="#2E2A4F" stroke-width="3" fill="none" stroke-linecap="round"/>' + CHEEK)
    A['Panda'] = quad(face('#FFFFFF', behind=ears_round('#2E2A4F', None, 14), features=panda_face,
                           front='<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
                      '#FFFFFF', '#F4EEE4', '#2E2A4F', 'stub', '#FFFFFF',
                      '<path d="M32 74 C40 66 80 66 88 74 L88 80 C80 74 40 74 32 80Z" fill="#2E2A4F"/><ellipse cx="60" cy="82" rx="30" ry="19" fill="none" stroke="#EADFCF" stroke-width="2"/>')
    A['Rabbit'] = quad(face('#F4EEE4', behind='<rect x="28" y="-14" width="16" height="46" rx="8" fill="#F4EEE4"/><rect x="56" y="-14" width="16" height="46" rx="8" fill="#F4EEE4"/>'
                                               '<rect x="33" y="-8" width="6" height="32" rx="3" fill="#FFB3C1"/><rect x="61" y="-8" width="6" height="32" rx="3" fill="#FFB3C1"/>',
                            front=SNOUT + '<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
                       '#F4EEE4', '#FFFFFF', '#EADFCF', 'stub', '#FFFFFF')
    A['Yak'] = quad(face('#5A3A22', behind=horns('#F6EEE6', '#D9CBB3') + ears_side('#5A3A22', '#8C6A52'),
                         front='<path d="M22 40 C30 28 70 28 78 40 C70 36 30 36 22 40Z" fill="#3E2716"/>' + muzzle('#8C6A52')),
                    '#5A3A22', '#7A5A48', '#3E2716', 'tuft', '#3E2716',
                    '<path d="M30 90 l4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8" fill="#3E2716"/>', foot='#2A1A0E')
    zebra_stripes = '<path d="M38 22 l4 10 M50 18 v12 M62 22 l-4 10 M20 50 h10 M80 50 h-10" stroke="#2E2A4F" stroke-width="4" stroke-linecap="round"/>'
    A['Zebra'] = quad(face('#FFFFFF', behind=ears_point('#FFFFFF', '#2E2A4F') + '<path d="M40 22 C40 8 60 8 60 22Z" fill="#2E2A4F"/>',
                           front=zebra_stripes + muzzle('#4A4560', y=72) + '<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
                      '#FFFFFF', '#FFFFFF', '#FFFFFF', 'tuft', '#2E2A4F',
                      '<path d="M40 68 l6 14 M52 64 l2 16 M66 64 l-2 16 M78 68 l-6 14" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="82" rx="30" ry="19" fill="none" stroke="#EADFCF" stroke-width="2"/>',
                      leg_h=20, foot='#2E2A4F')
    A['Unicorn'] = quad(face('#FFFFFF', behind=ears_point('#FFFFFF', '#FFC2D1')
                             + '<path d="M58 20 C78 10 92 30 86 50 C80 40 72 32 60 30Z" fill="#C4B2FF"/><path d="M62 28 C80 26 90 44 84 60 C78 50 70 42 60 38Z" fill="#FF9AC6"/>',
                             front='<path d="M44 22 L50 -4 L56 22Z" fill="#FFD84D" stroke="#E9B92A" stroke-width="2" stroke-linejoin="round"/>'
                                   + muzzle('#FFE5EC', y=74, w=20, h=13) + '<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
                        '#FFFFFF', '#FFF5FA', '#FFFFFF', 'long', '#C4B2FF',
                        '<ellipse cx="60" cy="82" rx="30" ry="19" fill="none" stroke="#EADFCF" stroke-width="2"/>', leg_h=20, foot='#FF9AC6')
    A['Eagle'] = bird(face('#FFFFFF', features=eyes(48) + CHEEK,
                           front='<path d="M40 60 Q52 54 62 62 Q60 76 50 74 Q56 66 40 60Z" fill="#FFD84D" stroke="#E9B92A" stroke-width="2" stroke-linejoin="round"/>'
                                 '<circle cx="50" cy="56" r="38" fill="none" stroke="#EADFCF" stroke-width="2"/>'),
                      '#8C5C35', '#6B4528', leg='#FFB347')
    owl_eyes = ('<circle cx="36" cy="50" r="14" fill="#fff"/><circle cx="64" cy="50" r="14" fill="#fff"/><circle cx="37" cy="52" r="7" fill="#2E2A4F"/><circle cx="63" cy="52" r="7" fill="#2E2A4F"/>'
                '<circle cx="39" cy="49" r="2.5" fill="#fff"/><circle cx="65" cy="49" r="2.5" fill="#fff"/>' + CHEEK)
    A['Owl'] = bird(face('#B07A4F', behind='<path d="M18 32 L22 6 L40 22Z M82 32 L78 6 L60 22Z" fill="#B07A4F"/>', features=owl_eyes,
                         front='<path d="M45 64 L50 74 L55 64Z" fill="#FFB347"/>'),
                    '#B07A4F', '#8C5C35', leg='#FFB347', extra='<ellipse cx="60" cy="88" rx="15" ry="11" fill="#F2D9B8"/>')
    A['Quail'] = bird(face('#C98A4B', behind='<path d="M50 18 C46 2 58 -4 60 6 C58 10 54 14 50 18Z" fill="#2E2A4F"/>', features=eyes(48) + CHEEK,
                           front=G['beak']('#6B6478', '#4A4560', 62)),
                      '#C98A4B', '#8C5C35', leg='#E0A878',
                      extra=spots('#F6E2C8', [(50, 80, 3), (62, 86, 3), (70, 78, 2.5), (54, 92, 2.5)]))

    # ---------- small creatures, sea animals (100x100 objects) ----------
    O = {}
    O['Fish'] = obj(lg('f', '#FFC48A', '#FF8A3D'),
                    '<path d="M70 52 L94 34 L90 52 L94 70Z" fill="#FF8A3D"/><ellipse cx="46" cy="52" rx="34" ry="24" fill="url(#f)"/>'
                    '<path d="M40 30 C46 20 58 22 62 30Z M40 74 C46 84 56 82 58 74Z" fill="#FF8A3D"/><path d="M56 34 C62 44 62 60 56 70" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>'
                    + shine(32, 40, 8, 4, -25) + oface(34, 52, .85))
    O['Dolphin'] = obj(lg('d', '#9CCBFF', '#3D8BFF'),
                       '<path d="M10 62 C20 34 60 26 82 42 L94 36 L90 50 C92 60 86 70 72 72 C56 74 34 72 22 70 Z" fill="url(#d)"/>'
                       '<path d="M50 34 L58 18 L66 36Z M40 70 L34 84 L50 72Z" fill="#3D8BFF"/><path d="M24 66 C40 70 60 70 74 66" stroke="#E3F1FF" stroke-width="5" fill="none" stroke-linecap="round"/>'
                       + oface(38, 54, .8))
    O['Whale'] = obj(rg('w', '#9CCBFF', '#4DA6FF', '#2F86E0'),
                     '<path d="M8 60 C8 34 30 26 52 26 C76 26 86 44 86 54 L96 40 L98 66 L84 60 C80 74 64 82 44 82 C22 82 8 74 8 60Z" fill="url(#w)"/>'
                     '<path d="M16 66 C30 76 56 78 76 66 C64 78 30 78 16 66Z" fill="#E3F1FF"/><path d="M44 22 C40 12 46 6 44 0 M50 22 C54 14 50 8 54 2" stroke="#7CC0FF" stroke-width="3" fill="none" stroke-linecap="round"/>'
                     + oface(34, 52, .9))
    O['Octopus'] = obj(rg('oc', '#E3D9FF', '#A78BFA', '#8767EE'),
                       ''.join(f'<path d="M{x} 56 C{x-6} 72 {x+6} 80 {x-2} 92" stroke="#A78BFA" stroke-width="9" fill="none" stroke-linecap="round"/>' for x in (24, 38, 52, 66, 80))
                       + '<ellipse cx="50" cy="42" rx="32" ry="30" fill="url(#oc)"/>' + shine(38, 26, 9, 5) + oface(50, 46))
    O['Snake'] = obj(lg('sn', '#8FE3C0', '#3FC17E'),
                     '<path d="M18 80 C18 66 82 70 82 56 C82 44 24 50 24 36 C24 24 60 20 70 26" stroke="url(#sn)" stroke-width="16" fill="none" stroke-linecap="round"/>'
                     '<path d="M18 80 C18 66 82 70 82 56 C82 44 24 50 24 36" stroke="#FFD84D" stroke-width="3" fill="none" stroke-dasharray="4 10" stroke-linecap="round"/>'
                     '<ellipse cx="74" cy="26" rx="14" ry="11" fill="#3FC17E"/><path d="M88 28 l8 -2 M88 28 l8 3" stroke="#FF4D4F" stroke-width="2" stroke-linecap="round"/>'
                     '<circle cx="72" cy="23" r="2.6" fill="#2E2A4F"/><circle cx="80" cy="23" r="2.6" fill="#2E2A4F"/>')
    O['Frog'] = obj(rg('fr', '#A8EFD3', '#5ED3A5', '#2FB083'),
                    '<ellipse cx="30" cy="86" rx="14" ry="6" fill="#2FB083"/><ellipse cx="70" cy="86" rx="14" ry="6" fill="#2FB083"/>'
                    '<ellipse cx="50" cy="62" rx="36" ry="28" fill="url(#fr)"/><circle cx="32" cy="34" r="13" fill="#5ED3A5"/><circle cx="68" cy="34" r="13" fill="#5ED3A5"/>'
                    '<circle cx="32" cy="34" r="7" fill="#fff"/><circle cx="68" cy="34" r="7" fill="#fff"/><circle cx="33" cy="35" r="4" fill="#2E2A4F"/><circle cx="67" cy="35" r="4" fill="#2E2A4F"/>'
                    '<path d="M34 64 Q50 76 66 64" stroke="#2E2A4F" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="60" rx="6" ry="4" fill="#FF8C8C" opacity=".6"/><ellipse cx="74" cy="60" rx="6" ry="4" fill="#FF8C8C" opacity=".6"/>')
    O['Ladybug'] = obj(rg('lb', '#FF9E9E', '#FF4D4F', '#D93639'),
                       '<path d="M28 30 L18 18 M72 30 L82 18" stroke="#2E2A4F" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="34" r="16" fill="#2E2A4F"/>'
                       '<ellipse cx="50" cy="60" rx="34" ry="30" fill="url(#lb)"/><path d="M50 32 V90" stroke="#2E2A4F" stroke-width="3"/>'
                       + spots('#2E2A4F', [(34, 52, 6), (66, 52, 6), (32, 72, 5), (68, 72, 5), (50, 80, 4)]) + shine(36, 42, 7, 4)
                       + '<circle cx="44" cy="32" r="2.4" fill="#fff"/><circle cx="56" cy="32" r="2.4" fill="#fff"/>')

    # ---------- food ----------
    O['Apple'] = obj(rg('ap', '#FF9E9E', '#FF4D4F', '#D93639'),
                     '<path d="M50 30 C36 18 14 26 16 50 C18 74 34 90 50 84 C66 90 82 74 84 50 C86 26 64 18 50 30Z" fill="url(#ap)"/>'
                     '<path d="M50 30 C50 22 54 16 58 12" stroke="#8C5C35" stroke-width="4" fill="none" stroke-linecap="round"/>' + LEAF(54, 18, -20, 1.1)
                     + shine(32, 42, 7, 11, 15) + oface(50, 58))
    O['Pear'] = obj(lg('pe', '#D8F27A', '#9CCB3A', '1', '1'),
                    '<path d="M50 20 C40 20 38 34 36 44 C26 52 20 62 22 74 C26 90 74 90 78 74 C80 62 74 52 64 44 C62 34 60 20 50 20Z" fill="url(#pe)"/>'
                    '<path d="M50 20 C50 14 52 10 56 8" stroke="#8C5C35" stroke-width="4" fill="none" stroke-linecap="round"/>' + LEAF(52, 14, -25, 1)
                    + shine(36, 58, 5, 9, 10) + oface(50, 66))
    O['Tomato'] = obj(rg('to', '#FF9E9E', '#FF4D4F', '#D93639'),
                      '<ellipse cx="50" cy="58" rx="36" ry="30" fill="url(#to)"/><path d="M50 30 L42 22 L48 32 L36 32 L48 36 L44 42 L50 36 L56 42 L52 36 L64 32 L52 32 L58 22Z" fill="#3FC17E"/>'
                      + shine(32, 48, 8, 5, -30) + oface(50, 62))
    O['Watermelon'] = obj('',
                          '<path d="M8 40 A42 42 0 0 0 92 40Z" fill="#3FC17E"/><path d="M14 40 A36 36 0 0 0 86 40Z" fill="#E6FFF4"/><path d="M18 40 A32 32 0 0 0 82 40Z" fill="#FF6B7A"/>'
                          + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="2" ry="3.5" fill="#2E2A4F"/>' for x, y in ((34, 50), (50, 56), (66, 50), (42, 64), (58, 64)))
                          + oface(50, 46, .8))
    O['Onion'] = obj(rg('on', '#F2D9FF', '#C49AE6', '#9B6BC9'),
                     '<path d="M50 14 C46 24 34 32 26 48 C18 66 30 88 50 88 C70 88 82 66 74 48 C66 32 54 24 50 14Z" fill="url(#on)"/>'
                     '<path d="M50 20 C42 40 42 70 50 86 M50 20 C58 40 58 70 50 86" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>'
                     '<path d="M46 16 C44 8 48 4 50 2 C52 4 56 8 54 16" fill="#3FC17E"/><path d="M42 88 l-4 6 M50 88 v7 M58 88 l4 6" stroke="#C9A877" stroke-width="2" stroke-linecap="round"/>' + oface(50, 62))
    O['Nut'] = obj(rg('nu', '#F2C48A', '#C98A4B', '#8C5C35'),
                   '<path d="M50 28 C70 28 80 44 76 62 C72 80 60 90 50 90 C40 90 28 80 24 62 C20 44 30 28 50 28Z" fill="url(#nu)"/>'
                   '<path d="M24 40 C30 22 70 22 76 40 C64 34 36 34 24 40Z" fill="#8C5C35"/><path d="M50 24 V14" stroke="#6B4528" stroke-width="4" stroke-linecap="round"/>' + oface(50, 62))
    O['Jelly'] = obj(rg('je', '#FFD0E6', '#FF7EB6', '#E35B96'),
                     '<ellipse cx="50" cy="86" rx="34" ry="6" fill="#EADFCF"/><path d="M22 82 L28 34 C30 26 70 26 72 34 L78 82Z" fill="url(#je)"/>'
                     '<path d="M28 34 C30 26 70 26 72 34 C66 40 34 40 28 34Z" fill="#FFB3D4"/><circle cx="50" cy="22" r="7" fill="#FF4D4F"/>'
                     '<path d="M36 44 V74" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>' + oface(52, 58))
    O['Ice'] = obj(lg('ic', '#E3F6FF', '#9CCBFF', '1', '1'),
                   '<path d="M20 40 L50 26 L80 40 L80 72 L50 88 L20 72Z" fill="url(#ic)"/><path d="M20 40 L50 54 L80 40 M50 54 V88" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>'
                   + shine(34, 46, 5, 9, 25, .8) + oface(64, 64, .7))

    # ---------- things ----------
    O['Ball'] = obj(rg('ba', '#FFEB99', '#FFD84D', '#E9B92A'),
                    '<circle cx="50" cy="54" r="36" fill="url(#ba)"/><path d="M16 46 C34 56 66 56 84 46 M50 18 C38 34 38 74 50 90" stroke="#FF4D4F" stroke-width="5" fill="none"/>'
                    '<path d="M24 74 C40 62 62 62 78 74" stroke="#3D8BFF" stroke-width="5" fill="none"/>' + shine(36, 36, 9, 5))
    O['Drum'] = obj(lg('dr', '#FF9E9E', '#E35B5B'),
                    '<path d="M18 40 V74 C18 86 82 86 82 74 V40Z" fill="url(#dr)"/><ellipse cx="50" cy="40" rx="32" ry="11" fill="#FFF5CC" stroke="#E9B92A" stroke-width="3"/>'
                    '<path d="M18 46 L34 80 L50 46 L66 80 L82 46" stroke="#FFD84D" stroke-width="3" fill="none"/>'
                    '<path d="M30 30 L14 10 M70 30 L86 10" stroke="#C98A4B" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="10" r="5" fill="#FFD84D"/><circle cx="86" cy="10" r="5" fill="#FFD84D"/>')
    O['Door'] = obj(lg('do', '#F2C48A', '#C98A4B'),
                    '<rect x="26" y="10" width="48" height="80" rx="10" fill="url(#do)"/><rect x="32" y="18" width="36" height="28" rx="5" fill="#E8C29A"/><rect x="32" y="52" width="36" height="30" rx="5" fill="#E8C29A"/>'
                    '<circle cx="64" cy="52" r="4" fill="#FFD84D" stroke="#E9B92A" stroke-width="1.5"/><rect x="18" y="88" width="64" height="5" rx="2.5" fill="#B07A4F"/>')
    O['Eye'] = obj('',
                   '<path d="M8 50 C26 22 74 22 92 50 C74 78 26 78 8 50Z" fill="#fff" stroke="#EADFCF" stroke-width="3"/><circle cx="50" cy="50" r="18" fill="#4DA6FF"/>'
                   '<circle cx="50" cy="50" r="9" fill="#2E2A4F"/><circle cx="56" cy="44" r="4" fill="#fff"/><path d="M20 30 L16 22 M34 22 L32 14 M50 20 V12 M66 22 L68 14 M80 30 L84 22" stroke="#2E2A4F" stroke-width="3" stroke-linecap="round"/>')
    O['Fan'] = obj('',
                   '<rect x="46" y="54" width="8" height="30" rx="3" fill="#9AA3B5"/><path d="M28 88 C28 80 72 80 72 88Z" fill="#6B6478"/><circle cx="50" cy="40" r="30" fill="#E3F1FF" stroke="#7CC0FF" stroke-width="3"/>'
                   + ''.join(f'<ellipse cx="50" cy="26" rx="8" ry="14" fill="#4DA6FF" transform="rotate({a} 50 40)"/>' for a in (0, 120, 240))
                   + '<circle cx="50" cy="40" r="6" fill="#2F86E0"/>')
    O['Hat'] = obj(lg('ha', '#C4B2FF', '#8767EE'),
                   '<ellipse cx="50" cy="74" rx="42" ry="12" fill="#8767EE"/><path d="M26 72 C26 40 30 26 50 26 C70 26 74 40 74 72Z" fill="url(#ha)"/>'
                   '<path d="M26 60 C40 66 60 66 74 60 V68 C60 74 40 74 26 68Z" fill="#FFD84D"/>' + shine(36, 40, 4, 10, 0, .5))
    O['House'] = obj('',
                     '<rect x="20" y="44" width="60" height="44" rx="4" fill="#FFF5CC"/><path d="M12 48 L50 14 L88 48Z" fill="#FF7A7A" stroke="#E35B5B" stroke-width="4" stroke-linejoin="round"/>'
                     '<rect x="42" y="62" width="16" height="26" rx="3" fill="#C98A4B"/><rect x="26" y="54" width="12" height="12" rx="2" fill="#7CC0FF"/><rect x="62" y="54" width="12" height="12" rx="2" fill="#7CC0FF"/>'
                     '<rect x="66" y="20" width="8" height="16" fill="#9AA3B5"/>')
    O['Igloo'] = obj(rg('ig', '#FFFFFF', '#E3F1FF', '#B6D8F5'),
                     '<path d="M10 84 C10 40 90 40 90 84Z" fill="url(#ig)" stroke="#9CCBFF" stroke-width="2"/><path d="M10 84 H90" stroke="#9CCBFF" stroke-width="3"/>'
                     '<path d="M18 66 H82 M28 52 H72 M34 52 V66 M54 52 V66 M24 66 V84 M44 66 V84 M64 66 V84" stroke="#B6D8F5" stroke-width="2"/>'
                     '<path d="M38 84 C38 66 62 66 62 84Z" fill="#4A4560"/>')
    O['Jar'] = obj(lg('ja', '#E3F6FF', '#B6D8F5'),
                   '<rect x="28" y="14" width="44" height="12" rx="4" fill="#FF7A7A"/><path d="M26 30 C26 26 74 26 74 30 V80 C74 88 66 90 50 90 C34 90 26 88 26 80Z" fill="url(#ja)" stroke="#9CCBFF" stroke-width="2.5"/>'
                   + ''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="{c}"/>' for x, y, c in ((40, 70, '#FFD84D'), (56, 74, '#FF9AC6'), (48, 56, '#5ED3A5'), (62, 58, '#A78BFA'), (36, 82, '#4DA6FF'), (60, 84, '#FFA45C')))
                   + shine(34, 44, 3.5, 10, 0, .7))
    O['Key'] = obj(lg('ke', '#FFEB99', '#E9B92A', '1', '1'),
                   '<circle cx="32" cy="38" r="20" fill="url(#ke)"/><circle cx="32" cy="38" r="8" fill="#FFFBF5"/><path d="M46 52 L84 86" stroke="#E9B92A" stroke-width="10" stroke-linecap="round"/>'
                   '<path d="M70 74 L62 82 M78 80 L72 86" stroke="#E9B92A" stroke-width="8" stroke-linecap="round"/>' + shine(24, 28, 5, 3))
    O['Moon'] = obj(rg('mo', '#FFF5CC', '#FFE680', '#F5C326'),
                    '<path d="M64 12 A40 40 0 1 0 84 74 A32 32 0 1 1 64 12Z" fill="url(#mo)"/>'
                    '<circle cx="80" cy="22" r="3" fill="#FFD84D"/><circle cx="88" cy="40" r="2" fill="#FFD84D"/>' + oface(40, 58, .9))
    O['Nest'] = obj('',
                    '<ellipse cx="38" cy="52" rx="12" ry="15" fill="#E3F1FF"/><ellipse cx="54" cy="50" rx="12" ry="15" fill="#FFF5CC"/><ellipse cx="68" cy="54" rx="11" ry="14" fill="#E3F1FF"/>'
                    '<path d="M12 56 C14 84 86 84 88 56 C70 64 30 64 12 56Z" fill="#C98A4B"/><path d="M14 60 C34 70 66 70 86 60 M18 70 C36 78 64 78 82 70" stroke="#8C5C35" stroke-width="3" fill="none"/>')
    O['Nose'] = obj(rg('no', '#FFE3CC', '#F2C9A0', '#D9A066'),
                    '<path d="M50 14 C44 30 34 52 28 66 C24 78 34 86 42 82 C46 88 54 88 58 82 C66 86 76 78 72 66 C66 52 56 30 50 14Z" fill="url(#no)"/>'
                    '<ellipse cx="40" cy="74" rx="5" ry="4" fill="#B07A4F"/><ellipse cx="60" cy="74" rx="5" ry="4" fill="#B07A4F"/>' + shine(46, 36, 3, 9, 10, .6))
    O['Queen'] = obj(rg('qu', '#FFE3CC', '#F2C9A0', '#E0A878'),
                     '<path d="M18 92 C18 74 34 66 50 66 C66 66 82 74 82 92Z" fill="#A78BFA"/><circle cx="50" cy="46" r="22" fill="url(#qu)"/>'
                     '<path d="M28 44 C28 22 72 22 72 44 C72 34 66 30 50 30 C34 30 28 34 28 44Z" fill="#8C5C35"/>'
                     '<path d="M32 26 L36 8 L44 18 L50 4 L56 18 L64 8 L68 26Z" fill="#FFD84D" stroke="#E9B92A" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="18" r="3" fill="#FF4D4F"/>'
                     + oface(50, 50, .9))
    O['Quilt'] = obj('',
                     ''.join(f'<rect x="{14 + c * 24}" y="{14 + r * 24}" width="24" height="24" fill="{["#FF9AC6", "#FFD84D", "#7CC0FF", "#8FE3C0"][(r + c) % 4]}"/>' for r in range(3) for c in range(3))
                     + '<rect x="14" y="14" width="72" height="72" rx="6" fill="none" stroke="#fff" stroke-width="3"/><path d="M38 14 V86 M62 14 V86 M14 38 H86 M14 62 H86" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>')
    O['Rocket'] = obj(lg('ro', '#FFFFFF', '#DDE6F2', '1', '0'),
                      '<path d="M50 6 C66 18 70 40 66 66 H34 C30 40 34 18 50 6Z" fill="url(#ro)" stroke="#C9D3E3" stroke-width="2"/><path d="M50 6 C58 12 62 20 64 28 H36 C38 20 42 12 50 6Z" fill="#FF4D4F"/>'
                      '<circle cx="50" cy="42" r="8" fill="#7CC0FF" stroke="#3D8BFF" stroke-width="3"/><path d="M34 54 L20 72 L34 70Z M66 54 L80 72 L66 70Z" fill="#FF4D4F"/>'
                      '<path d="M40 66 C40 80 50 92 50 92 C50 92 60 80 60 66Z" fill="#FFA45C"/><path d="M45 66 C45 76 50 84 50 84 C50 84 55 76 55 66Z" fill="#FFD84D"/>')
    O['Rainbow'] = obj('',
                       ''.join(f'<path d="M{10 + i * 7} 74 A{40 - i * 7} {40 - i * 7} 0 0 1 {90 - i * 7} 74" stroke="{c}" stroke-width="7" fill="none"/>' for i, c in enumerate(('#FF4D4F', '#FFA45C', '#FFD84D', '#5ED3A5', '#4DA6FF', '#A78BFA')))
                       + '<g fill="#fff"><circle cx="14" cy="78" r="9"/><circle cx="24" cy="80" r="8"/><circle cx="86" cy="78" r="9"/><circle cx="76" cy="80" r="8"/></g>')
    O['Sun'] = obj(rg('su', '#FFF5CC', '#FFD84D', '#F5B726'),
                   ''.join(f'<rect x="47" y="4" width="6" height="16" rx="3" fill="#FFB347" transform="rotate({a} 50 50)"/>' for a in range(0, 360, 45))
                   + '<circle cx="50" cy="50" r="28" fill="url(#su)"/>' + oface(50, 52))
    O['Tree'] = obj(rg('tr', '#A8EFD3', '#3FC17E', '#2A9C61'),
                    '<rect x="44" y="58" width="12" height="32" rx="4" fill="#C98A4B"/><circle cx="50" cy="40" r="30" fill="url(#tr)"/><circle cx="30" cy="54" r="16" fill="#3FC17E"/><circle cx="70" cy="54" r="16" fill="#3FC17E"/>'
                    + spots('#FF4D4F', [(36, 34, 4), (62, 30, 4), (54, 50, 4)]) + shine(38, 24, 8, 5))
    O['Umbrella'] = obj('',
                        '<path d="M8 50 C8 24 92 24 92 50 C86 44 78 44 72 50 C66 44 56 44 50 50 C44 44 34 44 28 50 C22 44 14 44 8 50Z" fill="#FF7A7A"/>'
                        '<path d="M28 50 C30 34 40 26 50 26 C60 26 70 34 72 50 C66 44 56 44 50 50 C44 44 34 44 28 50Z" fill="#FFD84D"/>'
                        '<path d="M50 26 V82 C50 90 38 90 38 82" stroke="#6B6478" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18 V26" stroke="#6B6478" stroke-width="4" stroke-linecap="round"/>')
    O['Vase'] = obj(lg('va', '#9CCBFF', '#3D8BFF', '1', '0'),
                    '<path d="M38 20 H62 C60 30 74 40 74 60 C74 80 62 90 50 90 C38 90 26 80 26 60 C26 40 40 30 38 20Z" fill="url(#va)"/>'
                    '<path d="M30 58 C40 52 60 64 70 58" stroke="#FFD84D" stroke-width="4" fill="none"/><path d="M44 20 C42 10 40 6 34 4 M50 20 V4 M56 20 C58 10 60 6 66 4" stroke="#3FC17E" stroke-width="3" fill="none"/>'
                    '<circle cx="34" cy="4" r="5" fill="#FF9AC6"/><circle cx="50" cy="4" r="5" fill="#FFD84D"/><circle cx="66" cy="4" r="5" fill="#FF7A7A"/>' + shine(38, 50, 3.5, 10, 0, .5))
    O['Violin'] = obj(lg('vi', '#F2C48A', '#B07A4F', '1', '1'),
                      '<g transform="rotate(-30 50 50)"><path d="M50 30 C36 30 34 40 40 46 C32 50 30 62 38 72 C42 80 58 80 62 72 C70 62 68 50 60 46 C66 40 64 30 50 30Z" fill="url(#vi)"/>'
                      '<rect x="47" y="4" width="6" height="30" rx="2" fill="#6B4528"/><path d="M48 36 V74 M52 36 V74" stroke="#2E2A4F" stroke-width="1"/><path d="M42 56 C44 54 44 60 42 58 M58 56 C56 54 56 60 58 58" stroke="#2E2A4F" stroke-width="2" fill="none"/></g>'
                      '<path d="M14 30 L82 78" stroke="#8C5C35" stroke-width="3" stroke-linecap="round"/>')
    O['Xylophone'] = obj('',
                         '<path d="M10 64 L90 50 M10 80 L90 66" stroke="#8C5C35" stroke-width="4" stroke-linecap="round"/>'
                         + ''.join(f'<rect x="{14 + i * 13}" y="{40 - i * 2}" width="10" height="{46 - i * 3}" rx="3" fill="{c}" transform="rotate(-10 {19 + i * 13} 60)"/>' for i, c in enumerate(('#FF4D4F', '#FFA45C', '#FFD84D', '#5ED3A5', '#4DA6FF', '#A78BFA')))
                         + '<path d="M70 16 L52 34" stroke="#C98A4B" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="34" r="5" fill="#FF7A7A"/>')
    O['X-Ray'] = obj('',
                     '<rect x="14" y="10" width="72" height="80" rx="10" fill="#2E2A4F"/><rect x="20" y="16" width="60" height="68" rx="6" fill="#3E5A80"/>'
                     '<g fill="#E3F1FF"><circle cx="50" cy="30" r="9"/><rect x="47" y="38" width="6" height="30" rx="3"/><path d="M36 46 C44 42 56 42 64 46 L64 50 C56 46 44 46 36 50Z"/>'
                     '<path d="M36 54 C44 50 56 50 64 54 L64 58 C56 54 44 54 36 58Z"/><rect x="40" y="68" width="5" height="14" rx="2.5"/><rect x="55" y="68" width="5" height="14" rx="2.5"/></g>')
    O['Yo-Yo'] = obj(rg('yo', '#FFB3B3', '#FF4D4F', '#D93639'),
                     '<path d="M50 6 V40" stroke="#6B6478" stroke-width="2.5"/><circle cx="50" cy="6" r="4" fill="none" stroke="#6B6478" stroke-width="2.5"/>'
                     '<circle cx="50" cy="62" r="28" fill="url(#yo)"/><circle cx="50" cy="62" r="14" fill="#FFD84D"/><circle cx="50" cy="62" r="5" fill="#E9B92A"/>' + shine(38, 48, 7, 4))
    O['Zipper'] = obj('',
                      '<rect x="30" y="6" width="40" height="88" rx="6" fill="#4DA6FF"/>'
                      + ''.join(f'<rect x="{44 if i % 2 else 50}" y="{12 + i * 7}" width="6" height="4" rx="1" fill="#C9CEDA"/>' for i in range(9))
                      + '<path d="M46 74 C46 86 54 86 54 74" stroke="#4DA6FF" stroke-width="4" fill="none"/><rect x="42" y="74" width="16" height="10" rx="3" fill="#FFD84D" stroke="#E9B92A" stroke-width="2"/>'
                      '<rect x="46" y="84" width="8" height="10" rx="2" fill="#FFD84D" stroke="#E9B92A" stroke-width="2"/>')

    # ---------- more animals ----------
    A['Giraffe'] = quad(face('#FFC94D', behind='<path d="M36 22 V4 M64 22 V4" stroke="#C98A4B" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="4" r="5" fill="#8C5C35"/><circle cx="64" cy="4" r="5" fill="#8C5C35"/>' + ears_side('#FFC94D', '#F2A65A'),
                             features=eyes(48) + CHEEK, front=muzzle('#FFE7A8', y=72, w=20, h=13) + spots('#E0952E', [(30, 40, 4), (70, 38, 4), (50, 26, 3.5)])),
                        '#FFC94D', '#FFE7A8', '#FFC94D', 'tuft', '#E0952E',
                        spots('#E0952E', [(40, 76, 4.5), (56, 70, 4), (74, 74, 4.5), (64, 88, 3.5), (46, 90, 3.5)]), leg_h=22, foot='#8C5C35')
    peng_face = ('<path d="M24 60 C24 40 36 34 50 44 C64 34 76 40 76 60 C76 80 64 90 50 90 C36 90 24 80 24 60Z" fill="#FFFFFF"/>' + eyes(56, 11) + CHEEK)
    A['Penguin'] = bird(face('#3E3A55', features=peng_face, front='<path d="M42 66 Q50 60 58 66 Q50 76 42 66Z" fill="#FFA45C"/>'),
                        '#3E3A55', '#2A2740', leg='#FFA45C', extra='<ellipse cx="60" cy="86" rx="17" ry="15" fill="#FFFFFF"/>')

    # ---------- more things ----------
    O['Arrow'] = obj('', '<path d="M14 82 L72 24" stroke="#C98A4B" stroke-width="6" stroke-linecap="round"/>'
                     '<path d="M86 10 L60 20 L80 40Z" fill="#9AA3B5" stroke="#6B6478" stroke-width="2" stroke-linejoin="round"/>'
                     '<path d="M14 82 L8 70 L20 76Z M14 82 L26 88 L20 76Z M22 74 L14 62 L28 68Z M22 74 L34 80 L28 68Z" fill="#FF4D4F"/>')
    O['Book'] = obj('', '<path d="M50 24 C40 16 22 16 10 20 V80 C22 76 40 76 50 84Z" fill="#7CC0FF"/><path d="M50 24 C60 16 78 16 90 20 V80 C78 76 60 76 50 84Z" fill="#4DA6FF"/>'
                    '<path d="M50 28 C42 22 26 22 16 24 V74 C26 72 42 72 50 78Z" fill="#FFFFFF"/><path d="M50 28 C58 22 74 22 84 24 V74 C74 72 58 72 50 78Z" fill="#F4F7FC"/>'
                    '<path d="M24 36 H42 M24 46 H42 M24 56 H38 M58 36 H76 M58 46 H76 M58 56 H72" stroke="#C9D3E3" stroke-width="3" stroke-linecap="round"/><path d="M50 28 V80" stroke="#3D8BFF" stroke-width="2"/>')
    O['Cake'] = obj(lg('ck', '#FFD0E6', '#FF9AC6'),
                    '<rect x="16" y="50" width="68" height="36" rx="8" fill="url(#ck)"/><path d="M16 56 C24 66 30 52 38 62 C46 70 54 54 62 62 C70 70 76 54 84 58 V50 C84 44 16 44 16 50Z" fill="#FFFFFF"/>'
                    '<rect x="47" y="24" width="6" height="22" rx="2" fill="#7CC0FF"/><path d="M50 10 C56 16 54 22 50 22 C46 22 44 16 50 10Z" fill="#FFB347"/>'
                    + spots('#FF4D4F', [(30, 72, 3), (50, 76, 3), (70, 72, 3)]) + oface(50, 66, .8))
    O['Carrot'] = obj(lg('ca', '#FFC48A', '#FF8A3D', '1', '1'),
                      '<path d="M30 30 C42 22 62 30 64 40 L34 90 C30 94 26 92 26 86 L24 40 C24 36 26 32 30 30Z" fill="url(#ca)" transform="rotate(-20 44 60)"/>'
                      '<path d="M40 28 C34 12 40 6 44 4 C44 14 46 20 48 26 M48 26 C52 10 62 8 66 10 C60 16 56 22 52 30 M44 28 C30 20 22 24 20 28 C28 28 36 30 42 32" fill="#3FC17E" stroke="#2A9C61" stroke-width="1.5"/>'
                      '<path d="M34 50 H42 M30 64 H38 M28 76 H34" stroke="#E07020" stroke-width="2.5" stroke-linecap="round"/>' + oface(46, 58, .8))
    O['Earth'] = obj(rg('ea', '#9CCBFF', '#4DA6FF', '#2F86E0'),
                     '<circle cx="50" cy="50" r="38" fill="url(#ea)"/><path d="M24 30 C34 22 46 28 42 38 C38 46 26 44 22 52 C18 44 18 36 24 30Z M58 20 C70 22 82 34 80 44 C72 40 64 46 62 54 C58 62 66 70 60 80 C52 76 50 66 52 58 C46 52 50 40 58 36 C54 30 54 24 58 20Z M28 66 C34 64 40 70 38 78 C32 76 28 72 28 66Z" fill="#5ED3A5"/>'
                     + shine(36, 28, 10, 5) + oface(50, 56, .9))
    O['Fork'] = obj('', '<path d="M36 10 V34 M46 10 V34 M56 10 V34 M66 10 V34" stroke="#B5BDCC" stroke-width="5" stroke-linecap="round"/>'
                    '<path d="M34 30 C34 46 68 46 68 30 V36 C68 46 58 50 54 52 H48 C44 50 34 46 34 36Z" fill="#B5BDCC"/><rect x="46" y="50" width="10" height="40" rx="5" fill="#FF7A7A"/>')
    O['Glasses'] = obj('', '<circle cx="30" cy="54" r="18" fill="#E3F6FF" stroke="#2E2A4F" stroke-width="6"/><circle cx="70" cy="54" r="18" fill="#E3F6FF" stroke="#2E2A4F" stroke-width="6"/>'
                       '<path d="M46 50 Q50 44 54 50" stroke="#2E2A4F" stroke-width="5" fill="none"/><path d="M12 50 L4 40 M88 50 L96 40" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/>'
                       + shine(24, 48, 4, 7, 30, .9) + shine(64, 48, 4, 7, 30, .9))
    O['Ink'] = obj(lg('in', '#7C9BFF', '#3D5BD9'),
                   '<rect x="36" y="14" width="28" height="16" rx="4" fill="#2E2A4F"/><path d="M28 34 C28 30 72 30 72 34 V82 C72 88 66 90 50 90 C34 90 28 88 28 82Z" fill="url(#in)"/>'
                   '<rect x="34" y="50" width="32" height="20" rx="4" fill="#FFFFFF"/><path d="M50 54 C54 60 56 62 50 66 C44 62 46 60 50 54Z" fill="#3D5BD9"/>' + shine(34, 42, 3, 6, 0, .6))
    O['Jug'] = obj(lg('ju', '#FFB3B3', '#FF7A7A'),
                   '<path d="M70 36 C88 36 88 66 70 66" stroke="#FF7A7A" stroke-width="7" fill="none"/><path d="M30 20 H70 L66 30 C74 42 74 74 70 86 H30 C26 74 26 42 34 30 L26 22Z" fill="url(#ju)"/>'
                   '<path d="M30 46 H70" stroke="#FFFFFF" stroke-width="4"/>' + shine(38, 56, 3.5, 10, 0, .5) + oface(50, 66, .9))
    O['Ring'] = obj('', '<ellipse cx="50" cy="62" rx="28" ry="26" fill="none" stroke="#FFD84D" stroke-width="9"/><ellipse cx="50" cy="62" rx="28" ry="26" fill="none" stroke="#E9B92A" stroke-width="2"/>'
                    '<path d="M38 30 L44 20 H56 L62 30 L50 44Z" fill="#9CE4FF" stroke="#4DA6FF" stroke-width="2" stroke-linejoin="round"/><path d="M44 20 L50 30 L56 20 M38 30 H62" stroke="#4DA6FF" stroke-width="1.5" fill="none"/>')
    O['Van'] = obj('', '<path d="M8 70 V38 C8 30 14 26 22 26 H70 C80 26 86 36 92 50 V70Z" fill="#FFD84D"/><path d="M70 32 H78 C82 32 86 40 88 50 H70Z" fill="#7CC0FF"/>'
                   '<rect x="18" y="34" width="20" height="16" rx="3" fill="#7CC0FF"/><rect x="44" y="34" width="20" height="16" rx="3" fill="#7CC0FF"/><path d="M8 58 H92" stroke="#F5B726" stroke-width="4"/>'
                   '<circle cx="26" cy="72" r="10" fill="#2E2A4F"/><circle cx="26" cy="72" r="4" fill="#C9CEDA"/><circle cx="74" cy="72" r="10" fill="#2E2A4F"/><circle cx="74" cy="72" r="4" fill="#C9CEDA"/>')
    O['Worm'] = obj(lg('wo', '#FFC2D1', '#FF8FAB'),
                    '<path d="M12 74 C22 50 34 50 40 66 C46 82 58 82 62 64 C66 48 78 44 84 52" stroke="url(#wo)" stroke-width="16" fill="none" stroke-linecap="round"/>'
                    '<path d="M26 58 v8 M40 64 v8 M54 72 v8" stroke="#FF7096" stroke-width="2" stroke-linecap="round"/>' + oface(84, 50, .75))
    O['Star'] = obj(rg('stx', '#FFF5CC', '#FFD84D', '#F5B726'),
                    '<path d="M50 8 L61 36 L91 38 L68 57 L76 87 L50 70 L24 87 L32 57 L9 38 L39 36Z" fill="url(#stx)" stroke="#E9B92A" stroke-width="3" stroke-linejoin="round"/>' + oface(50, 52))
    return A, O
