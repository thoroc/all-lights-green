import { describe, expect, it } from 'bun:test'
import { openWindow } from './open-window'

describe('openWindow', () => {
  it('adds a titled window to the panel and returns its body', () => {
    document.body.innerHTML = '<section id="panel"></section>'
    openWindow(document, 'README.TXT').appendChild(document.createElement('p'))
    expect(document.getElementById('panel')?.innerHTML).toBe(
      '<div class="win"><div class="bar"><span>README.TXT</span></div><div class="body"><p></p></div></div>',
    )
  })
  it('gives a window that can close a close button that calls back', () => {
    document.body.innerHTML = '<section id="panel"></section>'
    let closed = 0
    openWindow(document, 'AGNES.TXT', () => closed++)
    const close = document.querySelector('.bar button') as HTMLButtonElement
    expect(close.outerHTML).toBe('<button type="button" aria-label="Close">[x]</button>')
    close.click()
    expect(closed).toBe(1)
  })
})
