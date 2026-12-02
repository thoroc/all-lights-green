import type { View } from '../canvas'

// Where the auditor is and what it is doing: walking to its target x (st 0), standing and speaking since t (st 1),
// leaving the way it came (st 2, home is that direction).
export type Auditor = { x: number; home: number; tx: number; st: number; t: number }

// The room's moving parts, in place of the originals' closure variables: the view; Pip's position (ax, ay0); the way
// the player faces and whether they walk; what they are near; where a tap sent them (target) and what to do on
// arrival (auto); the held keys; the red flash and the shake after a mistake; the animation clock (tacc, last); the
// intro's start and camera; the auditor and when it next comes; the timer that clears the subtitle; and how many times Pip has spoken after the
// auditor, the auditor and Pip have been poked, and the special place used, and when the canvas was last tapped; how many idle lines the colleagues have said, and the
// interruption's answer (1 right, 0 wrong, null not yet); how many times the small print was clicked, and the timer
// that hides Pip again.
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
  pipLines: number
  propLines: number[]
  auditorPokes: number
  pipPokes: number
  specialUses: number
  lastTap: number
  talkLines: number
  askDone: number | null
  fine: number
  peekTimer: number | null
}
