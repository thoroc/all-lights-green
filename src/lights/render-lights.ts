import { floorLights } from './floor-lights'

export const renderLights = (box: HTMLElement, lit: number, of: number): void => {
  box.replaceChildren(...floorLights(lit, of))
}
