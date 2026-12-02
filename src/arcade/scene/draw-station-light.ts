import { rect } from '../canvas'
import type { View } from '../canvas'

// The light over a station at x: green once done; while its colleague has been met, blinking red on alternate ticks;
// dark until then.
export const drawStationLight = (view: View, x: number, done: boolean, met: boolean): void => {
  const on = !done && met && view.tick % 2 === 1
  if (on) rect(view, x - 7, 50, 14, 11, 'rgba(255,90,90,0.25)')
  if (done) rect(view, x - 7, 50, 14, 11, 'rgba(92,240,138,0.2)')
  rect(view, x - 5, 52, 10, 7, '#0c0919')
  rect(view, x - 4, 53, 8, 5, '#231b45')
  const lamp = done ? '#5cf08a' : !met ? '#4a3d85' : on ? '#ff5a5a' : '#7a2222'
  rect(view, x - 3, 54, 6, 3, lamp)
  rect(view, x - 3, 54, 2, 1, done || on ? '#fff' : '#6a5fa0')
}
