import { describe, expect, it } from 'bun:test'
import { createGame } from '../game'
import { renderHud } from './render-hud'

describe('renderHud', () => {
  const hud =
    '<b id="hScore"></b><b id="hJobs"></b><span id="cups"></span><b id="hCof"></b><button id="snd" aria-pressed="false">Sound off</button>'
  const config = {
    key: 'g',
    jobs: 10,
    startX: 62,
    regExtra: [],
    resetScreens: [],
    stations: [
      { x: 1, d: 0, name: 'a', id: 'a' },
      { x: 2, d: 0, name: 'b', id: 'b' },
    ],
    title: { heading: 'G', tagline: 't', readme: [] },
  }
  const saved = (save: object) => ({ read: () => JSON.stringify(save), write: () => undefined })

  it('shows the score, the jobs done, three full cups and the sound state', () => {
    document.body.innerHTML = hud
    const game = createGame({
      doc: document,
      storage: saved({ screen: 'room', done: { a: 90 }, q: {}, met: {}, bonus: 25, snd: true }),
      config,
    })
    renderHud(game)
    expect(document.body.innerHTML).toBe(
      '<b id="hScore">115</b><b id="hJobs">1/10</b><span id="cups"><i></i><i></i><i></i></span><b id="hCof">3 of 3</b>' +
        '<button id="snd" aria-pressed="true">Sound on</button>',
    )
  })
  it("shows the round's coffee, the empty cups turned off", () => {
    document.body.innerHTML = hud
    const game = createGame({ doc: document, storage: saved({ screen: 'room', done: {}, q: {}, met: {} }), config })
    renderHud({ ...game, round: { coffee: 1 } })
    expect(document.getElementById('cups')?.innerHTML).toBe('<i></i><i class="off"></i><i class="off"></i>')
    expect(document.getElementById('hCof')?.textContent).toBe('1 of 3')
    expect(document.getElementById('snd')?.outerHTML).toBe('<button id="snd" aria-pressed="false">Sound off</button>')
  })
})
