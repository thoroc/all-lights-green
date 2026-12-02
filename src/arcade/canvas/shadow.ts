import { rect } from './rect'
import type { View } from './view'

// A soft shadow on the floor under something w wide, centred on x, as the originals' shadow.
export const shadow = (view: View, x: number, w: number): void => rect(view, x - w / 2, 131, w, 2, 'rgba(0,0,0,0.4)')
