import type { View } from '../canvas'

// Where the auditor is and what it is doing: walking to its target x (st 0), standing and speaking since t (st 1),
// leaving the way it came (st 2, home is that direction).
export type Auditor = { x: number; home: number; tx: number; st: number; t: number }

// The room's moving parts, in place of the originals' closure variables: the view; Pip's position (ax, ay0); the way
// the player faces and whether they walk; what they are near; where a tap sent them (target) and what to do on
// arrival (auto); the held keys; the red flash and the shake after a mistake; the animation clock (tacc, last); the
// intro's start and camera; the auditor and when it next comes; and the timer that clears the subtitle.
export type RoomState = {
  view: View
  ax: number
  ay0: number
  dir: number
  walking: boolean
  near: number
  target: number | null
  auto: number | null
  keys: { l: number; r: number }
  flash: number
  shake: number
  tacc: number
  last: number
  intro0: number
  icam: number
  reg: Auditor | null
  regNext: number
  subTimer: number | null
}
