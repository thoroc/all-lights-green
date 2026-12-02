// Auditor event 1: Kevin moved off a fire route, to his next place.
export const movePlant = (reg: Record<string, number>): string => {
  reg.plant = (reg.plant ?? 0) + 1
  return 'Oh, sorry about this. That plant was blocking a fire route. I have moved it. Do not move it back.'
}
