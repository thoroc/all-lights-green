import { describe, expect, it } from 'bun:test'
import { byId } from './by-id'

describe('byId', () => {
  it('finds an element by id', () => {
    document.body.innerHTML = '<p id="hint">x</p>'
    expect(byId(document, 'hint').textContent).toBe('x')
  })
  it('throws, naming the id, when the page has no such element', () => {
    document.body.innerHTML = ''
    expect(() => byId(document, 'panel')).toThrow('#panel')
  })
})
