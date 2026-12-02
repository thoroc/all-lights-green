import { z } from 'zod'

// A stored save the game will read: any JSON object. Anything else (null, an array, a number, text) starts fresh.
export const storedSave = z.record(z.string(), z.unknown())

// Every screen the engine draws. A game may add screens of its own (its config's screens); a save on any other
// screen goes to the room.
export const engineScreens = ['title', 'room', 'intro', 'talk', 'ask', 'game', 'cert', 'admin']

// The type of each field of a save besides its screen, in a fresh save's order. A map holds numbers by id.
export const saveFields = {
  x: 'number',
  done: 'map',
  q: 'map',
  met: 'map',
  miss: 'map',
  flag: 'map',
  ask: 'map',
  bonus: 'number',
  hi: 'number',
  reg: 'map',
  name: 'text',
  snd: 'flag',
  cur: 'number',
} as const

// How each kind of field is checked. Zod's number takes no infinity and no NaN.
export const fieldTypes = { number: z.number(), text: z.string(), flag: z.boolean() }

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
export type SaveConfig = {
  key: string
  startX: number
  regExtra: string[]
  resetScreens: string[]
  screens?: Record<string, unknown>
}
