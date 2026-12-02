import { missCount } from '../../../arcade'
import type { Reaction } from '../../../arcade'

// Callum at the end: the failed merges.
export const callumReacts: Reaction = ({ miss }) => {
  const made = missCount(miss, ['merge'])
  return made
    ? `${made}${made > 1 ? ' failed merges' : ' failed merge'}. The button remembers.`
    : 'Clean on the first press. The button likes you.'
}
