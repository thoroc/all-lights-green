import { missCount } from '../../../arcade'
import type { Reaction } from '../../../arcade'

// Mhairi at the end: how many goes the two-line message took.
export const mhairiReacts: Reaction = ({ miss }) => {
  const made = missCount(miss, ['label', 'reply'])
  return made
    ? `It took you ${made + 1} goes to write two lines. Welcome to the team.`
    : 'First time. I am forwarding it to everyone as an example. Briefly.'
}
