import { describe, expect, it } from 'bun:test'
import { floorLights } from './floor-lights'

describe('floorLights', () => {
  it('makes one light per station, the first ones green', () =>
    expect(floorLights(1, 3).map(light => light.className)).toEqual(['light on', 'light', 'light']))
})
