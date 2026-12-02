import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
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
})
