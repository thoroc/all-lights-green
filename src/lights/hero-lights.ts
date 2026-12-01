import { el } from '../dom'
import type { Progress } from '../progress'
import { floorLights } from './floor-lights'

// The hero's seventeen lights: the basement's ten, a gap, Ground Control's seven, lit by the player's progress.
export const heroLights = (box: HTMLElement, basement: Progress, ground: Progress): HTMLElement[] => {
  const lower = floorLights(basement.done.length, basement.of)
  const upper = floorLights(ground.done.length, ground.of)
  box.replaceChildren(...lower, el('i', 'w-3.5 flex-none'), ...upper)
  return [...lower, ...upper]
}
