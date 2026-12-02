import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { talkCamera } from './talk-camera'

describe('talkCamera', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['talkCam'] })
  it.each([
    { x: 54, vw: 320 },
    { x: 414.6, vw: 320 },
    { x: 940, vw: 200 },
  ])("frames the player and whoever they talk to as the original's talkCam does: %o", ({ x, vw }) => {
    original.inside(`S.x = ${x}; VW = ${vw}`)
    expect(talkCamera(x, vw)).toBe(original.exports.talkCam())
  })
})
