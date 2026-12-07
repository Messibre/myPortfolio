export type FlipDirection = "next" | "prev";

/**
 * Client-only handoff between the book being left and the book being opened, so the
 * incoming page can play the matching flip. Never written during server rendering.
 */
let pending: FlipDirection | null = null;

export function setPendingFlip(direction: FlipDirection) {
  pending = direction;
}

export function takePendingFlip(): FlipDirection | null {
  const value = pending;
  pending = null;
  return value;
}
