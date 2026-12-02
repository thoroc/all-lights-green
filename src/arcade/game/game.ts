import type { StationDrawing } from '../art'
import type { Host } from '../host'
import type { Colleague } from '../people'
import type { Prop, RoomState } from '../room'
import type { Save, SaveConfig } from '../save'
import type { Station } from '../stations'
import type { Ask, Reaction } from '../talk'
import type { StoragePort } from '../storage'

// The room's hint line: at the special place, when every light is green, before the first colleague is met, and at the
// way out, open or locked.
export type HintTexts = { special: string; allGreen: string; start: string; doorOpen: string; doorLocked: string }
// The title screen's words: the heading, the line under it, and the README window's paragraphs.
export type TitleTexts = { heading: string; tagline: string; readme: { text: string; cls?: string }[] }
// A round of a mini-game in play: its coffee, and its score once won (null until then).
export type Round = { coffee: number; won?: number | null }
// What the screens' buttons do, set by createGame so the screens need not import the flow: start, back, walk to a
// place, answer an interruption, and back to work after it.
export type Actions = {
  start: () => void
  back: () => void
  walkTo: (place: number) => void
  answer: (pick: number) => void
  backToWork: () => void
}
// The room's jobs window: when every light is green, its button to the way out, and otherwise.
export type RoomTexts = { allGreen: string; goToDoor: string; intro: string }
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
  actions: Actions
}
// What makes one game different from the other, as data: its save, stations, drawings, colleagues, plant positions,
// Pip's hello, the title screen's words, its own scenery (backdrop and props) drawn behind the shared layers, its
// hint line, its special place (the basement's cloud, Ground Control's stairs), its auditor and its music, its props and voices, when
// the interruptions come, its jobs window, the screens Escape leaves, the intro's line, and whether a tap at wx goes to the special place, the interruptions
// from upstairs, and each colleague's end-of-game reaction.
export type GameConfig = SaveConfig & {
  jobs: number
  stations: Station[]
  drawings: StationDrawing[]
  colleagues: Colleague[]
  plants: number[]
  hello: string
  title: TitleTexts
  drawScenery: (game: Game, ts: number) => void
  hints: HintTexts
  nearSpecial: (x: number) => boolean
  useSpecial: (game: Game) => void
  regulatorEvents: ((reg: Record<string, number>) => string)[]
  pipAfterAuditor: string[]
  startMusic: (game: Game) => void
  props: Prop[]
  pipLines: string[]
  auditorTapped: string[]
  askAt: number[]
  roomTexts: RoomTexts
  escapeScreens: string[]
  introText: string
  tapsSpecial?: (wx: number) => boolean
  asks: Ask[]
  reactions: Reaction[]
}
