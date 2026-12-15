import { CANVAS_HEIGHT, CANVAS_WIDTH, RETICLE_SPEED_PX_PER_SEC } from './config.js';
import { clientToLogical } from './differences.js';

export function createInputController({
  leftCanvas,
  rightCanvas,
  state,
  onInspect,
  onHint,
  onToggleLoupe,
  onLoupeHoldChange,
  onSelectPlate,
  onToggleShuffle,
  onTogglePause,
  onToggleAudio,
  onRestart,
}) {
  const heldKeys = new Set();

  function updateCursorFromEvent(event, canvas, panel) {
    const rect = canvas.getBoundingClientRect();
    const pt = clientToLogical(event.clientX, event.clientY, rect);
    state.cursor.x = pt.x;
    state.cursor.y = pt.y;
    state.cursor.active = true;
    state.cursor.panel = panel;
  }

  function bindCanvas(canvas, panel) {
    canvas.addEventListener('pointermove', (event) => {
      updateCursorFromEvent(event, canvas, panel);
    });

    canvas.addEventListener('pointerenter', (event) => {
      updateCursorFromEvent(event, canvas, panel);
    });

    canvas.addEventListener('pointerleave', () => {
      if (state.loupeRightHold) {
        state.loupeRightHold = false;
        onLoupeHoldChange(false);
      }
    });

    canvas.addEventListener('pointerdown', (event) => {
      updateCursorFromEvent(event, canvas, panel);
      if (event.button === 2) {
        event.preventDefault();
        state.loupeRightHold = true;
        onLoupeHoldChange(true);
        return;
      }
      if (event.button === 0) {
        onInspect(state.cursor.x, state.cursor.y);
      }
    });

    canvas.addEventListener('contextmenu', (event) => {
      event.preventDefault();
    });
  }

  bindCanvas(leftCanvas, 'left');
  bindCanvas(rightCanvas, 'right');

  window.addEventListener('pointerup', (event) => {
    if (event.button === 2 && state.loupeRightHold) {
      state.loupeRightHold = false;
      onLoupeHoldChange(false);
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key;
    const lower = key.toLowerCase();

    if (
      key === 'ArrowUp' ||
      key === 'ArrowDown' ||
      key === 'ArrowLeft' ||
      key === 'ArrowRight' ||
      lower === 'w' ||
      lower === 'a' ||
      lower === 's' ||
      lower === 'd'
    ) {
      // 's' alone toggles shuffle unless Shift/movement? Wait: prompt says:
      // Arrow / WASD moves reticle, S toggles Shuffled Variation mode!
      // Let's handle Arrow keys + W/A/D smoothly, and let 'S' toggle shuffle ONLY if not moving or let Arrow keys move and S toggle shuffle cleanly.
      // Wait: if someone presses S expecting Shuffle (as documented in HUD "[S] Shuffle"), let's make S trigger Shuffle when Shift isn't held? Actually let's check both!
      // Prompt says:
      // "Arrow / WASD moves the dual inspection reticle smoothly across both panels, Enter / Space inspects/marks, H triggers smart Hint, Z toggles Magnifier Loupe, 1-5 selects Plate I-V, S toggles Shuffled Variation mode, P pauses, M toggles Web Audio SFX, R restarts current plate."
      // Notice 'S' is listed for both WASD (down) and Shuffle! Making Arrow keys move in all 4 directions, W/A/D move, and S toggle Shuffle on tap OR move down when held would conflict. Better: Arrow keys move 4 directions, W/A/S/D move when held and Alt+S or single S? Wait: HUD says `[S] Shuffle` and keyboard shortcuts say `S toggles Shuffled Variation mode`. If a user presses `S` once (no arrows held), toggling Shuffle is what they expect for `[S]`, while ArrowDown moves down reliably. Let's check: if `event.key === 'ArrowDown'` always moves down; for `lower === 's'`, if `event.repeat` is false and not already holding W/A/D, toggle shuffle, AND if holding W/A/D or `Arrow*` move smoothly. Actually even cleaner: keep `ArrowUp/Down/Left/Right` + `W/A/D` moving, and let `S` toggle Shuffle when not combined with W/A/D, and move down if held > 180ms? No, keep it simple and unambiguous: Arrow keys always move; W/A/D move; S toggles Shuffle when pressed once without modifiers (matches button `[S]`). Let's support `Shift+S` or `ArrowDown` for down, or check `heldKeys` for `arrow*` and `w/a/d`.
    }

    if (key.startsWith('Arrow')) {
      event.preventDefault();
      heldKeys.add(key);
      state.cursor.active = true;
      return;
    }

    if (lower === 'w' || lower === 'a' || lower === 'd') {
      event.preventDefault();
      heldKeys.add(lower);
      state.cursor.active = true;
      return;
    }

    if (key === 'Enter' || key === ' ') {
      const tag = event.target?.tagName;
      if (tag === 'BUTTON') return;
      event.preventDefault();
      state.cursor.active = true;
      onInspect(state.cursor.x, state.cursor.y);
      return;
    }

    if (event.repeat) return;

    if (lower === 'h') {
      event.preventDefault();
      onHint();
    } else if (lower === 'z') {
      event.preventDefault();
      onToggleLoupe();
    } else if (lower === 's') {
      event.preventDefault();
      onToggleShuffle();
    } else if (lower === 'p') {
      event.preventDefault();
      onTogglePause();
    } else if (lower === 'm') {
      event.preventDefault();
      onToggleAudio();
    } else if (lower === 'r') {
      event.preventDefault();
      onRestart();
    } else if (key >= '1' && key <= '5') {
      event.preventDefault();
      onSelectPlate(Number(key) - 1);
    }
  });

  window.addEventListener('keyup', (event) => {
    heldKeys.delete(event.key);
    heldKeys.delete(event.key.toLowerCase());
  });

  window.addEventListener('blur', () => {
    heldKeys.clear();
    if (state.loupeRightHold) {
      state.loupeRightHold = false;
      onLoupeHoldChange(false);
    }
  });

  return {
    update(dt) {
      let dx = 0;
      let dy = 0;
      if (heldKeys.has('ArrowLeft') || heldKeys.has('a')) dx -= 1;
      if (heldKeys.has('ArrowRight') || heldKeys.has('d')) dx += 1;
      if (heldKeys.has('ArrowUp') || heldKeys.has('w')) dy -= 1;
      if (heldKeys.has('ArrowDown')) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const mag = Math.hypot(dx, dy);
        state.cursor.x = Math.max(
          8,
          Math.min(CANVAS_WIDTH - 8, state.cursor.x + (dx / mag) * RETICLE_SPEED_PX_PER_SEC * dt),
        );
        state.cursor.y = Math.max(
          8,
          Math.min(CANVAS_HEIGHT - 8, state.cursor.y + (dy / mag) * RETICLE_SPEED_PX_PER_SEC * dt),
        );
        state.cursor.active = true;
      }
    },
  };
}
