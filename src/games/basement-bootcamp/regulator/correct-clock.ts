// Auditor event 5: the stopped clock's hand moved, and documented.
export const correctClock = (reg: Record<string, number>): string => {
  reg.clock = (reg.clock ?? 0) + 1
  return 'That clock was wrong. I have corrected it. It is still wrong, but now it is documented. Sorry.'
}
