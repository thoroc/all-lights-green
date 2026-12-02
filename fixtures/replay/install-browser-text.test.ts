import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { installBrowserText } from './install-browser-text'

describe('installBrowserText', () => {
  it('writes a number as a browser does, zero included, and null as nothing', () => {
    const win: any = new Window()
    installBrowserText(win)
    const element = win.document.createElement('b')
    element.textContent = 0
    expect(element.outerHTML).toBe('<b>0</b>')
    element.textContent = 25
    expect(element.outerHTML).toBe('<b>25</b>')
    element.textContent = null
    expect(element.outerHTML).toBe('<b></b>')
  })
  it('still reads text as before', () => {
    const win: any = new Window()
    installBrowserText(win)
    const element = win.document.createElement('p')
    element.textContent = 'Hello'
    expect(element.textContent).toBe('Hello')
  })
})
