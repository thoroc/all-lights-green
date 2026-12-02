import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { groundConfig } from './config'

describe('groundConfig', () => {
  const original = () =>
    loadOriginal({ page: 'ground-control.html', names: ['KEY', 'N', 'fresh'], storage: groundLock })
  it("holds the original's save key, start, job count, regulator fields and plant spots", () => {
    const { exports, inside } = original()
    const fresh = exports.fresh()
    expect([groundConfig.key, groundConfig.jobs, groundConfig.startX]).toEqual([exports.KEY, exports.N, fresh.x])
    expect(Object.keys(fresh.reg)).toEqual([
      'wall',
      'plant',
      'star',
      'top',
      'label',
      'clock',
      'n',
      ...groundConfig.regExtra,
    ])
    expect(groundConfig.plants).toEqual(JSON.parse(JSON.stringify(inside('PLANTS'))))
  })
  it("holds the original's hello, hint lines and rank names", () => {
    const { inside } = original()
    expect(inside("S.hi = 0; hello(); document.getElementById('sub').textContent")).toBe(`PIP${groundConfig.hello}`)
    const hintAt = (code: string) =>
      inside(`S.screen = 'room'; ${code}; hint(); document.getElementById('hint').textContent`)
    const all = `S.done = { ${['contract', 'crew', 'second', 'gates', 'evidence', 'morning', 'line'].map(id => `${id}: 1`).join(', ')} }`
    expect(groundConfig.hints).toEqual({
      special: hintAt('near = 200'),
      allGreen: hintAt(`near = -1; ${all}`),
      start: hintAt('near = -1; S.done = {}; S.met = {}'),
      doorOpen: hintAt(`near = 7; ${all}`),
      doorLocked: hintAt('near = 7; S.done = {}'),
    })
    expect([700, 500, 100].map(total => inside(`rankName(${total})`))).toEqual(
      [700, 500, 100].map(total => `Rank: ${groundConfig.ranks.find(([at]) => total >= at)?.[1]}`),
    )
  })
})
