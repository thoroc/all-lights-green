import { describe, expect, it } from 'bun:test'
import { pageAtRoot } from './page-at-root'

describe('pageAtRoot', () => {
  it('takes out the base the build adds to a page in port/, so it plays as it will be served at the root', () => {
    expect(pageAtRoot('<html><head><base href="../"><title>t</title></head></html>')).toBe(
      '<html><head><title>t</title></head></html>',
    )
  })
  it('leaves a page without that base alone', () => {
    expect(pageAtRoot('<html><head><base href="/x/"></head></html>')).toBe(
      '<html><head><base href="/x/"></head></html>',
    )
  })
})
