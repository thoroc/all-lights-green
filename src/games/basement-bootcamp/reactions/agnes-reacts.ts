import { missCount } from '../../../arcade'
import type { Reaction } from '../../../arcade'

// Agnes at the end: the mistakes made at the terminal and the kettle, on her watch.
export const agnesReacts: Reaction = ({ miss }) => {
  const made = missCount(miss, ['prompt', 'clear'])
  return made
    ? `You made ${made}${made > 1 ? ' mistakes' : ' mistake'} on my watch. I have seen worse. I have caused worse.`
    : 'Not one wasted cup. Suspicious.'
}
