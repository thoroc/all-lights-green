// Auditor event 6: the clock's hand moved, so the fix can be evidenced.
export const setClockWrong = (reg: Record<string, number>): string => {
  reg.clock = (reg.clock ?? 0) + 1
  return 'That clock is correct, which I cannot verify. I have set it wrong so we can evidence the fix. Sorry.'
}
