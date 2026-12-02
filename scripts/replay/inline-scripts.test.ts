import { describe, expect, it } from 'bun:test'
import { inlineScripts } from './inline-scripts'

describe('inlineScripts', () => {
  it('puts the text of each local script into the page, where its tag was', () => {
    const page = '<head><script src="gate.js"></script></head><body><script src="ground.js"></script></body>'
    expect(inlineScripts(page, src => `/* ${src} */`)).toBe(
      '<head><script>/* gate.js */</script></head><body><script>/* ground.js */</script></body>',
    )
  })
  it('leaves scripts from other hosts, and scripts already inline, alone', () => {
    const page = '<script src="https://example.test/a.js"></script><script>var a = 1;</script>'
    expect(inlineScripts(page, () => 'never')).toBe(page)
  })
  it('keeps dollar signs in the script as they are', () => {
    expect(inlineScripts('<script src="a.js"></script>', () => "s.replace(/x/, '$&$1')")).toBe(
      "<script>s.replace(/x/, '$&$1')</script>",
    )
  })
})
