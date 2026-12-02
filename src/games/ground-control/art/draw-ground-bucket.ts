import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The bucket, with a label while the auditor has put one on.
export const drawGroundBucket = (view: View, label: boolean): void =>
  outlined(view, 683, 121, 14, 11, () => {
    rect(view, 685, 123, 10, 9, '#8d86b3')
    rect(view, 684, 122, 12, 2, '#b0a8d2')
    rect(view, 685, 130, 10, 2, '#6b6394')
    if (!label) return
    rect(view, 686, 126, 8, 4, '#f6eedc')
    rect(view, 687, 127, 6, 1, '#241a47')
  })
