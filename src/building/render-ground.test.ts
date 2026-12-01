import { describe, expect, it } from 'bun:test'
import { renderGround } from './render-ground'

describe('renderGround', () => {
  const mount = () => {
    document.body.innerHTML =
      '<article id="f-ground"></article><div id="l-ground"></div><p id="s-ground"></p><a id="g-ground" href="ground-control.html"></a>'
  }
  const go = () => document.getElementById('g-ground')
  const floor = (done: number, of: number, started = true) => ({
    done: Array.from({ length: done }, (_, i) => `s${i}`),
    of,
    score: 0,
    started,
  })

  it('locks the floor until the basement is complete', () => {
    mount()
    renderGround(document, floor(4, 10), floor(0, 7, false))
    expect([go()?.textContent, go()?.hasAttribute('href'), go()?.getAttribute('aria-disabled')]).toEqual([
      'LOCKED',
      false,
      'true',
    ])
    expect(document.getElementById('s-ground')?.textContent).toBe(
      'Locked. Turn all 10 basement lights green to open the lift (4 of 10 so far).',
    )
  })
  it('opens the lift once the basement is complete', () => {
    mount()
    renderGround(document, floor(10, 10), floor(0, 7, false))
    expect([go()?.textContent, go()?.getAttribute('href'), go()?.hasAttribute('aria-disabled')]).toEqual([
      'TAKE THE LIFT',
      'ground-control.html',
      false,
    ])
  })
  it('sends a returning player back up', () => {
    mount()
    renderGround(document, floor(10, 10), floor(3, 7))
    expect(go()?.textContent).toBe('BACK UP TO GROUND CONTROL')
  })
  it('offers a revisit once Ground Control is complete', () => {
    mount()
    renderGround(document, floor(10, 10), floor(7, 7))
    expect(go()?.textContent).toBe('REVISIT GROUND CONTROL')
  })
})
