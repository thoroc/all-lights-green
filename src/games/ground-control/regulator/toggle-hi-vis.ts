// Auditor event 2: Pip's crew put in high-visibility jackets, or out of them again.
export const toggleHiVis = (reg: Record<string, number>): string => {
  reg.vis = (reg.vis ?? 0) + 1
  return reg.vis % 2
    ? 'Your sub-agents are working at height without hi-vis. I have issued jackets. Sorry.'
    : 'The hi-vis clashed with the brand guidelines. Jackets withdrawn. Sorry about that.'
}
