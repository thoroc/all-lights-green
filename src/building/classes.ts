// Tailwind classes swapped as the lift locks and opens, written out in full so Tailwind finds them.
const BUTTON = 'inline-flex border-[3px] px-[18px] py-3.5 font-display text-xs no-underline'
const SIGN = 'flex-1 border-2 bg-night px-1 py-1.5 text-center font-display text-[9px] leading-relaxed'
const LAMP = 'block h-3.5 w-[18px]'

export const CLASSES = {
  buttonOpen: `${BUTTON} border-learn bg-learn text-button-text shadow-[5px_5px_0_#000]`,
  buttonLocked: `${BUTTON} cursor-not-allowed border-rule bg-panel-2 text-dim`,
  signOpen: `${SIGN} border-good text-good`,
  signLocked: `${SIGN} border-alarm text-alarm`,
  lampOpen: `${LAMP} bg-good shadow-[0_0_12px_rgb(92_240_138/0.7)]`,
  lampLocked: `${LAMP} bg-alarm shadow-[0_0_10px_rgb(255_122_107/0.6)]`,
} as const
