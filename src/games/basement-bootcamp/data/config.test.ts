import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_REACTIONS } from '../reactions'
import { BASEMENT_ASKS } from './asks'
import { basementConfig } from './config'

describe('basementConfig', () => {
  it("holds the original's save key, start, job count and fresh regulator", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['KEY', 'N', 'fresh'] })
    const fresh = exports.fresh()
    expect(basementConfig.key).toBe(exports.KEY)
    expect(basementConfig.jobs).toBe(exports.N)
    expect(basementConfig.startX).toBe(fresh.x)
    expect(Object.keys(fresh.reg)).toEqual([
      'wall',
      'plant',
      'star',
      'top',
      'label',
      'clock',
      'n',
      ...basementConfig.regExtra,
    ])
  })
  it("holds the original's plant positions and Pip's hello", () => {
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    expect(basementConfig.plants).toEqual(JSON.parse(JSON.stringify(inside('PLANTS'))))
    expect(inside("S.hi = 0; hello(); document.getElementById('sub').textContent")).toBe(`PIP${basementConfig.hello}`)
  })
  it("holds the original's interruptions and the colleagues' reactions, in level order", () => {
    expect(basementConfig.asks).toBe(BASEMENT_ASKS)
    expect(basementConfig.reactions).toBe(BASEMENT_REACTIONS)
  })
  it("holds the original's hint line in each place", () => {
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const hintAt = (code: string) =>
      inside(`S.screen = 'room'; ${code}; hint(); document.getElementById('hint').textContent`)
    const all =
      'S.done = { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 }'
    expect(basementConfig.hints).toEqual({
      special: hintAt('near = 200'),
      allGreen: hintAt(`near = -1; ${all}`),
      start: hintAt('near = -1; S.done = {}; S.met = {}'),
      doorOpen: hintAt(`near = 10; ${all}`),
      doorLocked: hintAt('near = 10; S.done = {}'),
    })
  })
})
