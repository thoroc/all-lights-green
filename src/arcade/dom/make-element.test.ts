import { describe, expect, it } from 'bun:test'
import { makeElement } from './make-element'

describe('makeElement', () => {
  it('makes an element with a class and text, as the original el(tag, cls, text) does', () => {
    expect(makeElement(document, 'p', 'note', 'Hello').outerHTML).toBe('<p class="note">Hello</p>')
  })
  it('leaves out an empty class and missing text, but keeps empty text', () => {
    expect(makeElement(document, 'i', '').outerHTML).toBe('<i></i>')
    expect(makeElement(document, 'b', undefined, '').outerHTML).toBe('<b></b>')
    expect(makeElement(document, 'span', 'st', 0).textContent).toBe('0')
  })
})
