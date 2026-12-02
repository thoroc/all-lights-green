// Where a person's parts go, as the original's person works them out: the feet line y (raised by dy), each leg's
// length (one lifts mid-stride), the arm swing, the boot offsets, and the side of each part for the way they face.
export type PersonLayout = {
  y: number
  l1: number
  l2: number
  sw: number
  bx: number
  toe: number
  backArm: number
  frontArm: number
  hairSide: number
  pupil: number
}

export const personLayout = (x: number, f: number, dr: number, wk: boolean, dy: number | undefined): PersonLayout => {
  const right = dr > 0
  const swing = f ? 1 : -1
  return {
    y: 132 - (dy || 0),
    l1: wk && f ? 8 : 10,
    l2: wk && !f ? 8 : 10,
    sw: wk ? swing : 0,
    bx: right ? -1 : 0,
    toe: right ? 1 : 0,
    backArm: right ? x - 6 : x + 4,
    frontArm: right ? x + 1 : x - 3,
    hairSide: right ? x - 5 : x + 3,
    pupil: right ? x + 2 : x - 3,
  }
}
