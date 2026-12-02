import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderTitle } from './render-title'

describe('renderTitle', () => {
  const config = {
    jobs: 1,
    stations: [{ x: 1, d: 0, name: 'a', id: 'a' }],
    title: { heading: 'GAME', tagline: 'A line.', readme: [{ text: 'One.' }, { text: 'Small print.', cls: 'note' }] },
  }

  it('writes the heading, the line and PRESS START over the scene, and the README in the panel', () => {
    const { game } = testGame({ config })
    document.body.innerHTML = '<div id="over"></div><section id="panel"></section>'
    renderTitle(game)
    expect(document.getElementById('over')?.innerHTML).toBe(
      '<h2>GAME</h2><p>A line.</p><button class="go" type="button">PRESS START</button>',
    )
    expect(document.querySelector('#panel .body')?.innerHTML).toBe('<p>One.</p><p class="note">Small print.</p>')
    expect(document.querySelector('#panel .bar')?.textContent).toBe('README.TXT')
    ;(document.querySelector('#over .go') as HTMLButtonElement).click()
    expect(game.save.screen).toBe('intro')
  })
  it('writes a README line with a link in it, opening in a new tab', () => {
    const link = { text: 'the basement', href: 'basement-bootcamp.html', after: '.' }
    const { game } = testGame({
      config: { ...config, title: { ...config.title, readme: [{ text: 'Start in ', cls: 'note', link }] } },
    })
    document.body.innerHTML = '<div id="over"></div><section id="panel"></section>'
    renderTitle(game)
    expect(document.querySelector('#panel .body')?.innerHTML).toBe(
      '<p class="note">Start in <a href="basement-bootcamp.html" target="_blank" rel="noopener">the basement</a>.</p>',
    )
  })
  it('offers to CONTINUE once a station has a score', () => {
    const { game } = testGame({ save: { screen: 'title', done: { a: 0 }, q: {}, met: {} }, config })
    document.body.innerHTML = '<div id="over"></div><section id="panel"></section>'
    renderTitle(game)
    expect(document.querySelector('#over .go')?.textContent).toBe('CONTINUE')
  })
})
