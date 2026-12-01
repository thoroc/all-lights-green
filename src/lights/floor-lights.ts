import { el } from '../dom'

export const floorLights = (lit: number, of: number): HTMLElement[] =>
  Array.from({ length: of }, (_, index) => el('i', index < lit ? 'light on' : 'light'))
