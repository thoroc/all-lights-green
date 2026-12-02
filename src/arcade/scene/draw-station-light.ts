import { rect } from '../canvas'
import type { View } from '../canvas'

// How a game's station lamps look: hung on a cable from the ceiling or not, and their glow when lit red and when green.
export type StationLamp = { cable: boolean; lit: string; green: string }

// The light over a station at x, as the originals draw it: green once done; while its colleague has been met,
// blinking red on alternate ticks; dark until then.
export const drawStationLight = (
  view: View,
  x: number,
  { done, met }: { done: boolean; met: boolean },
  lamp: StationLamp,
): void => {
  const on = !done && met && view.tick % 2 === 1
  if (lamp.cable) rect(view, x, 10, 1, 42, '#0c0919')
  if (on) rect(view, x - 7, 50, 14, 11, lamp.lit)
  if (done) rect(view, x - 7, 50, 14, 11, lamp.green)
  rect(view, x - 5, 52, 10, 7, '#0c0919')
  rect(view, x - 4, 53, 8, 5, '#231b45')
  rect(view, x - 3, 54, 6, 3, done ? '#5cf08a' : !met ? '#4a3d85' : on ? '#ff5a5a' : '#7a2222')
  rect(view, x - 3, 54, 2, 1, done || on ? '#fff' : '#6a5fa0')
}
