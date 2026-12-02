// Auditor event 1: the days-since sign reset to zero, or back to four.
export const resetCounter = (reg: Record<string, number>): string => {
  reg.zero = (reg.zero ?? 0) + 1
  return reg.zero % 2
    ? 'That counter is not auditable. I have set it to zero, pending evidence. Sorry.'
    : 'Evidence received for the counter. It is four again. I did not enjoy that.'
}
