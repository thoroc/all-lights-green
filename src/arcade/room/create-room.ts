import type { View } from '../canvas'
import type { RoomState } from './room-state'

// The room as the originals' variables start: Pip at 40 hovering at 70, the player facing right and still, near
// nothing, no keys held, no flash or shake, no intro yet, no auditor.
export const createRoom = (view: View): RoomState => ({
  view,
  ax: 40,
  ay0: 70,
  dir: 1,
  walking: false,
  near: -1,
  target: null,
  auto: null,
  keys: { l: 0, r: 0 },
  flash: 0,
  shake: 0,
  tacc: 0,
  last: 0,
  intro0: 0,
  icam: 0,
  reg: null,
  regNext: 0,
  subTimer: null,
  pipLines: 0,
  propLines: [],
  auditorPokes: 0,
  pipPokes: 0,
  specialUses: 0,
  lastTap: 0,
  talkLines: 0,
  askDone: null,
  fine: 0,
  peekTimer: null,
})
