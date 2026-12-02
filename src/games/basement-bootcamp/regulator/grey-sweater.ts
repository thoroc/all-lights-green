// Auditor event 3: the player's sweater greyed, or its colour given back.
export const greySweater = (reg: Record<string, number>): string => {
  reg.top = (reg.top ?? 0) + 1
  return reg.top % 2
    ? 'Sorry, your sweater is too cheerful for a regulated environment. It is grey now. Like mine.'
    : 'On review, the grey was not compliant either. Sorry about that.'
}
