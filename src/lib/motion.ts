/** Shared motion tokens — deliberate, never bouncy */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const REVEAL_TRANSITION = {
  duration: 0.6,
  ease: EASE_EDITORIAL,
} as const;

export const PAGE_TRANSITION = {
  duration: 0.5,
  ease: EASE_EDITORIAL,
} as const;
