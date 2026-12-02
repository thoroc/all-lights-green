import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderScreen } from './render-screen'

describe('renderScreen', () => {
  const page =
    '<b id="hScore"></b><b id="hJobs"></b><span id="cups"></span><b id="hCof"></b><button id="snd"></button>' +
    '<div class="stage" id="stage"><div id="hint">old</div><div id="sub">old</div><div id="over">old</div>' +
    '<div id="pad"><button id="use"></button></div><section id="panel">old</section></div>'
  const config = { jobs: 1, stations: [], title: { heading: 'GAME', tagline: 'A line.', readme: [] } }
  const showing = (screen: string) => {
    const { game } = testGame({ save: { screen, done: {}, q: {}, met: {} }, config })
    document.body.innerHTML = page
    return game
  }

  it('clears what was shown and draws the title, with the pad hidden and the hint and subtitle empty', () => {
    renderScreen(showing('title'))
    expect(document.getElementById('over')?.hidden).toBe(false)
    expect(document.getElementById('over')?.querySelector('h2')?.textContent).toBe('GAME')
    expect(document.getElementById('pad')?.hidden).toBe(true)
    expect(document.getElementById('hint')?.textContent).toBe('')
    expect(document.getElementById('sub')?.textContent).toBe('')
    expect(document.getElementById('stage')?.className).toBe('stage')
    expect(document.getElementById('hJobs')?.textContent).toBe('0/1')
  })
  it('hides the title layer and shows the pad, the hint line and the jobs in the room, leaving the subtitle', () => {
    renderScreen(showing('room'))
    expect(document.getElementById('over')?.hidden).toBe(true)
    expect(document.getElementById('over')?.innerHTML).toBe('')
    expect(document.querySelector('#panel .bar')?.textContent).toBe('JOBS.TXT')
    expect(document.getElementById('pad')?.hidden).toBe(false)
    expect(document.getElementById('hint')?.textContent).toBe('Tap the room or use the arrows. Start with Agnes.')
    expect(document.getElementById('sub')?.textContent).toBe('old')
  })
  it("draws a screen of the game's own by its name", () => {
    const game = showing('room')
    game.config.screens = { lift: ({ doc }) => void (doc.getElementById('panel')!.textContent = 'LIFT') }
    game.save.screen = 'lift'
    renderScreen(game)
    expect(document.getElementById('panel')?.textContent).toBe('LIFT')
  })
  it('marks the stage modal on the screens that cover the room', () => {
    renderScreen(showing('cert'))
    expect(document.getElementById('stage')?.className).toBe('stage modal')
  })
})
