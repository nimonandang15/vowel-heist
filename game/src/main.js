// Vowel Heist — boot and the one loop: input is read every frame, the world advances in fixed
// 1/60 s steps, and the renderer paints what is there. The game moves between four screens:
// title, play, paused and game over. Sound effects fire on the events the world reports.
//
// ?seed=N fixes the dealt words. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, HINT_BUTTON, SKIP_BUTTON, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_HINT, EVENT_SOLVED, EVENT_WRONG, PHASE_OVER, PHASE_PLAY } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, ACTION_RESTART, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';
import { sfx } from './audio.js';

/** The longest frame the loop catches up on; a longer stall is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.start();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce(`Playing. Round 1 of 10. ${world.state.word.clue}`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    sfx.fanfare();
    announce(`Game over. Score ${world.state.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    const letters = input.takeLetters();
    const clicks = input.takeClicks();
    if (actions & ACTION_RESTART && screen === SCREEN_OVER) {
      startGame();
      return;
    }
    if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) {
      startGame();
      return;
    }
    if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
      return;
    }
    if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    // The on-screen buttons: a click on HINT buys back one vowel, on SKIP passes the word.
    // A click anywhere else on the play screen submits the typed word, like Enter.
    let clickedButton = false;
    for (const click of clicks) {
      const inButton = (b) => click.x >= b.x && click.x <= b.x + b.w && click.y >= b.y && click.y <= b.y + b.h;
      if (inButton(HINT_BUTTON)) {
        clickedButton = true;
        if (world.hint() & EVENT_HINT) announce('One vowel bought back.');
      } else if (inButton(SKIP_BUTTON)) {
        clickedButton = true;
        world.skip();
        announce('Word skipped.');
      }
    }
    let typed = false;
    for (const ch of letters) {
      if (ch === '\b') world.backspace();
      else if (world.typeLetter(ch)) typed = true;
    }
    if (typed) sfx.type();
    if ((actions & ACTION_CONFIRM) && !clickedButton) {
      const events = world.submit();
      if (events & EVENT_SOLVED) sfx.solved();
      else if (events & EVENT_WRONG) sfx.wrong();
    }
  }

  function step() {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) return;
    if (screen === SCREEN_PAUSED) return;
    const before = world.state.timeLeft;
    world.step(STEP);
    if (world.state.phase === PHASE_OVER) {
      endGame();
      return;
    }
    // The clock ticked under five seconds: one soft tick per whole second.
    if (world.state.phase === PHASE_PLAY && Math.ceil(world.state.timeLeft) < Math.ceil(before)) {
      if (world.state.timeLeft <= 5 && world.state.timeLeft > 0) sfx.tick();
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_PLAY) {
      while (accumulator >= STEP && screen === SCREEN_PLAY) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(world.state, screen, best);
  }

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Vowel Heist. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
