import { SketchCanvas } from '@sourcetoad/react-native-sketch-canvas';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Pattern, Polyline, Rect } from 'react-native-svg';
import { H1, Icon, Kiddu, KZButton, Label, Title, tabBarBottom } from '../../../components/kz';
import { palette } from '../../../theme';

// Drawing (design: Drawing canvas): dotted paper, floating tool tray with
// 14 chunky crayons (scrolling row), 3 brush sizes, shapes, eraser / undo / clear; Save top-right.
const COLORS = [
  { name: 'Red', c: '#FF4D4F', edge: '#D93639' },
  { name: 'Orange', c: '#FF9A3C', edge: '#E07A1F' },
  { name: 'Yellow', c: '#FFD84D', edge: '#E9B92A' },
  { name: 'Lime', c: '#A6E05A', edge: '#7DBB33' },
  { name: 'Green', c: '#3FC17E', edge: '#2A9C61' },
  { name: 'Teal', c: '#2EC4C4', edge: '#1F9C9C' },
  { name: 'Sky blue', c: '#7CC0FF', edge: '#4DA6FF' },
  { name: 'Blue', c: '#3D8BFF', edge: '#236CD9' },
  { name: 'Purple', c: '#9B6BFF', edge: '#7C4EE0' },
  { name: 'Pink', c: '#FF7EB6', edge: '#E35B96' },
  { name: 'Peach', c: '#F7C9A0', edge: '#E0A878' },
  { name: 'Brown', c: '#B07A4F', edge: '#8C5C35' },
  { name: 'Grey', c: '#9AA3B5', edge: '#77819A' },
  { name: 'Black', c: '#2E2A4F', edge: '#1B1833' },
]
const SIZES = [8, 14, 22];

