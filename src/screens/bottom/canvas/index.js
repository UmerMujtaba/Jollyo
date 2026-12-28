import { SketchCanvas } from '@sourcetoad/react-native-sketch-canvas';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';
import { H1, Icon, Kiddu, KZButton, Label, Title, tabBarBottom } from '../../../components/kz';
import { palette } from '../../../theme';

// Drawing (design: Drawing canvas): dotted paper, floating tool tray with
// 14 chunky crayons (scrolling row), 3 brush sizes, eraser / undo / clear; Save top-right.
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
  const canvasW = width - 48;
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
        {!hasDrawn ? (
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
        <View style={styles.row}>
          <View style={[styles.row, { gap: 8 }]}>
            {SIZES.map(s => {
              const on = !erasing && size === s;
              return (
                <Pressable key={s} onPress={() => { setErasing(false); setSize(s); }} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`Brush ${s}`}
                  style={[styles.size, on && styles.sizeOn]}>
                  <View style={{ width: s, height: s, borderRadius: s / 2, backgroundColor: palette.ink }} />
                </Pressable>
              );
            })}
          </View>
          <View style={[styles.row, { gap: 8 }]}>
            <Pressable onPress={() => setErasing(e => !e)} accessibilityRole="button" accessibilityState={{ selected: erasing }} accessibilityLabel="Eraser"
              style={[styles.tool, erasing && styles.sizeOn]}>
              <Icon name="eraser" size={24} />
            </Pressable>
            <Pressable onPress={() => canvasRef.current?.undo()} accessibilityRole="button" accessibilityLabel="Undo" style={styles.tool}>
              <Icon name="undo" size={24} />
            </Pressable>
            <Pressable onPress={() => { canvasRef.current?.clear(); savedPaths.current = []; setHasDrawn(false); }} accessibilityRole="button" accessibilityLabel="Clear drawing" style={styles.tool}>
              <Icon name="trash" size={24} />
            </Pressable>
          </View>
        </View>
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
  tray: { position: 'absolute', left: 16, right: 16, backgroundColor: '#fff', borderRadius: 32, borderWidth: 2, borderColor: '#F1E7D8', paddingVertical: 14, paddingHorizontal: 16, gap: 12, overflow: 'hidden', ...lift },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  crayonRing: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  crayonRingOn: { borderWidth: 3, borderColor: palette.ink, transform: [{ translateY: -6 }] },
  crayon: { width: 44, height: 44, borderRadius: 22, borderBottomWidth: 5 },
  crayonScroll: { marginHorizontal: -16 },
  crayonRow: { gap: 10, paddingHorizontal: 12, alignItems: 'center' },
  divider: { height: 2, backgroundColor: palette.sunken },
  size: { width: 44, height: 44, borderRadius: 14, borderWidth: 2, borderColor: palette.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  sizeOn: { borderColor: palette.sky, backgroundColor: palette.skySoft },
  tool: { width: 48, height: 48, borderRadius: 16, borderWidth: 1, borderColor: '#EFE6D8', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});

export default CanvasScreen;

