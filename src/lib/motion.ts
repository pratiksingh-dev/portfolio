/** Shared motion tokens. Micro-interactions stay in the 150–300ms range. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const duration = {
  fast: 0.15,
  base: 0.22,
  slow: 0.3,
  reveal: 0.6,
} as const;

/** Link types for directional page transitions (see globals.css). */
export const forward = ["nav-forward"];
export const back = ["nav-back"];
/** Crossfade between top-level pages. */
export const fade = ["nav-fade"];
