import { describe, expect, it } from 'bun:test'
import { recordingContext } from '../../../fixtures/fakes'
import { roundOnBoth } from '../../../fixtures/games'
import type { RoundOnBoth } from '../../../fixtures/games'
import { setUpCompletions } from '../loop'

describe('renderCert', () => {
  const ids = ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge']
  const every = (value: number) => Object.fromEntries(ids.map(id => [id, value]))
  const crypto = { randomUUID: () => 'participant_002', getRandomValues: (target: Uint8Array) => target }
  const certOnBoth = async (save: object): Promise<RoundOnBoth> => {
    const both = roundOnBoth({ place: 0, save: { screen: 'cert', x: 940, ...save } })
    await Bun.sleep(1)
    setUpCompletions(both.game, { location: { search: '' } } as Window, crypto)
    return both
  }
  it.each([
    { name: '', done: every(100), q: every(1), bonus: 25 },
    { name: 'participant_001', done: every(75), q: { prompt: 1, plan: 1, merge: 1 }, bonus: 0 },
    { name: '', done: every(25), q: {}, bonus: 25 },
  ])("shows the certificate, its controls and notes as the original's: %o", async save => {
    const both = await certOnBoth(save)
    expect(both.port()).toEqual(both.original())
  })
  it('grows the small print and shows Pip peeking with each click, as the original, and hides Pip again', async () => {
    const both = await certOnBoth({ done: every(100) })
    both.port()
    both.original()
    for (const click of [1, 2, 3, 4, 5, 6]) {
      both.inside("document.querySelector('#panel .fine').click()")
      ;(document.querySelector('#panel .fine') as HTMLButtonElement).click()
      const panel = both.inside("document.getElementById('panel').innerHTML") as string
      expect([click, document.getElementById('panel')?.innerHTML]).toEqual([click, panel])
    }
    const hide = both.timers.filter(timer => timer.ms === 4200)
    expect(hide.at(-1)?.cleared.length).toBeGreaterThan(0)
    hide.at(-1)?.run()
    expect(document.querySelector('#panel .peek')?.className).toBe('peek')
  })
  it('puts the name typed on the certificate and saves it, as the original', async () => {
    const both = await certOnBoth({ done: every(100) })
    both.port()
    both.original()
    both.inside(
      "var n = document.getElementById('name'); n.value = '  participant_001 '; n.dispatchEvent(new Event('input'))",
    )
    const name = document.getElementById('name') as HTMLInputElement
    name.value = '  participant_001 '
    name.dispatchEvent(new Event('input'))
    expect([document.querySelector('#cert .who')?.textContent, both.game.save.name]).toEqual(
      JSON.parse(JSON.stringify(both.inside("[document.querySelector('#cert .who').textContent, S.name]"))),
    )
    expect(JSON.parse(both.game.storage.read('basement-bootcamp-v3') ?? '{}').name).toBe('participant_001')
  })
  it('downloads the PNG, or says it could not draw it', async () => {
    const both = await certOnBoth({ done: every(100) })
    both.port()
    const download = () =>
      (
        Array.from(document.querySelectorAll('#panel .go')).find(
          button => button.textContent === 'DOWNLOAD (PNG)',
        ) as HTMLButtonElement
      ).click()
    const make = document.createElement.bind(document)
    const blank = { getContext: () => null }
    document.createElement = ((tag: string) => (tag === 'canvas' ? blank : make(tag))) as typeof document.createElement
    download()
    expect(document.querySelector('#panel .body > p.note')?.textContent).toBe(
      'Could not draw the certificate here. A screenshot works too.',
    )
    const canvas = {
      getContext: () => recordingContext([], 'cert', null),
      toDataURL: () => `data:image/png;base64,${btoa('PNG')}`,
    }
    document.createElement = ((tag: string) => (tag === 'canvas' ? canvas : make(tag))) as typeof document.createElement
    download()
    document.createElement = make
    expect(both.downloads).toEqual(['basement-bootcamp-certificate.png 80,78,71'])
    expect(document.querySelector('#panel .body > p.note')?.textContent).toBe('Saved.')
  })
  it('goes back to the room with its button, and links to the next game', async () => {
    const both = await certOnBoth({ done: every(100) })
    both.port()
    const link = document.querySelector('#panel a.go') as HTMLAnchorElement
    expect([link.getAttribute('href'), link.target, link.rel]).toEqual(['ground-control.html', '_blank', 'noopener'])
    ;(document.querySelector('#panel .row .btn') as HTMLButtonElement).click()
    expect(both.game.save.screen).toBe('room')
  })
})
