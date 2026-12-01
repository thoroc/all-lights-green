import { describe, expect, it } from 'bun:test'
import { el } from './el'

describe('el', () => {
  it('makes an element with classes and text', () => {
    const made = el('p', 'text-dim', 'hello')
    expect([made.tagName, made.className, made.textContent]).toEqual(['P', 'text-dim', 'hello'])
  })
  it('leaves the text empty when none is given', () => expect(el('i', 'light').textContent).toBe(''))
})
