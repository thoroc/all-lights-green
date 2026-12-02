import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { PIP_PARTS } from './pip-parts'

describe('PIP_PARTS', () => {
  it("is the original's PIPR", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['PIPR'] })
    expect(PIP_PARTS).toEqual(JSON.parse(JSON.stringify(exports.PIPR)))
  })
})
