import { describe, expect, it } from 'bun:test'
import { markersMissing } from './markers-missing'

describe('markersMissing', () => {
  const shot = {
    markup: { hint: '<div id="hint">Hello "there"</div>', panel: '' },
    storage: { save: '{"done":{"prompt":100}}' },
    location: '/all-lights-green/index.html?locked=1',
    canvas: { calls: 0, hash: '' },
    sound: ['n1.start(0)'],
    downloads: ['certificate.png data'],
  }
  const played = { name: 'j', steps: [{ label: 'load', shot }] }
  const journey = { name: 'j', page: 'g.html', seed: 1, storage: {}, steps: [] }

  it('finds each marker in the markup, storage, address or downloads of any step', () => {
    const shows = ['Hello "there"', '"prompt":100', '?locked=1', 'certificate.png']
    expect(markersMissing({ ...journey, shows }, played)).toEqual([])
  })
  it('lists the markers that appear nowhere', () => {
    expect(markersMissing({ ...journey, shows: ['Hello', 'Goodbye', 'n1.start'] }, played)).toEqual([
      'Goodbye',
      'n1.start',
    ])
  })
  it('has nothing to miss when a journey names no markers', () => {
    expect(markersMissing(journey, played)).toEqual([])
  })
})
