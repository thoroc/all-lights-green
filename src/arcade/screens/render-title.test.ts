import { describe, expect, it } from 'bun:test'
import { createGame } from '../game'
import { renderTitle } from './render-title'

describe('renderTitle', () => {
  const config = {
    key: 'g',
    jobs: 1,
    startX: 62,
    regExtra: [],
    resetScreens: [],
    stations: [{ x: 1, d: 0, name: 'a', id: 'a' }],
    title: { heading: 'GAME', tagline: 'A line.', readme: [{ text: 'One.' }, { text: 'Small print.', cls: 'note' }] },
  }

  it('writes the heading, the line and PRESS START over the scene, and the README in the panel', () => {
    document.body.innerHTML = '<div id="over"></div><section id="panel"></section>'
    const storage = { read: () => null, write: () => undefined }
    renderTitle(createGame({ doc: document, storage, config }))
    expect(document.getElementById('over')?.innerHTML).toBe(
      '<h2>GAME</h2><p>A line.</p><button class="go" type="button">PRESS START</button>',
    )
    expect(document.querySelector('#panel .body')?.innerHTML).toBe('<p>One.</p><p class="note">Small print.</p>')
    expect(document.querySelector('#panel .bar')?.textContent).toBe('README.TXT')
  })
  it('offers to CONTINUE once a station has a score', () => {
    document.body.innerHTML = '<div id="over"></div><section id="panel"></section>'
    const storage = { read: () => '{"screen":"title","done":{"a":0},"q":{},"met":{}}', write: () => undefined }
    renderTitle(createGame({ doc: document, storage, config }))
    expect(document.querySelector('#over .go')?.textContent).toBe('CONTINUE')
  })
})
