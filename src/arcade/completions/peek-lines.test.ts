import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { PEEK_LINES } from './peek-lines'

describe('PEEK_LINES', () => {
  it.each(['basement-bootcamp.html', 'ground-control.html'])("are the original's lines in %s", page => {
    expect(PEEK_LINES).toEqual(JSON.parse(JSON.stringify(loadOriginal({ page, names: [] }).inside('PEEK'))))
  })
})
