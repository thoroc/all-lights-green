// Auditor event 3: Kevin the plant moved to its next spot.
export const moveGroundPlant = (reg: Record<string, number>): string => {
  reg.plant = (reg.plant ?? 0) + 1
  return 'Sorry about this, but that plant was enjoying an unapproved view. I have moved it.'
}