// Ready-made shapes a child can stamp onto the paper. Each is a list of points around a
// centre (cx, cy) with "radius" r; they become normal strokes, so undo, eraser and save work.
const ring = (n, f) => Array.from({ length: n + 1 }, (_, i) => f((i / n) * Math.PI * 2));
// The drawing view smooths a stroke through its points, which rounds off and cuts corners when a
// side has only 2 points. So straight sides get a point every few pixels, plus a repeated corner.
const poly = corners => {
  const out = [];
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % corners.length];
    const steps = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3));
    out.push(a, a);
    for (let k = 1; k < steps; k++) out.push([a[0] + ((b[0] - a[0]) * k) / steps, a[1] + ((b[1] - a[1]) * k) / steps]);
  });
  out.push(corners[0], corners[0], corners[1]); // close, and overlap a bit so the first corner is sharp
  return out;
};
const SHAPES = [
  { key: 'circle', name: 'Circle', pts: (cx, cy, r) => ring(48, a => [cx + r * Math.cos(a), cy + r * Math.sin(a)]) },
  { key: 'square', name: 'Square', pts: (cx, cy, r) => poly([[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]]) },
  { key: 'rectangle', name: 'Rectangle', pts: (cx, cy, r) => poly([[cx - r * 1.4, cy - r * 0.8], [cx + r * 1.4, cy - r * 0.8], [cx + r * 1.4, cy + r * 0.8], [cx - r * 1.4, cy + r * 0.8]]) },
  { key: 'triangle', name: 'Triangle', pts: (cx, cy, r) => poly([[cx, cy - r * 1.05], [cx + r * 1.15, cy + r * 0.9], [cx - r * 1.15, cy + r * 0.9]]) },
  { key: 'star', name: 'Star', pts: (cx, cy, r) => poly(Array.from({ length: 10 }, (_, i) => { const k = i % 2 ? 0.45 : 1; const b = (i * Math.PI) / 5 - Math.PI / 2; return [cx + r * k * Math.cos(b), cy + r * k * Math.sin(b)]; })) },
  { key: 'heart', name: 'Heart', pts: (cx, cy, r) => ring(60, t => [cx + (r * 16 * Math.sin(t) ** 3) / 16, cy - (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16]) },
  { key: 'diamond', name: 'Diamond', pts: (cx, cy, r) => poly([[cx, cy - r * 1.15], [cx + r * 0.85, cy], [cx, cy + r * 1.15], [cx - r * 0.85, cy]]) },
];
// Small preview of a shape for its button.
const ShapeIcon = ({ shape, size, color }) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    <Polyline points={shape.pts(20, shape.key === 'heart' ? 21 : 20, shape.key === 'rectangle' ? 12 : 14).map(p => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={3.2} strokeLinejoin="round" strokeLinecap="round" />
  </Svg>
);
const ERASER = '#00000000';
const COUNT_KEY = 'kz.drawings.saved';

const CanvasScreen = () => {
  const canvasRef = useRef(null);
  // The native drawing view stops taking touches after the tab is left and reopened.
  // So on every return we give it a fresh view (new key) and put the strokes back.
  const [canvasKey, setCanvasKey] = useState(0);
  const savedPaths = useRef([]);
  const firstFocus = useRef(true);
  useFocusEffect(useCallback(() => {
    if (firstFocus.current) { firstFocus.current = false; }
    else { setCanvasKey(k => k + 1); }
    return () => {
      try { savedPaths.current = canvasRef.current?.getPaths?.() || []; } catch (e) { savedPaths.current = []; }
    };
  }, []));
  useEffect(() => {
    if (!canvasKey || !savedPaths.current.length) return;
    const t = setTimeout(() => {
      savedPaths.current.forEach(p => { try { canvasRef.current?.addPath(p); } catch (e) {} });
    }, 60);
    return () => clearTimeout(t);
  }, [canvasKey]);
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [color, setColor] = useState(COLORS.find(k => k.name === 'Blue').c);
  const [size, setSize] = useState(14);
  const [erasing, setErasing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [saved, setSaved] = useState(0);
  const [toast, setToast] = useState(null);
  const [shapeMode, setShapeMode] = useState(false); // shapes row is showing
  const [shape, setShape] = useState(SHAPES[0]);

  useEffect(() => {
    AsyncStorage.getItem(COUNT_KEY).then(v => setSaved(Number(v) || 0)).catch(() => {});
  }, []);

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSave = () => {
    if (!hasDrawn) return showToast('Draw something first!');
    try {
      canvasRef.current?.save('png', false, 'Kiddu Island', `kiddu-drawing-${Date.now()}`, false, false, false);
    } catch (e) {
      showToast("Couldn't save. Please try again.");
    }
  };
  const onSaved = ok => {
    if (!ok) return showToast("Couldn't save. Please try again.");
    const n = saved + 1;
    setSaved(n);
    AsyncStorage.setItem(COUNT_KEY, String(n)).catch(() => {});
    showToast('Saved to your photos!');
  };

  const pick = c => { setErasing(false); setColor(c); };

  // Tap on the paper while a shape is picked: stamp it there in the current colour and size.
  const stamp = e => {
    const { locationX: x, locationY: y } = e.nativeEvent;
    const r = Math.min(canvasW, canvasH) * 0.15;
    const half = shape.key === 'rectangle' ? r * 1.4 : r * 1.15;
    const cx = Math.min(Math.max(x, half + 6), canvasW - half - 6);
    const cy = Math.min(Math.max(y, r * 1.15 + 6), canvasH - r * 1.15 - 6);
    const data = shape.pts(cx, cy, r).map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`);
    try {
      canvasRef.current?.addPath({
        path: { id: Math.floor(Math.random() * 1e9) + 1, color, width: size, data },
        size: { width: canvasW, height: canvasH },
        drawer: undefined,
      });
      setHasDrawn(true);
    } catch (err) { /* the drawing view isn't ready yet */ }
  };
  const canvasW = width - 48;
  // Tool row: 3 brush sizes + eraser, undo, clear = 6 same-size buttons with equal gaps on
  // every screen width (tray inner width = screen - 16*2 margin - 16*2 padding - 2*2 border).
  const toolInner = width - 68;
  // 7 per row: sizes + shapes + eraser/undo/clear, or 6 shapes + close.
  const toolBtn = Math.max(34, Math.min(52, Math.floor((toolInner - 6 * 6) / 7)));
  const toolBox = { width: toolBtn, height: toolBtn, borderRadius: Math.round(toolBtn * 0.32) };
  const toolIcon = Math.round(toolBtn * 0.5);
  const shapeBtn = Math.max(30, Math.min(52, Math.floor((toolInner - 7 * 5) / 8)));
  const shapeBox = { width: shapeBtn, height: shapeBtn, borderRadius: Math.round(shapeBtn * 0.32) };
  // Paper fills the space between the header and the tool tray (max 390 as designed).
  const canvasH = Math.max(220, Math.min(390, height - insets.top - 12 - 80 - (tabBarBottom(insets.bottom) + 84 + 12) - 150 - 24));

  return (
    <View style={[styles.root, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <H1 accessibilityRole="header">Draw</H1>
          <Label style={{ color: palette.inkMuted }}>{`My drawing #${saved + 1}`}</Label>
        </View>
        <KZButton small variant="mint" title="Save" icon="save" onPress={handleSave} />
      </View>

      <View style={[styles.paper, { width: canvasW, height: canvasH }]}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
          <Defs>
            <Pattern id="dots" width={22} height={22} patternUnits="userSpaceOnUse">
              <Circle cx={11} cy={11} r={1.5} fill="#EFE6D8" />
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#dots)" />
        </Svg>
        {!hasDrawn && !shapeMode ? (
          <View pointerEvents="none" style={[styles.empty, { top: canvasH / 2 - 70 }]}>
            <View style={styles.emptyIcon}><Icon name="draw" size={40} /></View>
            <Title style={{ color: palette.inkMuted }}>Draw something fun!</Title>
          </View>
        ) : null}
        <SketchCanvas
          key={canvasKey}
          ref={canvasRef}
          style={StyleSheet.absoluteFill}
          strokeColor={erasing ? ERASER : color}
          strokeWidth={erasing ? 28 : size}
          onStrokeStart={() => setHasDrawn(true)}
          onSketchSaved={onSaved}
        />
        {shapeMode ? (
          <Pressable style={StyleSheet.absoluteFill} onPress={stamp} accessibilityRole="button" accessibilityLabel={`Tap to place a ${shape.name.toLowerCase()}`}>
            {!hasDrawn ? (
              <View pointerEvents="none" style={[styles.empty, { top: canvasH / 2 - 60 }]}>
                <ShapeIcon shape={shape} size={70} color={color} />
                <Title style={{ color: palette.inkMuted }}>{`Tap to place a ${shape.name.toLowerCase()}`}</Title>
              </View>
            ) : null}
          </Pressable>
        ) : null}
      </View>

      {toast ? (
        <View style={[styles.toast, { top: insets.top + 90 }]} accessibilityLiveRegion="polite">
          <Kiddu pose="cheer" size={52} accessibilityLabel="" />
          <Title style={{ fontSize: 18 }}>{toast}</Title>
        </View>
      ) : null}

      <View style={[styles.tray, { bottom: tabBarBottom(insets.bottom) + 84 + 12 }]}>
        {/* 14 crayons in a row that scrolls sideways inside the tray */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.crayonScroll} contentContainerStyle={styles.crayonRow} accessibilityRole="radiogroup">
          {COLORS.map(k => {
            const on = !erasing && color === k.c;
            return (
              <Pressable key={k.c} onPress={() => pick(k.c)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={k.name} hitSlop={4}
                style={[styles.crayonRing, on && styles.crayonRingOn]}>
                <View style={[styles.crayon, { backgroundColor: k.c, borderBottomColor: k.edge }]} />
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={styles.divider} />
        {shapeMode ? (
          <View style={styles.row}>
            {SHAPES.map(sh => {
              const on = shape.key === sh.key;
              return (
                <Pressable key={sh.key} onPress={() => setShape(sh)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={sh.name}
                  style={[styles.size, shapeBox, on && styles.sizeOn]}>
                  <ShapeIcon shape={sh} size={Math.round(shapeBtn * 0.66)} color={on ? color : palette.ink} />
                </Pressable>
              );
            })}
            <Pressable onPress={() => setShapeMode(false)} accessibilityRole="button" accessibilityLabel="Back to drawing" style={[styles.tool, shapeBox]}>
              <Icon name="close" size={Math.round(shapeBtn * 0.5)} />
            </Pressable>
          </View>
        ) : (
        <View style={styles.row}>
            {SIZES.map(s => {
              const on = !erasing && size === s;
              return (
                <Pressable key={s} onPress={() => { setErasing(false); setSize(s); }} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`Brush ${s}`}
                  style={[styles.size, toolBox, on && styles.sizeOn]}>
                  <View style={{ width: Math.min(s, toolBtn - 14), height: Math.min(s, toolBtn - 14), borderRadius: s / 2, backgroundColor: palette.ink }} />
                </Pressable>
              );
            })}
            <Pressable onPress={() => { setErasing(false); setShapeMode(true); }} accessibilityRole="button" accessibilityLabel="Shapes" style={[styles.tool, toolBox]}>
              <ShapeIcon shape={SHAPES.find(x => x.key === 'star')} size={Math.round(toolBtn * 0.62)} color={palette.ink} />
            </Pressable>
            <Pressable onPress={() => setErasing(e => !e)} accessibilityRole="button" accessibilityState={{ selected: erasing }} accessibilityLabel="Eraser"
              style={[styles.tool, toolBox, erasing && styles.sizeOn]}>
              <Icon name="eraser" size={toolIcon} />
            </Pressable>
            <Pressable onPress={() => canvasRef.current?.undo()} accessibilityRole="button" accessibilityLabel="Undo" style={[styles.tool, toolBox]}>
              <Icon name="undo" size={toolIcon} />
            </Pressable>
            <Pressable onPress={() => { canvasRef.current?.clear(); savedPaths.current = []; setHasDrawn(false); }} accessibilityRole="button" accessibilityLabel="Clear drawing" style={[styles.tool, toolBox]}>
              <Icon name="trash" size={toolIcon} />
            </Pressable>
        </View>
        )}
      </View>
    </View>
  );
};

const lift = { shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 3 };
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 14 },
  paper: { alignSelf: 'center', backgroundColor: '#fff', borderRadius: 32, borderWidth: 2, borderColor: '#F1E7D8', overflow: 'hidden', ...lift },
  empty: { position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: 12 },
  emptyIcon: { width: 84, height: 84, borderRadius: 28, backgroundColor: palette.coralSoft, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-6deg' }] },
  toast: { position: 'absolute', alignSelf: 'center', zIndex: 5, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: palette.card, borderRadius: 24, paddingVertical: 8, paddingLeft: 8, paddingRight: 18, borderWidth: 1, borderColor: '#EFE6D8', ...lift },
  tray: { position: 'absolute', left: 16, right: 16, backgroundColor: '#fff', borderRadius: 32, borderWidth: 2, borderColor: '#F1E7D8', paddingTop: 6, paddingBottom: 14, paddingHorizontal: 16, gap: 12, overflow: 'hidden', ...lift },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  crayonRing: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  crayonRingOn: { borderWidth: 3, borderColor: palette.ink, transform: [{ translateY: -5 }] },
  crayon: { width: 44, height: 44, borderRadius: 22, borderBottomWidth: 5 },
  crayonScroll: { marginHorizontal: -16 },
  crayonRow: { gap: 10, paddingHorizontal: 12, paddingTop: 8, paddingBottom: 2, alignItems: 'center' }, // paddingTop: room for the lifted crayon
  divider: { height: 2, backgroundColor: palette.sunken },
  size: { width: 44, height: 44, borderRadius: 14, borderWidth: 2, borderColor: palette.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  sizeOn: { borderColor: palette.sky, backgroundColor: palette.skySoft },
  tool: { width: 48, height: 48, borderRadius: 16, borderWidth: 2, borderColor: palette.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});

export default CanvasScreen;

