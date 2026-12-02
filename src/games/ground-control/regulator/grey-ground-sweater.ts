// Auditor event 4: the player's sweater greyed, or given back its colour.
export const greyGroundSweater = (reg: Record<string, number>): string => {
  reg.top = (reg.top ?? 0) + 1
  return reg.top % 2
    ? 'Sorry, that sweater is too cheerful for a floor with windows. People can see in. It is grey now.'
    : 'On review, the grey was depressing the skyline. Sorry. As you were.'
}
