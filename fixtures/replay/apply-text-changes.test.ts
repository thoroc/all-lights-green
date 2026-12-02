import { describe, expect, it } from 'bun:test'
import { applyTextChanges } from './apply-text-changes'

describe('applyTextChanges', () => {
  it("replaces every occurrence of each original's text with the port's, and leaves the rest", () => {
    const page = "<p>old</p><script>say('old'); keep('older')</script>"
    expect(applyTextChanges(page, [['old', 'new one']])).toBe(
      "<p>new one</p><script>say('new one'); keep('new oneer')</script>",
    )
    expect(applyTextChanges(page, [])).toBe(page)
  })
})
