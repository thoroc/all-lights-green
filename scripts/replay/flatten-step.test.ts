import { describe, expect, it } from 'bun:test'
import { flattenStep } from './flatten-step'

describe('flattenStep', () => {
  it('names each part of a snapshot, one per markup area and storage key', () => {
    const shot = {
      markup: { hint: '<p>a</p>', panel: '' },
      storage: { save: '{}' },
      location: '/g.html',
      canvas: { calls: 2, hash: 'ab' },
      sound: ['n1'],
      downloads: [],
    }
    expect(flattenStep({ label: 'load', shot })).toEqual({
      label: 'load',
      'markup.hint': '<p>a</p>',
      'markup.panel': '',
      'storage.save': '{}',
      location: '/g.html',
      canvas: { calls: 2, hash: 'ab' },
      sound: ['n1'],
      downloads: [],
    })
  })
})
