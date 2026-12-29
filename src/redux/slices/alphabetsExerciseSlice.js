import {createSlice} from '@reduxjs/toolkit';
import {alphabetData} from '../../utils/alphabetsScreenData';

/**
 * Letter Town progress = the words a child has SAID correctly (checked by speech
 * recognition), per letter: spoken = { A: ['Apple', 'Arrow'], ... }.
 * Tapping Next never counts. A letter is done when every one of its words was said.
 *
 * Only `spoken` is kept; the word lists always come from alphabetData (lessonsFrom),
 * so changing the words never leaves an old copy stuck in the saved state.
 */
const initialState = {spoken: {}};

const uniq = list => Array.from(new Set(list));

const alphabetsExerciseSlice = createSlice({
  name: 'alphabetsExercise',
  initialState,
  reducers: {
    markWordSpoken: (state, action) => {
      const {letter, word} = action.payload || {};
      if (!letter || !word) return;
      if (!state.spoken) state.spoken = {};
      state.spoken[letter] = uniq([...(state.spoken[letter] || []), word]);
    },
    // Cloud restore: per letter, keep every word said on either side. payload: { A: ['Apple'], ... }
    mergeSpokenWords: (state, action) => {
      const byLetter = action.payload || {};
      if (!state.spoken) state.spoken = {};
      Object.keys(byLetter).forEach(letter => {
        if (!Array.isArray(byLetter[letter])) return;
        state.spoken[letter] = uniq([...(state.spoken[letter] || []), ...byLetter[letter]]);
      });
    },
    resetProgress: state => {
      state.spoken = {};
      delete state.alphabetsExerciseList; // old format
    },
  },
});

/** The A–Z lessons with this child's progress: progress = words said that are in today's list. */
export const lessonsFrom = spoken =>
  alphabetData.map(lesson => {
    const said = (spoken?.[lesson.letter] || []).filter(w => lesson.exercises.some(e => e.name === w));
    return {...lesson, spoken: said, progress: said.length};
  });

export const {markWordSpoken, mergeSpokenWords, resetProgress} = alphabetsExerciseSlice.actions;
export default alphabetsExerciseSlice.reducer;
