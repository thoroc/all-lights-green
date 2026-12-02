import { outlined, rect, shadow } from '../../../arcade'
import type { View } from '../../../arcade'

// The vending machine, on its shadow: twelve snacks in four colours, a coin slot whose light blinks, a tray.
export const drawVendingMachine = (view: View): void => {
  shadow(view, 800, 26)
  outlined(view, 788, 91, 24, 41, () => {
    rect(view, 789, 92, 22, 40, '#30265e')
    rect(view, 790, 93, 20, 38, '#4a3d85')
    rect(view, 790, 93, 20, 1, '#6a5fa0')
    rect(view, 792, 95, 12, 23, '#0c1838')
    const snacks = ['#ff6fa8', '#ffd447', '#62e0e6', '#5cf08a']
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 3; i++) rect(view, 793 + i * 4, 97 + j * 5, 3, 3, snacks[(i + j) % 4] ?? '')
    rect(view, 806, 96, 3, 9, '#17122b')
    rect(view, 807, 97, 1, 1, view.tick % 2 ? '#5cf08a' : '#1d4a2a')
    rect(view, 792, 121, 12, 6, '#0c0919')
    rect(view, 806, 108, 3, 2, '#ffd447')
  })
}
