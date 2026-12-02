import { describe, expect, it } from 'bun:test'
import { createGame } from '../game'
import { renderScreen } from './render-screen'

describe('renderScreen', () => {
  const page =
    '<b id="hScore"></b><b id="hJobs"></b><span id="cups"></span><b id="hCof"></b><button id="snd"></button>' +
    '<div class="stage" id="stage"><div id="hint">old</div><div id="sub">old</div><div id="over">old</div>' +
    '<div id="pad"></div><section id="panel">old</section></div>'
  const config = {
    key: 'g',
    jobs: 1,
    startX: 62,
    regExtra: [],
    resetScreens: [],
    stations: [],
    title: { heading: 'GAME', tagline: 'A line.', readme: [] },
  }
  const saved = (screen: string) => ({
    read: () => JSON.stringify({ screen, done: {}, q: {}, met: {} }),
    write: () => undefined,
  })

  it('clears what was shown and draws the title, with the pad hidden and the hint and subtitle empty', () => {
    document.body.innerHTML = page
    renderScreen(createGame({ doc: document, storage: saved('title'), config }))
    expect(document.getElementById('over')?.hidden).toBe(false)
    expect(document.getElementById('over')?.querySelector('h2')?.textContent).toBe('GAME')
    expect(document.getElementById('pad')?.hidden).toBe(true)
    expect(document.getElementById('hint')?.textContent).toBe('')
    expect(document.getElementById('sub')?.textContent).toBe('')
    expect(document.getElementById('stage')?.className).toBe('stage')
    expect(document.getElementById('hJobs')?.textContent).toBe('0/1')
  })
  it('hides the title layer and shows the pad in the room, leaving the hint and subtitle to the room', () => {
    document.body.innerHTML = page
    renderScreen(createGame({ doc: document, storage: saved('room'), config }))
    expect(document.getElementById('over')?.hidden).toBe(true)
    expect(document.getElementById('over')?.innerHTML).toBe('')
    expect(document.getElementById('panel')?.innerHTML).toBe('')
    expect(document.getElementById('pad')?.hidden).toBe(false)
    expect(document.getElementById('hint')?.textContent).toBe('old')
    expect(document.getElementById('sub')?.textContent).toBe('old')
  })
  it('marks the stage modal on the screens that cover the room', () => {
    document.body.innerHTML = page
    renderScreen(createGame({ doc: document, storage: saved('cert'), config }))
    expect(document.getElementById('stage')?.className).toBe('stage modal')
  })
})
