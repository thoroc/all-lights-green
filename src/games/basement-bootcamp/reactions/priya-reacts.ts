import { missCount } from '../../../arcade'
import type { Reaction } from '../../../arcade'

// Priya at the end: whether the player allowed cat .env, else the mistakes made at her three stations.
export const priyaReacts: Reaction = ({ miss, flag }) => {
  const made = missCount(miss, ['allow', 'data', 'trap'])
  if (flag.env) return 'And I saw you allow cat .env. Your name is on the board now.'
  return made
    ? `${made}${made > 1 ? ' mistakes' : ' mistake'}. Each one is in my report.`
    : 'Zero mistakes. Nobody is that careful. I am now investigating you.'
}
