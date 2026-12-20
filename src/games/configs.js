import { palette } from '../theme';
import {
  ANIMALS, BIRDS_ONLY, FARM, FLIERS, FOOD, ROAD, SHAPES_BASIC, SHAPES_HARD, SHAPES_MORE, SKY_SEA, SOUNDS, THINGS, VEHICLES, WILD,
  article, pick, sample, say, shuffle,
} from './pools';

/**
 * Each game: make(level, prev) returns one whole question at once
 * ({ prompt, say?, visual?, options, answerId, success }), so the question and its
 * answers always change together (no flicker, no stale answers).
 * Difficulty grows with the level; levels never run out.
 */
const notSame = (prev, item) => prev && prev.answerId === item.id;
const choices = level => (level >= 6 ? 6 : 4);

// ---------- Numbers ----------
const COUNTABLE = [
  { kind: 'object', name: 'Orange', plural: 'oranges' },
  { kind: 'object', name: 'Banana', plural: 'bananas' },
  { kind: 'object', name: 'Mango', plural: 'mangoes' },
  { kind: 'object', name: 'Egg', plural: 'eggs' },
  { kind: 'object', name: 'Ice Cream', plural: 'ice creams' },
  { kind: 'animal', name: 'Duck', plural: 'ducks' },
  { kind: 'animal', name: 'Chicken', plural: 'chickens' },
  { kind: 'object', name: 'Flower', plural: 'flowers' },
];
const numberOptions = (answer, max, n) => {
  const set = new Set([answer]);
  let spread = 2;
  while (set.size < n) {
    const v = answer + Math.round((Math.random() * 2 - 1) * spread);
    if (v >= 1 && v <= Math.max(max + 2, n + 1)) set.add(v);
    spread += 0.5;
  }
  return shuffle([...set]).map(v => ({ id: `n:${v}`, number: v, name: String(v) }));
};
export const numbersGame = {
  id: 'numbers', reward: 'numbersReward', subject: 'Numbers', color: palette.sun, soft: palette.sunSoft, tileHeight: 110,
  make(level, prev) {
    const max = Math.min(3 + level * 2, 20);
    const type = level >= 3 && Math.random() < 0.35 ? (level >= 5 && Math.random() < 0.5 ? 'before' : 'after') : 'count';
    let answer;
    do { answer = 1 + Math.floor(Math.random() * max); } while (prev && prev.answerId === `n:${answer}` && max > 1);
    if (type === 'after' || type === 'before') {
      const base = type === 'after' ? answer - 1 : answer + 1;
      if (base < 1) return this.make(level, prev);
      return {
        prompt: `What comes ${type} ${base}?`, visual: { type: 'numeral', value: base, arrow: type },
        options: numberOptions(answer, max, 4), answerId: `n:${answer}`, success: `${answer} comes ${type} ${base}.`,
      };
    }
    const thing = pick(level < 2 ? COUNTABLE.slice(0, 4) : COUNTABLE);
    return {
      prompt: `How many ${thing.plural}?`, visual: { type: 'count', item: { kind: thing.kind, name: thing.name, id: thing.name }, count: answer },
      options: numberOptions(answer, max, 4), answerId: `n:${answer}`, success: `There are ${answer} ${answer === 1 ? thing.name.toLowerCase() : thing.plural}!`,
    };
  },
};

// ---------- Shapes ----------
const SIDES = { triangle: 3, square: 4, pentagon: 5, hexagon: 6 };
export const shapesGame = {
  id: 'shapes', reward: 'shapesReward', subject: 'Shapes', color: palette.coral, soft: palette.coralSoft, tileHeight: 130,
  make(level, prev) {
    const pool = [...SHAPES_BASIC, ...(level >= 2 ? SHAPES_MORE : []), ...(level >= 4 ? SHAPES_HARD : [])];
    if (level >= 4 && Math.random() < 0.35) {
      const target = pick(pool.filter(s => SIDES[s.name]));
      const opts = sample(pool, 4, { must: target, avoid: s => SIDES[s.name] === SIDES[target.name] && s.id !== target.id });
      return { prompt: `Find the shape with ${SIDES[target.name]} sides!`, options: opts, answerId: target.id, success: `A ${target.name} has ${SIDES[target.name]} sides.` };
    }
    let target;
    do { target = pick(pool); } while (notSame(prev, target));
    return { prompt: `Find the ${say(target)}!`, options: sample(pool, Math.min(choices(level), pool.length), { must: target }), answerId: target.id, success: `That's the ${say(target)}!` };
  },
};

