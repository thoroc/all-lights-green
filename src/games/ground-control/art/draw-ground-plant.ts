import { outlined, rect, shadow } from '../../../arcade'
import type { View } from '../../../arcade'

// Kevin the plant at px, wherever the auditor last moved it, with its shadow.
export const drawGroundPlant = (view: View, px: number): void => {
  shadow(view, px, 12)
  outlined(view, px - 6, 109, 13, 23, () => {
    rect(view, px - 4, 124, 8, 8, '#c9621e')
    rect(view, px - 5, 123, 10, 2, '#e07a35')
    rect(view, px - 4, 130, 8, 2, '#9a4a14')
    rect(view, px - 1, 112, 2, 12, '#3f8f52')
    rect(view, px - 5, 114, 4, 2, '#5cc070')
    rect(view, px + 1, 110, 5, 2, '#5cc070')
    rect(view, px - 4, 118, 3, 2, '#3f8f52')
    rect(view, px + 2, 117, 4, 2, '#3f8f52')
    rect(view, px + 5, 111, 1, 4, '#5cc070')
  })
}
