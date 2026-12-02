import { missCount } from '../../../arcade'
import type { Reaction } from '../../../arcade'

// Bartek at the end: the mistakes made at the plan and the spec.
export const bartekReacts: Reaction = ({ miss }) => {
  const made = missCount(miss, ['plan', 'spec'])
  return made
    ? `${made}${made > 1 ? ' mistakes' : ' mistake'}. I have added an appendix to the spec, about you.`
    : 'Flawless. I have nothing left to laminate but respect.'
}