// ---------- Animals ----------
export const animalsGame = {
  id: 'animals', reward: 'animalsReward', subject: 'Animals', color: palette.mint, soft: palette.mintSoft, tileHeight: 150,
  make(level, prev) {
    const pool = level === 1 ? FARM : ANIMALS;
    const r = Math.random();
    if (level >= 2 && r < 0.3) {
      const target = pick(pool.filter(a => SOUNDS[a.name] && !notSame(prev, a)));
      const opts = sample(pool, choices(level), { must: target, avoid: a => SOUNDS[a.name] === SOUNDS[target.name] || (target.name === 'Lion' && a.name === 'Tiger') });
      return { prompt: `Who says "${SOUNDS[target.name]}"?`, options: opts, answerId: target.id, success: `The ${say(target)} says ${SOUNDS[target.name]}!` };
    }
    if (level >= 4 && r < 0.45) {
      const target = pick([...BIRDS_ONLY, ...ANIMALS.filter(a => FLIERS.includes(a.name))]);
      const opts = sample(ANIMALS, choices(level), { must: target, avoid: a => FLIERS.includes(a.name) });
      return { prompt: 'Which one can fly?', options: opts, answerId: target.id, success: `The ${say(target)} can fly!` };
    }
    let target;
    do { target = pick(pool); } while (notSame(prev, target));
    return { prompt: `Find the ${say(target)}!`, options: sample(pool, choices(level), { must: target }), answerId: target.id, success: `That's the ${say(target)}!` };
  },
};

// ---------- Mixed quiz (Quiz Castle) ----------
const MIXED = [...ANIMALS, ...VEHICLES, ...FOOD, ...THINGS];
export const quizGame = {
  id: 'quiz', reward: 'quizzesReward', subject: 'Mixed quiz', color: palette.purple, soft: palette.purpleSoft, tileHeight: 140,
  make(level, prev) {
    const pool = level === 1 ? [...FOOD, ...THINGS, ...ROAD.slice(0, 5)] : MIXED;
    let target;
    do { target = pick(pool); } while (notSame(prev, target));
    // Harder levels put look-alikes together (same group).
    const same = level >= 3 ? pool.filter(x => x.group === target.group) : pool;
    const opts = sample(same.length >= choices(level) ? same : pool, choices(level), { must: target });
    return { prompt: `Find the ${say(target)}!`, options: opts, answerId: target.id, success: `That's ${article(target.name)} ${say(target)}!` };
  },
};

// ---------- Odd one out ----------
const PAIRS = [
  { a: ANIMALS, b: VEHICLES, what: 'an animal' },
  { a: VEHICLES, b: ANIMALS, what: 'a vehicle' },
  { a: FOOD, b: VEHICLES, what: 'food' },
  { a: [...SHAPES_BASIC, ...SHAPES_MORE], b: ANIMALS, what: 'a shape' },
  { a: FOOD, b: ANIMALS, what: 'food' },
  { a: VEHICLES, b: FOOD, what: 'a vehicle' },
];
const PAIRS_HARD = [
  { a: FARM.filter(x => !['Dog', 'Cat'].includes(x.name)), b: WILD, what: 'a farm animal' },
  { a: WILD, b: FARM, what: 'a wild animal' },
  { a: ROAD, b: SKY_SEA, what: 'a road vehicle' },
  { a: FOOD, b: THINGS, what: 'something to eat' },
  { a: THINGS, b: FOOD, what: 'a thing (not food)' },
];
export const oddOneGame = {
  id: 'odd', reward: 'puzzlesReward', subject: 'Odd one out', color: palette.sky, soft: palette.skySoft, tileHeight: 140,
  make(level) {
    const pairs = level >= 4 ? [...PAIRS, ...PAIRS_HARD, ...PAIRS_HARD] : PAIRS;
    const p = pick(pairs);
    const base = sample(p.a, level >= 6 ? 5 : 3);
    const odd = pick(p.b);
    return {
      prompt: 'Which one does not belong?', options: shuffle([...base, odd]), answerId: odd.id,
      success: `The ${say(odd)} is not ${p.what}!`,
    };
  },
};

// ---------- Listen & find ----------
export const listenGame = {
  id: 'listen', reward: 'puzzlesReward', subject: 'Listen & find', color: palette.purple, soft: palette.purpleSoft, tileHeight: 140, autoSpeak: true,
  make(level, prev) {
    const pool = level === 1 ? ANIMALS : level === 2 ? [...ANIMALS, ...VEHICLES] : MIXED;
    let target;
    do { target = pick(pool); } while (notSame(prev, target));
    return {
      prompt: 'Listen and tap the picture!', say: say(target), visual: { type: 'listen' },
      options: sample(pool, choices(level), { must: target }), answerId: target.id, success: `Yes, the ${say(target)}!`,
    };
  },
};
