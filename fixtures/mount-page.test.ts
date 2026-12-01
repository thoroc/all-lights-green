import { describe, expect, it } from 'bun:test'
import { mountPage } from './mount-page'

describe('mountPage', () => {
  it("puts the landing page's body into the document", () => {
    mountPage(document)
    expect(document.getElementById('hero-go')).not.toBeNull()
    expect(document.getElementById('crew-list')).not.toBeNull()
  })
})
