import { describe, expect, it } from 'bun:test'
import { renderLights } from './render-lights'

describe('renderLights', () => {
  it('draws one light per station, the first ones green', () => {
    const box = document.createElement('div')
    renderLights(box, 2, 4)
    expect([...box.children].map(light => light.className)).toEqual(['light on', 'light on', 'light', 'light'])
  })
  it('replaces what was there', () => {
    const box = document.createElement('div')
    renderLights(box, 1, 3)
    renderLights(box, 0, 2)
    expect(box.children).toHaveLength(2)
  })
})
