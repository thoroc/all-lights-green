import { rect, sign, text } from '../../../arcade'
import type { View } from '../../../arcade'

// The hanging signs and the clock, as Ground Control's draw, with the auditor's changes: the asterisk and its small
// print, the days-since counter reset to 0*, the clock's hand; then the glow of two screens.
export const drawGroundSigns = (view: View, reg: Record<string, number>): void => {
  ;[90, 354, 582, 900].forEach(hx => {
    rect(view, hx - 30, 10, 1, 8, '#0c0919')
    rect(view, hx + 30, 10, 1, 8, '#0c0919')
  })
  sign(view, 20, 18, 140, 26, ['TRUST THE SYSTEM', `NOT THE VIBES${reg.star ? '*' : ''}`], '#ffd447')
  if (reg.star) {
    rect(view, 52, 45, 76, 9, '#0c0919')
    text(view, '*TERMS APPLY', 90, 46, '#b0a8d2')
  }
  sign(view, 296, 16, 116, 35, ['DAYS SINCE WE', 'READ THE CODE', (reg.zero ?? 0) % 2 ? '0*' : '4'], '#62e0e6')
  sign(view, 520, 18, 124, 26, ['EVIDENCE OR IT', 'DID NOT HAPPEN'], '#5cf08a')
  sign(view, 846, 18, 108, 26, ['CERTIFICATES', 'THIS WAY'], '#ff7a6b')
  rect(view, 194, 23, 12, 16, '#0c0919')
  rect(view, 193, 24, 14, 14, '#0c0919')
  rect(view, 195, 24, 10, 14, '#f6eedc')
  rect(view, 194, 25, 12, 12, '#f6eedc')
  rect(view, 200, 26, 1, 5, '#241a47')
  if ((reg.clock ?? 0) % 2) rect(view, 196, 31, 5, 1, '#241a47')
  else rect(view, 200, 31, 4, 1, '#241a47')
  rect(view, 200, 31, 1, 1, '#ff3b3b')
  rect(view, 165, 80, 50, 34, 'rgba(98,224,230,0.07)')
  rect(view, 534, 60, 52, 40, 'rgba(92,240,138,0.06)')
}
