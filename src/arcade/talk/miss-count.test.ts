import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { missCount } from './miss-count'

describe('missCount', () => {
  it("adds up the mistakes made at the stations named, as the original's ms", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['ms'] })
    const miss = { prompt: 2, clear: 1, spec: 3 }
    original.inside(`S.miss = ${JSON.stringify(miss)}`)
    expect(missCount(miss, ['prompt', 'clear', 'plan'])).toBe(original.exports.ms('prompt', 'clear', 'plan'))
    expect(missCount({}, ['merge'])).toBe(0)
  })
})
