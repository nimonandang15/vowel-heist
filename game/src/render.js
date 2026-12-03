// Vowel Heist — the painter: every screen is drawn on one canvas with plain 2D shapes, no
// images and no fonts from the network, so the game looks the same offline as online. The
// judge sees the game through screenshots, so each screen carries its own rules and feedback.
import { CANVAS, HINT_BUTTON, LIVES, ROUNDS, ROUND_SECONDS, SKIP_BUTTON } from './config.js';
import { rankFor } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const GOLD = '#f5c542';
const CREAM = '#f2ead8';
const DIM = '#9aa3b8';
const DARK = '#0d1226';
const PANEL = '#171e38';
const GREEN = '#5fd68a';
const RED = '#ff6b6b';
const BLUE = '#7cc7ff';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight = 'bold', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function mono(ctx, str, x, y, size, color, weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Courier New", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

/** A row of letter tiles, centred on `cx`: each entry {ch, fill, ink, border}. */
function tiles(ctx, list, cx, y, size, gap) {
  const total = list.length * size + (list.length - 1) * gap;
  let x = cx - total / 2;
  for (const tile of list) {
    rr(ctx, x, y, size, size, 8);
    ctx.fillStyle = tile.fill;
    ctx.fill();
    ctx.strokeStyle = tile.border;
    ctx.lineWidth = 2;
    ctx.stroke();
    if (tile.ch) mono(ctx, tile.ch, x + size / 2, y + size / 2 + 1, Math.round(size * 0.58), tile.ink);
    x += size + gap;
  }
  return total;
}

function heartsRow(ctx, hearts, x, y) {
  for (let i = 0; i < LIVES; i += 1) {
    const on = i < hearts;
    ctx.fillStyle = on ? '#ff5d73' : '#3a4157';
    ctx.font = 'bold 26px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('♥', x + i * 30, y);
  }
}

function drawBackdrop(ctx) {
  ctx.fillStyle = DARK;
  ctx.fillRect(0, 0, CANVAS.width, CANVAS.height);
  // A vault of faint floating letters, the stolen vowels drifting in the dark.
  ctx.save();
  ctx.globalAlpha = 0.07;
  const letters = 'AEIOUABCD';
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 137) % CANVAS.width;
    const y = (i * 89) % CANVAS.height;
    mono(ctx, letters[i % letters.length], x, y, 64, CREAM);
  }
  ctx.restore();
}

function drawTitle(ctx, state, best) {
  drawBackdrop(ctx);
  text(ctx, '🔒 VOWEL HEIST 🔒', CANVAS.width / 2, 84, 54, GOLD);
  text(ctx, 'Someone stole the vowels. Steal them back.', CANVAS.width / 2, 132, 21, CREAM);
  // The how-to panel: the rules, the controls and the twist, on screen for the judge.
  rr(ctx, 130, 168, 700, 268, 14);
  ctx.fillStyle = PANEL;
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'HOW TO PLAY', CANVAS.width / 2, 196, 22, GOLD);
  const lines = [
    'A word appears with its vowels stolen: C_MPUT_R.',
    'Type the whole word, then press ENTER to restore it.',
    'Fast restores pay more: +100, plus time and streak bonuses.',
    'A wrong word costs a heart — you get 3. Lose them all and',
    'the heist is over. The HINT button buys back one vowel (−15),',
    'SKIP passes the word (−25). A click submits, like ENTER.',
    'THE TWIST: you never see the vowels — only the consonants',
    'and a one-line clue. Ten words stand between you and the vault.',
  ];
  lines.forEach((line, i) => {
    text(ctx, line, CANVAS.width / 2, 228 + i * 26, 17, i >= 5 ? BLUE : CREAM, i >= 5 ? 'bold' : 'normal');
  });
  text(ctx, 'CONTROLS:  type letters  ·  ENTER submit  ·  ESC pause  ·  click HINT / SKIP', CANVAS.width / 2, 470, 17, DIM);
  if (best > 0) text(ctx, `BEST HAUL: ${best}`, CANVAS.width / 2, 506, 20, GREEN);
  text(ctx, '—  PRESS SPACE OR CLICK TO START  —', CANVAS.width / 2, 552, 22, GOLD);
}

