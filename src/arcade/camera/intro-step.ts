import type { Colleague } from '../people'
import { ROOM_WIDTH } from '../room'

export type IntroStep = { level: number; ended: boolean; icam: number }

// One frame of the intro, as the originals' draw: each colleague in turn for 1.7 seconds from intro0, the camera easing
// an eighth of the way towards them each frame (icam); once past the last colleague the intro has ended (level -1).
export const introStep = (ts: number, intro0: number, icam: number, colleagues: Colleague[], vw: number): IntroStep => {
  const shown = Math.floor((ts - intro0) / 1700)
  if (shown >= colleagues.length) return { level: -1, ended: true, icam }
  const level = Math.max(0, shown)
  const goal = Math.max(0, Math.min(ROOM_WIDTH - vw, (colleagues[level]?.x ?? 0) - vw / 2))
  return { level, ended: false, icam: icam + (goal - icam) * 0.12 }
}
