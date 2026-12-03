// Vowel Heist — the screenshot scenes behind ?shot=start|play|end. Each scene plays the real
// rules forward from a fresh world, steered by a simple autopilot that types the true word
// (or a wrong one, for the end scene), so every frame is what a short game really looks like
// and the same seed always gives the same frame.
import { PHASE_OVER, PHASE_PLAY } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Type a whole word into the world, letter by letter, then submit it. */
function typeWord(world, word) {
  for (const ch of word) world.typeLetter(ch);
  return world.submit();
}

/** The first word that is NOT `word`: a believable wrong guess. */
function wrongGuessFor(word) {
  const letters = [...word];
  letters[letters.length - 1] = letters[letters.length - 1] === 'A' ? 'B' : 'A';
  return letters.join('');
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  world.start();
  if (name === 'play') {
    // Solve two rounds cleanly, then type half of the third word: a round in progress with
    // the player's letters and the game's feedback still on screen.
    for (let round = 0; round < 2; round += 1) {
      typeWord(world, world.state.word.w);
      while (world.state.phase !== PHASE_PLAY && world.state.phase !== PHASE_OVER) world.step(1 / 60);
    }
    const word = world.state.word.w;
    for (let i = 0; i < Math.floor(word.length / 2); i += 1) world.typeLetter(word[i]);
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  // End scene: solve one round, then burn all three hearts on wrong guesses, so the frame
  // shows the game-over screen with a real final score.
  typeWord(world, world.state.word.w);
  while (world.state.phase !== PHASE_PLAY && world.state.phase !== PHASE_OVER) world.step(1 / 60);
  let guard = 0;
  while (world.state.phase !== PHASE_OVER && guard < 40) {
    guard += 1;
    if (world.state.phase === PHASE_PLAY) {
      typeWord(world, wrongGuessFor(world.state.word.w));
    }
    while (world.state.phase !== PHASE_PLAY && world.state.phase !== PHASE_OVER) world.step(1 / 60);
  }
  return { screen: SCREEN_OVER, best: world.state.score };
}
