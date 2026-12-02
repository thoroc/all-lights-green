import { describe, expect, it } from 'bun:test'
import { stampVersion } from './stamp-version'

describe('stampVersion', () => {
  it("writes the site's version wherever a page marks it", () => {
    expect(stampVersion('<p>Version __VERSION__</p><i>__VERSION__</i>', 'v0.1.0-3-gabc1234')).toBe(
      '<p>Version v0.1.0-3-gabc1234</p><i>v0.1.0-3-gabc1234</i>',
    )
    expect(stampVersion('<p>no marker</p>', 'v0.1.0')).toBe('<p>no marker</p>')
  })
})
