// Auditor event 0: the wall repainted in the next approved colour.
export const repaintWall = (reg: Record<string, number>): string => {
  reg.wall = (reg.wall ?? 0) + 1
  return 'Sorry, but this wall is not an approved colour. I have made it compliant.'
}
