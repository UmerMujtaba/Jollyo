import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import HapticFeedback from 'react-native-haptic-feedback';
import Svg, { Circle, Line } from 'react-native-svg';
import Tts from 'react-native-tts';
import { useDispatch, useSelector } from 'react-redux';
import { FeedbackSheet, H2, Label, LevelDoneModal, TopBar, speak } from '../components/kz';
import { useRewardManager } from '../hooks/useRewardManager';
import { levelUp, selectGame, setStep } from '../redux/slices/gameProgressSlice';
import { palette, space } from '../theme';
import { ANIMALS, FOOD, THINGS, VEHICLES, ItemPic, sample, shuffle } from './pools';
import { nextSticker } from './stickers';

export const MATCH_BOARDS = 4; // boards per level
const GAME = { id: 'match', reward: 'puzzlesReward', color: palette.mint, soft: palette.mintSoft };
const pairsFor = level => (level === 1 ? 3 : level <= 3 ? 4 : 5);
const poolFor = level => (level === 1 ? ANIMALS : level === 2 ? [...ANIMALS, ...VEHICLES] : [...ANIMALS, ...VEHICLES, ...FOOD, ...THINGS]);
const makeBoard = level => {
  const items = sample(poolFor(level), pairsFor(level));
  const words = shuffle(items);
  // Never line the pictures up in the same order as the words.
  let pics = shuffle(items);
  for (let i = 0; i < 8 && pics.every((p, k) => p.id === words[k].id); i += 1) pics = shuffle(items);
  if (pics.every((p, k) => p.id === words[k].id)) pics = [...pics.slice(1), pics[0]];
  return { words, pics };
};
const LINE_OK = palette.mint;
const LINE_DRAW = palette.skyStrong;
const LINE_BAD = palette.oops || palette.coral;

/**
 * Match It: draw a line from each word to its picture. Both columns are shuffled.
 * Tap a word then a picture works too (and for screen readers).
 */
