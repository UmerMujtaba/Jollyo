import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Tts from 'react-native-tts';
import Svg, { Path } from 'react-native-svg';
import { useDispatch, useSelector } from 'react-redux';
import { AnswerTile, Icon, LevelDoneModal, QuizScaffold, speak } from '../components/kz';
import { useRewardManager } from '../hooks/useRewardManager';
import { levelUp, selectGame, setStep } from '../redux/slices/gameProgressSlice';
import { fontFamily, palette } from '../theme';
import { ItemPic } from './pools';
import { nextSticker } from './stickers';

export const STEPS_PER_LEVEL = 10;
const PRAISE = ['Yes! Well done!', 'Super!', 'You got it!', 'Brilliant!', 'Great job!'];

const CountVisual = ({ item, count }) => {
  const size = count <= 4 ? 64 : count <= 8 ? 50 : count <= 12 ? 40 : count <= 16 ? 34 : 30;
  return Array.from({ length: count }).map((_, i) => (
    <View key={i} style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <ItemPic item={item} size={size} />
    </View>
  ));
};

const Arrow = ({ dir }) => (
  <Svg width={56} height={32} viewBox="0 0 56 32">
    <Path d={dir === 'after' ? 'M4 16 H46 M34 4 L48 16 L34 28' : 'M52 16 H10 M22 4 L8 16 L22 28'} stroke={palette.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const Visual = ({ v, q, color, hint }) => {
  if (!v) return null;
  if (v.type === 'count') return <CountVisual item={v.item} count={v.count} />;
  if (v.type === 'numeral') {
    const box = <View style={styles.numBox}><Text style={styles.numTxt}>{v.value}</Text></View>;
    const blank = <View style={[styles.numBox, styles.numBlank]}><Text style={[styles.numTxt, { color: palette.inkFaint }]}>?</Text></View>;
    return <View style={styles.numRow}>{v.arrow === 'after' ? [box, <Arrow key="a" dir="after" />, blank] : [blank, <Arrow key="a" dir="before" />, box]}</View>;
  }
  if (v.type === 'listen') {
    return (
      <Pressable onPress={() => speak(q.say)} accessibilityRole="button" accessibilityLabel="Hear the word again"
        style={({ pressed }) => [styles.listenBtn, { backgroundColor: color }, pressed && { transform: [{ scale: 0.94 }] }]}>
        <Icon name="speaker" size={64} color={palette.white} strokeWidth={3} />
        <Text style={styles.listenTxt}>{hint ? q.say : 'Tap to hear'}</Text>
      </Pressable>
    );
  }
  return null;
};

/** One tap-the-answer game with endless levels (Numbers, Shapes, Animals, Quiz, Odd one out, Listen). */
export const ChoiceGame = ({ config }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { level, step } = useSelector(selectGame(config.id));
  const owned = useSelector(s => s.rewardsReducer?.[config.reward]);
  const { awardRewardToUser } = useRewardManager();
  const [q, setQ] = useState(() => config.make(level, null));
  const [marks, setMarks] = useState({}); // option id -> 'correct' | 'wrong'
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(null); // { level, sticker }
  const locked = useRef(false);
  const timers = useRef([]);
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  useEffect(() => () => { clearTimers(); try { Tts.stop(); } catch (_) {} }, []);
  useEffect(() => {
    const t = setTimeout(() => speak(q.say && config.autoSpeak ? q.say : q.prompt), 40); // right away, once the new question is on screen
    return () => clearTimeout(t);
  }, [q, config.autoSpeak]);

  const newQuestion = useCallback((lvl, prev) => {
    clearTimers();
    // Question, answers and tile states change in one render.
    setQ(config.make(lvl, prev));
    setMarks({});
    setFeedback(null);
    locked.current = false;
  }, [config]);

  const advance = useCallback(() => {
    if (!locked.current || done) return;
    locked.current = false; // one advance per answer, even with button + timer
    clearTimers();
    const next = step + 1;
    if (next >= STEPS_PER_LEVEL) {
      const sticker = nextSticker(config.reward, owned);
      if (sticker) awardRewardToUser(config.reward, [sticker]);
      dispatch(levelUp(config.id));
      setFeedback(null);
      try { Tts.stop(); } catch (_) {} // the level-complete card stays silent
      setDone({ level, sticker });
      return;
    }
    dispatch(setStep({ id: config.id, step: next }));
    newQuestion(level, q);
  }, [step, level, q, done, owned, config, dispatch, newQuestion, awardRewardToUser]);

  const onPick = opt => {
    if (locked.current || marks[opt.id] === 'wrong') return;
    if (opt.id === q.answerId) {
      locked.current = true;
      const title = PRAISE[Math.floor(Math.random() * PRAISE.length)];
      setMarks(m => ({ ...m, [opt.id]: 'correct' }));
      setFeedback({ kind: 'correct', title, message: q.success, actionLabel: 'Next' });
      // The result sheet is silent: stop any reading of the question and say nothing.
      try { Tts.stop(); } catch (_) {}
      later(() => advanceRef.current(), 2200);
    } else {
      setMarks(m => ({ ...m, [opt.id]: 'wrong' }));
      setFeedback({ kind: 'oops', title: 'Almost!', message: 'Have another look and try again.', actionLabel: 'Try again' });
      try { Tts.stop(); } catch (_) {}
      later(() => setFeedback(f => (f && f.kind === 'oops' ? null : f)), 1500);
    }
  };

  // `advance` changes every render; the timer must call the latest one.
  const advanceRef = useRef(advance);
  advanceRef.current = advance;
  const runAdvance = () => advanceRef.current();

  const numeric = q.options.some(o => o.number != null);
  const tileH = q.options.length > 4 ? Math.round(config.tileHeight * 0.8) : config.tileHeight;

  return (
    <>
      <QuizScaffold
        index={Math.min(step + 1, STEPS_PER_LEVEL)}
        total={STEPS_PER_LEVEL}
        color={config.color}
        soft={config.soft}
        subject={`${config.subject} · Level ${level}`}
        question={q.prompt}
        speakText={q.say && config.autoSpeak ? q.say : q.prompt}
        onClose={() => navigation.goBack()}
        visual={q.visual ? <Visual v={q.visual} q={q} color={config.color} hint={Object.values(marks).includes('wrong')} /> : null}
        answers={q.options.map(opt => (
          <AnswerTile
            key={opt.id}
            height={numeric ? 96 : tileH}
            state={marks[opt.id] || 'idle'}
            disabled={marks[opt.id] === 'wrong'}
            accessibilityLabel={opt.name}
            onPress={() => onPick(opt)}>
            {numeric ? <Text style={styles.tileNum}>{opt.number}</Text> : <ItemPic item={opt} size={tileH - 34} />}
          </AnswerTile>
        ))}
        feedback={feedback}
        onFeedbackAction={() => (feedback?.kind === 'correct' ? runAdvance() : setFeedback(null))}
      />
      <LevelDoneModal
        visible={!!done}
        level={done?.level || level}
        sticker={done?.sticker}
        onNext={() => { const lv = (done?.level || level) + 1; setDone(null); newQuestion(lv, q); }}
        onHome={() => { setDone(null); navigation.goBack(); }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  tileNum: { fontFamily: fontFamily?.display || 'Baloo2-ExtraBold', fontSize: 46, lineHeight: 56, color: palette.ink },
  numRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  numBox: { width: 92, height: 92, borderRadius: 26, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  numBlank: { borderWidth: 4, borderStyle: 'dashed', borderColor: palette.line, backgroundColor: 'transparent' },
  numTxt: { fontFamily: 'Baloo2-ExtraBold', fontSize: 54, lineHeight: 66, color: palette.ink },
  listenBtn: { width: 150, height: 150, borderRadius: 75, alignItems: 'center', justifyContent: 'center', gap: 2 },
  listenTxt: { fontFamily: 'Nunito-ExtraBold', fontSize: 15, color: palette.white, textAlign: 'center', paddingHorizontal: 8 },
});
export default ChoiceGame;
