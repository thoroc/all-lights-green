import { z } from 'zod'

// The shape of a saved game. Loose on purpose, for now: it accepts exactly what the originals accept (a save whose
// screen, done, q and met are all present and truthy, with any other fields kept), because the port loads saves as the
// originals do. Tightening it is a follow-up.
const present = z.custom<unknown>(value => Boolean(value))
export const savedGame = z.looseObject({ screen: present, done: present, q: present, met: present })

export type Save = {
  screen: string
  x: number
  done: Record<string, number>
  q: Record<string, number>
  met: Record<string, number>
  miss: Record<string, number>
  flag: Record<string, number>
  ask: Record<string, number>
  bonus: number
  hi: number
  reg: Record<string, number>
  name: string
  snd: boolean
  cur: number
  [field: string]: unknown
}
export type SaveConfig = { key: string; startX: number; regExtra: string[]; resetScreens: string[] }