export const MatchGame = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { level, step } = useSelector(selectGame(GAME.id));
  const owned = useSelector(s => s.rewardsReducer?.[GAME.reward]);
  const { awardRewardToUser } = useRewardManager();
  const [board, setBoard] = useState(() => makeBoard(level));
  const [matched, setMatched] = useState({}); // item id -> true
  const [drag, setDrag] = useState(null); // { from: 'word'|'pic', id, x, y }
  const [bad, setBad] = useState(null); // { from, id, x, y } flashes for a moment
  const [selected, setSelected] = useState(null); // tap mode: { side, id }
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const origin = useRef({ x: 0, y: 0 });
  const boardRef = useRef(null);
  const timers = useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => { timers.current.forEach(clearTimeout); try { Tts.stop(); } catch (_) {} }, []);
  useEffect(() => { const t = setTimeout(() => speak('Match each word to its picture'), 40); return () => clearTimeout(t); }, [board]);

  const n = board.words.length;
  const geo = useMemo(() => {
    const rowH = box.h / Math.max(n, 1);
    const cardW = box.w * 0.36;
    const cardH = Math.min(rowH - 12, 112);
    const row = i => ({ top: i * rowH + (rowH - cardH) / 2, cy: i * rowH + rowH / 2 });
    return {
      rowH, cardW, cardH, row,
      wordDot: i => ({ x: cardW + 2, y: row(i).cy }),
      picDot: i => ({ x: box.w - cardW - 2, y: row(i).cy }),
    };
  }, [box, n]);

  const hit = (x, y) => {
    const i = Math.floor(y / geo.rowH);
    if (i < 0 || i >= n) return null;
    if (x < box.w * 0.5) return { side: 'word', id: board.words[i].id };
    return { side: 'pic', id: board.pics[i].id };
  };

  const finishBoard = useCallback(() => {
    const next = step + 1;
    if (next >= MATCH_BOARDS) {
      const sticker = nextSticker(GAME.reward, owned);
      if (sticker) awardRewardToUser(GAME.reward, [sticker]);
      dispatch(levelUp(GAME.id));
      setFeedback(null);
      try { Tts.stop(); } catch (_) {} // the level-complete card stays silent
      setDone({ level, sticker });
      return;
    }
    dispatch(setStep({ id: GAME.id, step: next }));
    setBoard(makeBoard(level));
    setMatched({});
    setFeedback(null);
  }, [step, owned, level, dispatch, awardRewardToUser]);
  const finishRef = useRef(finishBoard);
  finishRef.current = finishBoard;
  const advancing = useRef(false);
  const goNext = () => {
    if (advancing.current) return;
    advancing.current = true;
    timers.current.forEach(clearTimeout); timers.current = [];
    finishRef.current();
    later(() => { advancing.current = false; }, 300);
  };

  const tryPair = (a, b) => {
    if (!a || !b || a.side === b.side) return false;
    const word = a.side === 'word' ? a.id : b.id;
    const pic = a.side === 'pic' ? a.id : b.id;
    if (matched[word]) return false;
    if (word === pic) {
      const item = board.words.find(w => w.id === word);
      const nextMatched = { ...matched, [word]: true };
      setMatched(nextMatched);
      HapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: false });
      if (Object.keys(nextMatched).length === n) {
        try { Tts.stop(); } catch (_) {} // the "All matched!" sheet is silent
        setFeedback({ kind: 'correct', title: 'All matched!', message: 'Every word found its picture.', actionLabel: 'Next' });
        later(() => goNext(), 2200);
      } else {
        speak(item.name);
      }
      return true;
    }
    HapticFeedback.trigger('notificationWarning', { enableVibrateFallback: false });
    speak('Try again');
    return false;
  };

  // Gesture state lives in refs so the responder (created once) always sees fresh values.
  const live = useRef({});
  live.current = { hit, geo, matched, tryPair, board, box, selected };
  const start = useRef(null);
  const pan = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: e => {
      const x = e.nativeEvent.pageX - origin.current.x;
      const y = e.nativeEvent.pageY - origin.current.y;
      const h = live.current.hit(x, y);
      start.current = h && !live.current.matched[h.id] ? { ...h, x0: x, y0: y } : null;
    },
    onPanResponderMove: (e, g) => {
      const s = start.current;
      if (!s) return;
      setDrag({ from: s.side, id: s.id, x: s.x0 + g.dx, y: s.y0 + g.dy });
    },
    onPanResponderRelease: (e, g) => {
      const s = start.current;
      start.current = null;
      setDrag(null);
      if (!s) return;
      const L = live.current;
      const moved = Math.abs(g.dx) + Math.abs(g.dy) > 10;
      if (!moved) {
        // Tap mode: tap one side, then the other.
        const sel = L.selected;
        if (s.side === 'word') { const it = L.board.words.find(w => w.id === s.id); if (it) speak(it.name); }
        if (sel && sel.side !== s.side) {
          const ok = L.tryPair(sel, s);
          setSelected(null);
          if (!ok) setBad({ ...sel, to: s, x: 0, y: 0 });
        } else setSelected({ side: s.side, id: s.id });
        return;
      }
      const end = L.hit(s.x0 + g.dx, s.y0 + g.dy);
      if (!L.tryPair(s, end)) {
        setBad({ side: s.side, id: s.id, x: s.x0 + g.dx, y: s.y0 + g.dy });
      }
      setSelected(null);
    },
    onPanResponderTerminate: () => { start.current = null; setDrag(null); },
  }), []);
  useEffect(() => { if (bad) { const t = setTimeout(() => setBad(null), 600); return () => clearTimeout(t); } return undefined; }, [bad]);

  const dotOf = (side, id) => {
    const i = side === 'word' ? board.words.findIndex(w => w.id === id) : board.pics.findIndex(p => p.id === id);
    return side === 'word' ? geo.wordDot(i) : geo.picDot(i);
  };
  const badEnd = bad ? (bad.to ? dotOf(bad.to.side, bad.to.id) : { x: bad.x, y: bad.y }) : null;
  const onLayout = e => {
    const { width, height } = e.nativeEvent.layout;
    setBox({ w: width, h: height });
    requestAnimationFrame(() => boardRef.current?.measureInWindow((x, y) => { origin.current = { x, y }; }));
  };

  const picSize = Math.max(44, Math.min(geo.cardH - 18, 92));
  return (
    <View style={styles.root}>
      <TopBar onBack={() => navigation.goBack()} mode="close" progress={(step + 1) / MATCH_BOARDS} caption={`${step + 1}/${MATCH_BOARDS}`} color={GAME.color} />
      <View style={styles.head}>
        <Label style={{ color: palette.inkMuted }}>{`Match it · Level ${level}`}</Label>
        <H2 accessibilityRole="header">Draw a line from each word to its picture</H2>
      </View>
      <View ref={boardRef} style={styles.board} onLayout={onLayout} {...pan.panHandlers}>
        {box.w > 0 ? (
          <>
            {board.words.map((w, i) => {
              const ok = matched[w.id];
              const sel = selected?.side === 'word' && selected.id === w.id;
              return (
                <View key={w.id} accessible accessibilityRole="button" accessibilityLabel={`Word ${w.name}${ok ? ', matched' : ''}`}
                  style={[styles.card, { left: 0, top: geo.row(i).top, width: geo.cardW, height: geo.cardH }, ok && styles.cardOk, sel && styles.cardSel]}>
                  <Text style={styles.word} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.75} maxFontSizeMultiplier={1.2}>{w.name}</Text>
                </View>
              );
            })}
            {board.pics.map((p, i) => {
              const ok = matched[p.id];
              const sel = selected?.side === 'pic' && selected.id === p.id;
              return (
                <View key={p.id} accessible accessibilityRole="button" accessibilityLabel={`Picture${ok ? `, ${p.name}, matched` : ''}`}
                  style={[styles.card, { right: 0, top: geo.row(i).top, width: geo.cardW, height: geo.cardH }, ok && styles.cardOk, sel && styles.cardSel]}>
                  <ItemPic item={p} size={picSize} />
                </View>
              );
            })}
            <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
              {board.words.map(w => {
                if (!matched[w.id]) return null;
                const a = dotOf('word', w.id); const b = dotOf('pic', w.id);
                return <Line key={`l-${w.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={LINE_OK} strokeWidth={8} strokeLinecap="round" />;
              })}
              {drag ? (() => { const a = dotOf(drag.from, drag.id); return <Line x1={a.x} y1={a.y} x2={drag.x} y2={drag.y} stroke={LINE_DRAW} strokeWidth={7} strokeLinecap="round" strokeDasharray="2 12" />; })() : null}
              {bad && badEnd ? (() => { const a = dotOf(bad.side, bad.id); return <Line x1={a.x} y1={a.y} x2={badEnd.x} y2={badEnd.y} stroke={LINE_BAD} strokeWidth={7} strokeLinecap="round" />; })() : null}
              {board.words.map((w, i) => { const d = geo.wordDot(i); return <Circle key={`dw-${w.id}`} cx={d.x} cy={d.y} r={9} fill={matched[w.id] ? LINE_OK : palette.white} stroke={matched[w.id] ? LINE_OK : palette.skyStrong} strokeWidth={4} />; })}
              {board.pics.map((p, i) => { const d = geo.picDot(i); return <Circle key={`dp-${p.id}`} cx={d.x} cy={d.y} r={9} fill={matched[p.id] ? LINE_OK : palette.white} stroke={matched[p.id] ? LINE_OK : palette.skyStrong} strokeWidth={4} />; })}
            </Svg>
          </>
        ) : null}
      </View>
      <FeedbackSheet visible={!!feedback} kind={feedback?.kind} title={feedback?.title} message={feedback?.message} actionLabel={feedback?.actionLabel} onAction={goNext} />
      <LevelDoneModal
        visible={!!done}
        level={done?.level || level}
        sticker={done?.sticker}
        onNext={() => { const lv = (done?.level || level) + 1; setDone(null); setBoard(makeBoard(lv)); setMatched({}); }}
        onHome={() => { setDone(null); navigation.goBack(); }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  head: { paddingHorizontal: space.xl, paddingBottom: space.md },
  board: { flex: 1, marginHorizontal: space.xl, marginBottom: 40 },
  card: { position: 'absolute', backgroundColor: palette.card, borderRadius: 24, borderWidth: 3, borderColor: palette.line, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, elevation: 2, shadowColor: palette.ink, shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  cardOk: { borderColor: palette.mint, backgroundColor: palette.mintSoft },
  cardSel: { borderColor: palette.skyStrong, backgroundColor: palette.skySoft },
  word: { fontFamily: 'Baloo2-ExtraBold', fontSize: 18, lineHeight: 23, color: palette.ink, textAlign: 'center' },
});
export default MatchGame;
