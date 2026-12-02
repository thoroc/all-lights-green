import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { installLinkDownloads } from './install-link-downloads'

describe('installLinkDownloads', () => {
  it('records a download made with a Blob and a link as the Artifact stub logs one, without navigating', () => {
    const win: any = new Window({ url: 'https://alg.test/game.html' })
    const downloads: string[] = []
    installLinkDownloads(win, downloads)
    const save = (name: string, data: Uint8Array | string) => {
      const link = win.document.createElement('a')
      link.href = win.URL.createObjectURL(new win.Blob([data]))
      link.download = name
      link.click()
      win.URL.revokeObjectURL(link.href)
    }
    save('cert.png', new Uint8Array([137, 80, 78]))
    save('list.csv', 'Name,Score\r\n')
    expect(downloads).toEqual(['cert.png 137,80,78', 'list.csv Name,Score\r\n'])
    expect(win.location.href).toBe('https://alg.test/game.html')
  })
  it('leaves a link without download to click as it would', () => {
    const win: any = new Window({ url: 'https://alg.test/game.html' })
    const downloads: string[] = []
    installLinkDownloads(win, downloads)
    let clicked = 0
    const link = win.document.createElement('a')
    link.addEventListener('click', (event: Event) => {
      clicked += 1
      event.preventDefault()
    })
    link.href = 'other.html'
    link.click()
    expect([clicked, downloads]).toEqual([1, []])
  })
})
