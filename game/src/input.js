// Vowel Heist — keyboard and mouse input, one job: turn presses and clicks into the few
// actions the world understands, and queue them so the main loop can take them once a frame.
//
// Letters are always letters: S, H and P type into the word, never trigger a command, so a
// word like SANDWICH or HAMSTER can be typed without skipping or hinting by accident.
// Commands live on keys no word needs (Escape pauses) and on the on-screen HINT/SKIP buttons.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_RESTART = 4;

export function createInput(canvas) {
  let actions = 0;
  const letters = [];
  const clicks = [];

  function onKey(event) {
    const key = event.key;
    if (key === ' ' || key === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (key === 'Escape') {
      actions |= ACTION_PAUSE;
    } else if (key === 'Backspace') {
      letters.push('\b');
      event.preventDefault();
    } else if (key === 'r' || key === 'R') {
      actions |= ACTION_RESTART;
    } else if (/^[a-zA-Z]$/.test(key) && key.length === 1) {
      letters.push(key.toUpperCase());
    }
  }

  function onClick(event) {
    actions |= ACTION_CONFIRM;
    // Canvas coordinates, scaled for a stretched canvas: the game is drawn 960x640.
    const rect = canvas.getBoundingClientRect();
    clicks.push({
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    });
  }

  window.addEventListener('keydown', onKey);
  canvas.addEventListener('pointerdown', onClick);

  return {
    /** The actions pressed since the last take, cleared as they are read. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The letters typed since the last take, cleared as they are read. */
    takeLetters() {
      return letters.splice(0, letters.length);
    },
    /** The clicks since the last take, in canvas coordinates, cleared as read. */
    takeClicks() {
      return clicks.splice(0, clicks.length);
    },
    /** Feed one typed letter back (used by the screenshot autopilot). */
    pushLetter(ch) {
      letters.push(ch);
    },
  };
}
