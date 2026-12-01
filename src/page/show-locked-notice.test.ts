import { describe, expect, it } from 'bun:test'
import { showLockedNotice } from './show-locked-notice'

describe('showLockedNotice', () => {
  const mount = () => {
    document.body.innerHTML = '<p id="flash" hidden></p>'
  }

  it('shows the notice after a redirect from Ground Control', () => {
    mount()
    expect(showLockedNotice(document, '?locked=1')).toBe(true)
    expect(document.getElementById('flash')?.hidden).toBe(false)
  })
  it('leaves it hidden otherwise', () => {
    mount()
    expect(showLockedNotice(document, '?locked=10')).toBe(false)
    expect(document.getElementById('flash')?.hidden).toBe(true)
  })
})
