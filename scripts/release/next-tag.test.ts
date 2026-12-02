import { describe, expect, it } from 'bun:test'
import { nextTag } from './next-tag'

describe('nextTag', () => {
  it("tags git-cliff's next version, with a v, when it differs from the latest tag", () => {
    expect([nextTag('0.1.0', null), nextTag('v0.2.0', 'v0.1.0'), nextTag('v1.0.0', 'v0.9.3')]).toEqual([
      'v0.1.0',
      'v0.2.0',
      'v1.0.0',
    ])
  })
  it('tags nothing when the commits since the latest tag call for no new version', () => {
    expect([nextTag('v0.1.0', 'v0.1.0'), nextTag('0.1.0', 'v0.1.0'), nextTag('', 'v0.1.0')]).toEqual([null, null, null])
  })
})
