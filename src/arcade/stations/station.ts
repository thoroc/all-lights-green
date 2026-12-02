// A pick item: its text (null for a context line), whether it should be picked, why not, and a prefix or context line.
export type PickItem = [string | null, number, string?, string?]
// A sort card: its text, the right side (0 left, 1 right), why, and an optional line above it.
export type SortCard = [string, number, string, string?]
// A Claude Code tip: the command or syntax, then what it does.
export type Tip = [string, string]

// One place in a room: a station with its mini-game, or the way out (`door`). Fields follow the originals' ST lists.
export type Station = {
  x: number
  d: number
  name: string
  door?: boolean
  lv?: number
  id?: string
  tag?: string
  kind?: 'pick' | 'sort' | 'order'
  skin?: string
  verb?: string
  go?: string
  brief?: string
  items?: PickItem[]
  cards?: SortCard[]
  steps?: string[]
  left?: string
  right?: string
  et?: number
  lesson?: string
  quest?: string
  tips?: Tip[]
}
