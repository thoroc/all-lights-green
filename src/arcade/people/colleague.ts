// A colleague in the room, as the originals' NPC entries: where they stand, who they are, how they look, and what they
// say: while waiting for an earlier level, on first meeting, when their level is done, when you fail one of their
// jobs, and when idle. Ground Control's also name their stations (rs) and the lines for none or some mistakes. Their
// end-of-game reaction is ported with the colleagues' talk.
export type Colleague = {
  x: number
  name: string
  role: string
  pal: string[]
  acc: number
  wait: string
  intro: string[]
  done: string
  fail: string
  idle: string[]
  rs?: string[]
  bad?: string
  good?: string
}
