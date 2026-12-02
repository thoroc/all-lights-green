import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { showHint } from './show-hint'

describe('showHint', () => {
  const all = { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 }
  const cases = [
    { screen: 'room', near: -1, done: {}, met: {} },
    { screen: 'room', near: -1, done: {}, met: { 0: 1 } },
    { screen: 'room', near: -2, done: all, met: { 0: 1 } },
    { screen: 'room', near: 200, done: {}, met: {} },
    { screen: 'room', near: 102, done: {}, met: {} },
    { screen: 'room', near: 3, done: {}, met: {} },
    { screen: 'room', near: 10, done: {}, met: {} },
    { screen: 'room', near: 10, done: all, met: {} },
    { screen: 'title', near: 3, done: {}, met: {} },
  ]
  it.each(cases)("writes the hint and enables USE as the original's hint does: %o", ({ screen, near, done, met }) => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['hint'] })
    original.inside(
      `S.screen = '${screen}'; near = ${near}; S.done = ${JSON.stringify(done)}; S.met = ${JSON.stringify(met)}`,
    )
    original.exports.hint()
    const { game } = testGame()
    Object.assign(game.save, { screen, done, met })
    game.room.near = near
    showHint(game)
    expect(document.getElementById('hint')?.outerHTML).toBe(
      original.inside("document.getElementById('hint').outerHTML"),
    )
    expect(document.getElementById('use')?.outerHTML).toBe(original.inside("document.getElementById('use').outerHTML"))
  })
})