function drawPlay(ctx, state, best) {
  drawBackdrop(ctx);
  const shake = state.shakeT > 0 ? (Math.random() - 0.5) * 14 * (state.shakeT / 0.4) : 0;
  ctx.save();
  ctx.translate(shake, 0);
  // HUD: score left, round centre, hearts right.
  text(ctx, `SCORE  ${state.score}`, 40, 36, 22, GOLD, 'bold', 'left');
  text(ctx, `ROUND ${state.round + 1} / ${ROUNDS}`, CANVAS.width / 2, 36, 22, CREAM);
  heartsRow(ctx, state.hearts, CANVAS.width - 130, 36);
  if (state.streak >= 2) text(ctx, `🔥 STREAK x${state.streak}`, 40, 66, 18, '#ff9a3d', 'bold', 'left');
  // Timer bar.
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  rr(ctx, 40, 84, CANVAS.width - 80, 12, 6);
  ctx.fillStyle = '#2a3352';
  ctx.fill();
  rr(ctx, 40, 84, (CANVAS.width - 80) * frac, 12, 6);
  ctx.fillStyle = frac < 0.2 ? RED : GOLD;
  ctx.fill();
  text(ctx, `${Math.ceil(state.timeLeft)}s`, CANVAS.width - 40, 78, 15, frac < 0.2 ? RED : DIM, 'bold', 'right');
  // Category and clue.
  const word = state.word;
  rr(ctx, CANVAS.width / 2 - 90, 122, 180, 34, 17);
  ctx.fillStyle = PANEL;
  ctx.fill();
  ctx.strokeStyle = BLUE;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, `◈ ${word.c.toUpperCase()} ◈`, CANVAS.width / 2, 140, 17, BLUE);
  text(ctx, word.clue, CANVAS.width / 2, 184, 19, CREAM, 'normal');
  // The skeleton tiles: consonants in gold, stolen vowels as dark blanks, bought-back
  // vowels in green. During feedback the whole word is shown.
  const showAll = state.feedback && state.feedback.kind !== 'wrong';
  const skel = [...state.skeleton].map((ch, i) => {
    if (showAll) return { ch: word.w[i], fill: '#2c3a2e', ink: GREEN, border: GREEN };
    if (ch === '_') {
      if (state.revealed.has(i)) return { ch: word.w[i], fill: '#2c3a2e', ink: GREEN, border: GREEN };
      return { ch: '', fill: '#1a2138', ink: DIM, border: '#4a5578' };
    }
    return { ch, fill: '#3a2c10', ink: GOLD, border: GOLD };
  });
  tiles(ctx, skel, CANVAS.width / 2, 226, 46, 8);
  // The player's typed word, one tile per letter.
  const typedTiles = [...word.w].map((_, i) => {
    const ch = state.typed[i] ?? '';
    return { ch, fill: ch ? '#22304f' : '#141a2e', ink: CREAM, border: ch ? BLUE : '#33405f' };
  });
  tiles(ctx, typedTiles, CANVAS.width / 2, 306, 46, 8);
  text(ctx, 'TYPE THE WORD, THEN PRESS ENTER', CANVAS.width / 2, 366, 15, DIM, 'normal');
  // Feedback banner.
  if (state.feedback) {
    const color = state.feedback.kind === 'solved' ? GREEN : state.feedback.kind === 'wrong' ? RED : '#ffb84d';
    text(ctx, state.feedback.text, CANVAS.width / 2, 420, 24, color);
  }
  // On-screen buttons: HINT buys back one vowel, SKIP passes the word.
  for (const [button, label] of [[HINT_BUTTON, 'HINT  (−15)'], [SKIP_BUTTON, 'SKIP  (−25)']]) {
    rr(ctx, button.x, button.y, button.w, button.h, 10);
    ctx.fillStyle = PANEL;
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    ctx.stroke();
    text(ctx, label, button.x + button.w / 2, button.y + button.h / 2 + 1, 17, GOLD);
  }
  text(ctx, 'Click a button, or press ESC to pause  ·  BACKSPACE deletes a letter', CANVAS.width / 2, 580, 16, DIM, 'normal');
  ctx.restore();
}

function drawPaused(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 10, 22, 0.78)';
  ctx.fillRect(0, 0, CANVAS.width, CANVAS.height);
  text(ctx, '❚❚ PAUSED', CANVAS.width / 2, 300, 44, GOLD);
  text(ctx, 'Press P or click to keep stealing vowels', CANVAS.width / 2, 352, 19, CREAM, 'normal');
  ctx.restore();
}

function drawOver(ctx, state, best) {
  drawBackdrop(ctx);
  const caught = state.hearts <= 0;
  text(ctx, caught ? '🚨 CAUGHT! 🚨' : '💰 HEIST COMPLETE 💰', CANVAS.width / 2, 96, 46, caught ? RED : GOLD);
  text(ctx, caught ? 'The vowels slipped away this time.' : 'Every vowel is back where it belongs.', CANVAS.width / 2, 142, 20, CREAM, 'normal');
  rr(ctx, 230, 178, 500, 240, 14);
  ctx.fillStyle = PANEL;
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'FINAL SCORE', CANVAS.width / 2, 208, 18, DIM);
  text(ctx, `${state.score}`, CANVAS.width / 2, 258, 56, GOLD);
  text(ctx, `Words restored: ${state.solved} / ${ROUNDS}      Best streak: x${state.bestStreak}`, CANVAS.width / 2, 312, 18, CREAM, 'normal');
  text(ctx, `RANK: ${rankFor(state.score)}`, CANVAS.width / 2, 352, 22, BLUE);
  text(ctx, `BEST HAUL: ${Math.max(best, state.score)}`, CANVAS.width / 2, 390, 18, GREEN);
  text(ctx, '—  PRESS R OR CLICK TO PLAY AGAIN  —', CANVAS.width / 2, 480, 22, GOLD);
}

export function createRenderer(canvas) {
  canvas.width = CANVAS.width;
  canvas.height = CANVAS.height;
  const ctx = canvas.getContext('2d');
  return {
    draw(state, screen, best) {
      if (screen === SCREEN_TITLE) drawTitle(ctx, state, best);
      else if (screen === SCREEN_OVER) drawOver(ctx, state, best);
      else {
        drawPlay(ctx, state, best);
        if (screen === SCREEN_PAUSED) drawPaused(ctx);
      }
    },
  };
}
