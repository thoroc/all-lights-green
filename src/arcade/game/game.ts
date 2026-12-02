import type { StationDrawing } from '../art'
import type { Host } from '../host'
import type { Colleague } from '../people'
import type { RoomState } from '../room'
import type { Save, SaveConfig } from '../save'
import type { Station } from '../stations'
import type { StoragePort } from '../storage'

// The title screen's words: the heading, the line under it, and the README window's paragraphs.
export type TitleTexts = { heading: string; tagline: string; readme: { text: string; cls?: string }[] }
// A round of a mini-game in play; only its coffee is read so far.
export type Round = { coffee: number }
// The sound: the audio context, made on the first note, and the music's step.
export type Sound = { context: AudioContext | null; step: number }
// The game context every engine function takes first, in place of the originals' closure variables.
export type Game = {
  doc: Document
  storage: StoragePort
  host: Host
  config: GameConfig
  save: Save
  round: Round | null
  room: RoomState
  sound: Sound
}
// What makes one game different from the other, as data: its save, stations, drawings, colleagues, plant positions,
// Pip's hello, the title screen's words, and its own scenery (backdrop and props) drawn behind the shared layers.
export type GameConfig = SaveConfig & {
  jobs: number
  stations: Station[]
  drawings: StationDrawing[]
  colleagues: Colleague[]
  plants: number[]
  hello: string
  title: TitleTexts
  drawScenery: (game: Game, ts: number) => void
}
