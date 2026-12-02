import type { Colleague } from '../people'
import { missCount } from './miss-count'

// A colleague's end-of-game line made from their data, as Ground Control's react: the mistakes on their stations (rs)
// put into their line for mistakes (bad, at %), or their line for none (good).
export const reactFromLines = (colleague: Colleague, save: { miss: Record<string, number> }): string => {
  const made = missCount(save.miss, colleague.rs ?? [])
  return made
    ? (colleague.bad ?? '').replace('%', `${made}${made > 1 ? ' mistakes' : ' mistake'}`)
    : (colleague.good ?? '')
}
