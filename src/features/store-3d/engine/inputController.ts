export interface InputCallbacks {
  onInteract: () => void;
  onEscape: () => void;
}

export interface InputController {
  getMoveVector: () => { x: number; z: number };
  dispose: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Pure TypeScript keyboard listener decoupled from React state.
 */
export function createInputController(callbacks: InputCallbacks): InputController {
  const keys = new Set<string>();

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      callbacks.onEscape();
      return;
    }

    if (isEditableTarget(event.target)) return;

    const code = event.code;
    if (
      code === 'KeyW' ||
      code === 'KeyA' ||
      code === 'KeyS' ||
      code === 'KeyD' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      keys.add(code);
      return;
    }

    if ((code === 'KeyE' || code === 'Enter') && !event.repeat) {
      callbacks.onInteract();
    }
  };

  const onKeyUp = (event: KeyboardEvent) => {
    keys.delete(event.code);
  };

  const onBlur = () => {
    keys.clear();
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  return {
    getMoveVector: () => {
      let x = 0;
      let z = 0;

      if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
      if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1;

      if (x === 0 && z === 0) return { x: 0, z: 0 };

      const len = Math.hypot(x, z);
      return { x: x / len, z: z / len };
    },
    dispose: () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      keys.clear();
    },
  };
}
