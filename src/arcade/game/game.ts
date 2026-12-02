import type { StationDrawing } from '../art'
import type { View } from '../canvas'
import type { Host } from '../host'
import type { Completion } from '../completions'
import type { Colleague } from '../people'
import type { Prop, RoomState } from '../room'
import type { StationLamp } from '../scene'
import type { Round } from '../round'
import type { Save, SaveConfig } from '../save'
import type { Station } from '../stations'
import type { Ask, Reaction } from '../talk'
import type { StoragePort } from '../storage'

// The room's hint line: at the special place, when every light is green, before the first colleague is met, and at the
// way out, open or locked.
export type HintTexts = { special: string; allGreen: string; start: string; doorOpen: string; doorLocked: string }
// The title screen's words: the heading, the line under it, and the README window's paragraphs, one with a link in it
// where a game has one.
export type TitleTexts = {
  heading: string
  tagline: string
  readme: { text: string; cls?: string; link?: { text: string; href: string; after: string } }[]
}
// What the screens' buttons do, set by createGame so the screens need not import the flow: start, back, walk to a
// place, answer an interruption, back to work after it, and the mini-games' own.
export type Actions = {
  start: () => void
  back: () => void
  walkTo: (place: number) => void
  answer: (pick: number) => void
  backToWork: () => void
  play: PlayActions
}
// What the mini-games' buttons and keys do: pick or unpick an item, check the picks, take a step, start the sort game,
// answer a card (0 left, 1 right), the next card, start the round again, and tick the side quest.
export type PlayActions = {
  toggle: (item: number) => void
  check: () => void
  step: (step: number) => void
  begin: () => void
  choose: (side: number) => void
  next: () => void
  retry: () => void
  quest: (done: boolean) => void
}
// A round's words that differ between the games: out of coffee (heading, text, retry and back buttons), the result's
// back button, and the line after the last job.
export type RoundTexts = {
  outHeading: string
  outText: string
  retry: string
  outBack: string
  resultBack: string
  lastJob: string
}
// The room's jobs window: when every light is green, its button to the way out, and otherwise.
export type RoomTexts = { allGreen: string; goToDoor: string; intro: string }
// The sound: the audio context, made on the first note, the music's step, and the noise buffer (made once, for drums).
export type Sound = { context: AudioContext | null; step: number; noise: AudioBuffer | null }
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
  completion: Completion
}
// What makes one game different from the other, as data: its save, stations, drawings, colleagues, plant positions,
// Pip's hello, the title screen's words, its own scenery (backdrop and props) drawn behind the shared layers, its
// hint line, its special place (the basement's cloud, Ground Control's stairs), its auditor and its music, its props and voices, when
// the interruptions come, its jobs window, the screens Escape leaves, the intro's line, and whether a tap at wx goes to the special place, the interruptions
// from upstairs, each colleague's end-of-game reaction, a round's own words, the
// page's name (for its completion records and downloads), the ranks by total score, highest first, the certificate's words, what the way out opens,
// the light from the ceiling, and where a game has them: its special place's spot, screens of its own by name, and a
// crew drawn between Pip's shadow and Pip, and how its station lamps look.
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
  roundTexts: RoundTexts
  page: string
  ranks: [number, string][]
  cert: CertTexts
  openDoor: (game: Game) => void
  drawLight: (view: View) => void
  specialSpot?: number
  screens?: Record<string, (game: Game) => void>
  drawCrew?: (game: Game, ts: number) => void
  stationLamp: StationLamp
}
// The certificate's words: the game's name and the heading (both also on the PNG), what was cleared, the back button,
// the link to the next game if there is one, and the small print.
export type CertTexts = {
  title: string
  heading: string
  cleared: string
  back: string
  next?: { text: string; href: string }
  fine: string
}
