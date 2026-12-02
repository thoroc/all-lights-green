import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawPersonBody } from './draw-person-body'
import { personLayout } from './person-layout'

describe('drawPersonBody', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['person'] })
  const pal = ['#30265e', '#5cc070', '#3f8f52', '#e8c39e', '#c9c4d6']
  it.each([
    { dr: 1, tick: 0 },
    { dr: -1, tick: 5 },
  ])("draws the original's person with no accessory: %o", ({ dr, tick }) => {
    original.inside(`tick = ${tick}`)
    original.run.canvasLog.length = 0
    original.exports.person(100, 1, dr, true, pal, -1, 0)
    const { view, log } = recordingView()
    view.tick = tick
    drawPersonBody(view, 100, personLayout(100, 1, dr, true, 0), pal)
    expect(log).toEqual(original.run.canvasLog)
  })
})
