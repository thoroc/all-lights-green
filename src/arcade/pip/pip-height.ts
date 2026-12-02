// How high Pip hovers at time ts: bobbing two pixels around 70, or still at 70 with reduced motion, as the originals.
export const pipHeight = (ts: number, still: boolean): number => 70 + (still ? 0 : Math.round(Math.sin(ts / 420) * 2))
