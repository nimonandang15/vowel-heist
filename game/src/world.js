// Vowel Heist — the game itself: the deck, the rounds, the clock, the hearts and the score.
// A round shows a word with its vowels stolen (C_MPUT_R) plus a clue; the player types the
// whole word and presses Enter. A right word restores the vowels and pays points; a wrong one
// costs a heart but the word stays, so a player can try again while the clock runs.
import {
  BASE_POINTS,
  FEEDBACK_SECONDS,
  HINT_COST,
  LIVES,
  ROUNDS,
  ROUND_SECONDS,
  SKIP_COST,
  STEP,
  STREAK_BONUS,
  TIME_BONUS_PER_SECOND,
} from './config.js';
import { WORDS, stealVowels, vowelSlots } from './words.js';

export const EVENT_SOLVED = 1;
export const EVENT_WRONG = 2;
export const EVENT_TIMEOUT = 4;
export const EVENT_OVER = 8;
export const EVENT_SKIPPED = 16;
export const EVENT_HINT = 32;

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_FEEDBACK = 'feedback';
export const PHASE_OVER = 'over';

/** The rank a final score earns, from rookie pickpocket to master word thief. */
export function rankFor(score) {
  if (score >= 1500) return 'MASTER WORD THIEF';
  if (score >= 1100) return 'EXPERT LOCKPICK';
  if (score >= 700) return 'SKILLED SNEAK';
  if (score >= 350) return 'APRENTICE BURGLAR';
  return 'ROOKIE PICKPOCKET';
}

export function createWorld(random) {
  const state = {
    phase: PHASE_TITLE,
    deck: [],
    round: 0,
    word: null,
    skeleton: '',
    typed: '',
    revealed: new Set(),
    timeLeft: ROUND_SECONDS,
    hearts: LIVES,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    feedback: null,
    feedbackT: 0,
    shakeT: 0,
    lastTickSecond: -1,
  };

  function beginRound(index) {
    state.round = index;
    state.word = state.deck[index];
    state.skeleton = stealVowels(state.word.w);
    state.typed = '';
    state.revealed = new Set();
    state.timeLeft = ROUND_SECONDS;
    state.feedback = null;
    state.feedbackT = 0;
    state.lastTickSecond = -1;
    state.phase = PHASE_PLAY;
  }

  function endGame() {
    state.phase = PHASE_OVER;
    state.feedback = null;
  }

  function advanceAfterFeedback() {
    // A wrong guess with hearts left keeps the same word: the player tries again.
    if (state.feedback && state.feedback.stay) {
      state.feedback = null;
      state.phase = PHASE_PLAY;
      return;
    }
    if (state.hearts <= 0 || state.round >= ROUNDS - 1) endGame();
    else beginRound(state.round + 1);
  }

  function showFeedback(kind, text, points, stay = false) {
    state.feedback = { kind, text, points, stay };
    state.feedbackT = FEEDBACK_SECONDS;
    state.phase = PHASE_FEEDBACK;
  }

  const world = {
    state,

    reset() {
      state.deck = random.shuffle(WORDS).slice(0, ROUNDS);
      state.hearts = LIVES;
      state.score = 0;
      state.streak = 0;
      state.bestStreak = 0;
      state.solved = 0;
      state.shakeT = 0;
      state.phase = PHASE_TITLE;
      state.round = 0;
      state.word = state.deck[0];
      state.skeleton = stealVowels(state.word.w);
      state.typed = '';
      state.revealed = new Set();
      state.timeLeft = ROUND_SECONDS;
      state.feedback = null;
    },

    start() {
      state.deck = random.shuffle(WORDS).slice(0, ROUNDS);
      state.hearts = LIVES;
      state.score = 0;
      state.streak = 0;
      state.bestStreak = 0;
      state.solved = 0;
      beginRound(0);
    },

    /** A typed letter (A-Z): appended while the word still has room. */
    typeLetter(ch) {
      if (state.phase !== PHASE_PLAY) return false;
      if (state.typed.length >= state.word.w.length) return false;
      state.typed += ch;
      return true;
    },

    backspace() {
      if (state.phase !== PHASE_PLAY) return;
      state.typed = state.typed.slice(0, -1);
    },

    /** Enter: a full typed word is judged; a short one is ignored. */
    submit() {
      if (state.phase !== PHASE_PLAY) return 0;
      if (state.typed.length !== state.word.w.length) return 0;
      if (state.typed === state.word.w) {
        const points =
          BASE_POINTS +
          TIME_BONUS_PER_SECOND * Math.ceil(state.timeLeft) +
          STREAK_BONUS * state.streak;
        state.score += points;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        state.solved += 1;
        showFeedback('solved', `VOWELS RESTORED! +${points}`, points);
        return EVENT_SOLVED;
      }
      state.hearts -= 1;
      state.streak = 0;
      state.shakeT = 0.4;
      state.typed = '';
      if (state.hearts <= 0) {
        showFeedback('wrong', `WRONG WORD — the vowels giggle. The word was ${state.word.w}`, 0);
        return EVENT_WRONG | EVENT_OVER;
      }
      showFeedback('wrong', 'WRONG WORD — try again, the vowels are watching!', 0, true);
      return EVENT_WRONG;
    },

    /** Skip the word for a fee and see its answer. */
    skip() {
      if (state.phase !== PHASE_PLAY) return 0;
      state.score = Math.max(0, state.score - SKIP_COST);
      state.streak = 0;
      showFeedback('skipped', `SKIPPED −${SKIP_COST} — the word was ${state.word.w}`, -SKIP_COST);
      return EVENT_SKIPPED;
    },

    /** H reveals the next stolen vowel for a fee; every vowel can be bought back. */
    hint() {
      if (state.phase !== PHASE_PLAY) return 0;
      const slots = vowelSlots(state.word.w).filter((i) => !state.revealed.has(i));
      if (slots.length === 0) return 0;
      state.revealed.add(slots[0]);
      state.score = Math.max(0, state.score - HINT_COST);
      return EVENT_HINT;
    },

    /** Advance the clock; called in fixed STEP slices by the main loop. */
    step(dt) {
      if (state.shakeT > 0) state.shakeT = Math.max(0, state.shakeT - dt);
      if (state.phase === PHASE_PLAY) {
        state.timeLeft -= dt;
        const whole = Math.ceil(state.timeLeft);
        if (whole <= 5 && whole !== state.lastTickSecond && whole > 0) {
          state.lastTickSecond = whole;
        }
        if (state.timeLeft <= 0) {
          state.timeLeft = 0;
          state.hearts -= 1;
          state.streak = 0;
          if (state.hearts <= 0) {
            showFeedback('timeout', `TIME! The word was ${state.word.w}`, 0);
            return EVENT_TIMEOUT | EVENT_OVER;
          }
          showFeedback('timeout', `TIME! The word was ${state.word.w}`, 0);
          return EVENT_TIMEOUT;
        }
        return 0;
      }
      if (state.phase === PHASE_FEEDBACK) {
        state.feedbackT -= dt;
        if (state.feedbackT <= 0) advanceAfterFeedback();
        return 0;
      }
      return 0;
    },
  };
  world.reset();
  return world;
}
