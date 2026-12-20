// Sticker book: 5 categories x 5 stickers, drawn in code (StickerArt) so they
// match the design (round, white border, glossy) and cost no image weight.
// A sticker is earned each time a game level is finished, in order.
export const STICKER_SETS = {
  animalsReward: {
    title: 'Animal Rewards',
    items: [
      { key: 'animals-1', name: 'Leo the Lion' },
      { key: 'animals-2', name: 'Kitty Cat' },
      { key: 'animals-3', name: 'Hoppy Frog' },
      { key: 'animals-4', name: 'Ellie Elephant' },
      { key: 'animals-5', name: 'Teddy Bear' },
    ],
  },
  numbersReward: {
    title: 'Number Rewards',
    items: [1, 2, 3, 4, 5].map(n => ({ key: `numbers-${n}`, name: `Number ${n}` })),
  },
  shapesReward: {
    title: 'Shape Rewards',
    items: [
      { key: 'shapes-1', name: 'Round Circle' },
      { key: 'shapes-2', name: 'Square Block' },
      { key: 'shapes-3', name: 'Happy Heart' },
      { key: 'shapes-4', name: 'Tall Triangle' },
      { key: 'shapes-5', name: 'Diamond' },
    ],
  },
  quizzesReward: {
    title: 'Quiz Rewards',
    items: [
      { key: 'quizzes-1', name: 'Gold Star' },
      { key: 'quizzes-2', name: 'Shiny Apple' },
      { key: 'quizzes-3', name: 'Big Trophy' },
      { key: 'quizzes-4', name: 'Magic Moon' },
      { key: 'quizzes-5', name: 'Royal Crown' },
    ],
  },
  puzzlesReward: {
    title: 'Puzzle Rewards',
    items: [
      { key: 'puzzles-1', name: 'Rocket' },
      { key: 'puzzles-2', name: 'Rainbow' },
      { key: 'puzzles-3', name: 'Lightning' },
      { key: 'puzzles-4', name: 'Sunflower' },
      { key: 'puzzles-5', name: 'Super Kite' },
    ],
  },
};
export const REWARD_KEYS = Object.keys(STICKER_SETS);
export const TOTAL_STICKERS = REWARD_KEYS.reduce((n, k) => n + STICKER_SETS[k].items.length, 0);

// Older builds saved stickers as {key: 1..5, name: 'Magic Hat'}; map them to the new set by position.
export const normalizeSticker = (type, s) => {
  if (!s) return null;
  const set = STICKER_SETS[type]?.items || [];
  if (typeof s.key === 'string' && set.some(x => x.key === s.key)) return set.find(x => x.key === s.key);
  if (typeof s.key === 'number' && set[s.key - 1]) return set[s.key - 1];
  return set.find(x => x.name === s.name) || null;
};

// Next sticker the child does not have yet in this category, or null when the set is full.
export const nextSticker = (type, owned = []) => {
  const have = new Set((owned || []).map(s => normalizeSticker(type, s)?.key).filter(Boolean));
  return (STICKER_SETS[type]?.items || []).find(x => !have.has(x.key)) || null;
};
