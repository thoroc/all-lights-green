import { rect } from '../canvas'
import type { View } from '../canvas'

// Pip's shadow on the floor under it, as the originals draw it before Pip (and, in Ground Control, before its crew).
export const drawPipShadow = (view: View, ax: number): void => rect(view, ax - 5, 131, 10, 1, 'rgba(0,0,0,0.3)')
