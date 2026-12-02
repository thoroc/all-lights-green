import { describe, expect, it } from 'bun:test'
import { originalSnippet } from '../../../../fixtures/oracle'
import { GROUND_SKIES } from './ground-skies'

describe('GROUND_SKIES', () => {
  it("are the original's three skies, band for band", () => {
    const line = originalSnippet('ground-control.html', 'SKY = [[', '][sk]')
    expect(GROUND_SKIES).toEqual(JSON.parse(`${line.slice('SKY = '.length)}]`.replace(/'/g, '"')))
  })
})
