// Whether the player asks for reduced motion, as the originals' still: then nothing bobs, pans or falls.
export const prefersStill = (win: Window): boolean =>
  Boolean(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches)
