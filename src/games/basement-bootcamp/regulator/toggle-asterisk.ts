// Auditor event 2: an asterisk added to the first sign, or taken off again.
export const toggleAsterisk = (reg: Record<string, number>): string => {
  reg.star = 1 - (reg.star ?? 0)
  return reg.star
    ? 'That sign needs an asterisk. And the asterisk needs a footnote. Sorry.'
    : 'Sorry, on review the asterisk was misleading. I have removed it.'
}
