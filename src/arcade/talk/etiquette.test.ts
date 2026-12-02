import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { ETIQUETTE } from './etiquette'

describe('ETIQUETTE', () => {
  it("is the original's four etiquette points", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['ET'] })
    expect(ETIQUETTE).toEqual(JSON.parse(JSON.stringify(exports.ET)))
  })
})
