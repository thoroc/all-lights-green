import { rect, sign, text } from '../../../arcade'
import type { View } from '../../../arcade'

// The basement's signs, the first with the auditor's asterisk and its small print while starred, and the cloud: a
// sign over a plug socket.
export const drawSigns = (view: View, starred: boolean): void => {
  sign(view, 14, 22, 92, 26, ['IT IS OK', `TO USE AI${starred ? '*' : ''}`], '#ffd447')
  if (starred) text(view, '*TERMS APPLY', 60, 51, '#8d86b3')
  sign(view, 312, 16, 100, 35, ['DAYS SINCE', 'FORCE PUSH', '0'], '#ff7a6b')
  sign(view, 468, 22, 100, 26, ['IF IN DOUBT', '/CLEAR'], '#62e0e6')
  sign(view, 216, 16, 92, 35, ['FAST TRACK', 'TO THE', 'FUTURE'], '#5cf08a')
  sign(view, 846, 22, 84, 26, ['IS IT', 'LIVE YET?'], '#ffd447')
  sign(view, 604, 80, 48, 26, ['THE', 'CLOUD'], '#f6eedc')
  rect(view, 623, 111, 10, 10, '#0c0919')
  rect(view, 624, 112, 8, 8, '#f6eedc')
  rect(view, 626, 114, 1, 3, '#17122b')
  rect(view, 629, 114, 1, 3, '#17122b')
  rect(view, 627, 106, 2, 6, '#0c0919')
}
