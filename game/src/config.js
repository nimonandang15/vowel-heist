// Vowel Heist — the numbers that shape a game: canvas, rounds, timer, lives, scoring.
// One file, one job: every other module reads these instead of hiding magic numbers.
export const CANVAS = { width: 960, height: 640 };
export const ROUNDS = 10;
export const ROUND_SECONDS = 25;
export const LIVES = 3;
export const STEP = 1 / 60;
/** Points for a solved word before the time and streak bonuses. */
export const BASE_POINTS = 100;
/** Extra points for each whole second left on the clock when a word is solved. */
export const TIME_BONUS_PER_SECOND = 5;
/** Extra points per round of the current streak, on top of the base. */
export const STREAK_BONUS = 25;
/** Points lost for skipping a word. */
export const SKIP_COST = 25;
/** Points lost for revealing one stolen vowel with H. */
export const HINT_COST = 15;
/** How long, in seconds, the "solved / missed" feedback stays up before the next round. */
export const FEEDBACK_SECONDS = 1.6;
export const BEST_KEY = 'vowel-heist-best';
export const VOWELS = 'AEIOU';
/** On-screen buttons on the play screen (canvas coordinates): hint buys back one vowel. */
export const HINT_BUTTON = { x: 320, y: 505, w: 150, h: 40 };
export const SKIP_BUTTON = { x: 490, y: 505, w: 150, h: 40 };
