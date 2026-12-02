import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { tickRegulator } from './tick-regulator'

describe('tickRegulator', () => {
  const reg = { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0 }
  const cases = [
    {
      name: 'off the room, an auditor in view',
      screen: 'talk',
      x: 300,
      met: { 0: 1 },
      reg: { x: 330, home: 1, tx: 326, st: 1, t: 0 },
      regNext: 0,
      ts: 5000,
      still: false,
    },
    {
      name: 'in the room, not yet due',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: null,
      regNext: 0,
      ts: 5000,
      still: false,
    },
    {
      name: 'due, but Agnes not met',
      screen: 'room',
      x: 300,
      met: {},
      reg: null,
      regNext: 22000,
      ts: 23000,
      still: false,
    },
    {
      name: 'arriving from the right',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: null,
      regNext: 22000,
      ts: 23000,
      still: false,
    },
    {
      name: 'arriving from the left',
      screen: 'room',
      x: 850,
      met: { 0: 1 },
      reg: null,
      regNext: 22000,
      ts: 23000,
      still: false,
    },
    {
      name: 'arriving with reduced motion',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: null,
      regNext: 22000,
      ts: 23000,
      still: true,
    },
    {
      name: 'walking in',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 476, home: 1, tx: 326, st: 0, t: 0 },
      regNext: 22000,
      ts: 23100,
      still: false,
    },
    {
      name: 'arriving and speaking',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 327, home: 1, tx: 326, st: 0, t: 0 },
      regNext: 22000,
      ts: 25000,
      still: false,
    },
    {
      name: 'still speaking',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 326, home: 1, tx: 326, st: 1, t: 25000 },
      regNext: 22000,
      ts: 29000,
      still: false,
    },
    {
      name: 'done speaking',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 326, home: 1, tx: 326, st: 1, t: 25000 },
      regNext: 22000,
      ts: 29600,
      still: false,
    },
    {
      name: 'leaving',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 400, home: 1, tx: 326, st: 2, t: 25000 },
      regNext: 22000,
      ts: 30000,
      still: false,
    },
    {
      name: 'gone',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 479, home: 1, tx: 326, st: 2, t: 25000 },
      regNext: 22000,
      ts: 32000,
      still: false,
    },
    {
      name: 'gone at once with reduced motion',
      screen: 'room',
      x: 300,
      met: { 0: 1 },
      reg: { x: 326, home: -1, tx: 326, st: 2, t: 25000 },
      regNext: 22000,
      ts: 32000,
      still: true,
    },
  ]
  it.each(cases)(
    "comes, speaks, waits and goes as the original's regTick does: $name",
    ({ screen, x, met, reg: auditor, regNext, ts, still }) => {
      const save = { screen, x, met, done: {}, q: {}, reg: { ...reg }, snd: true }
      const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['regTick'] })
      original.inside(
        `S = ${JSON.stringify(save)}; reg = ${JSON.stringify(auditor)}; regNext = ${regNext}; still = ${still}; cam = 140; VW = 320`,
      )
      original.exports.regTick(ts, 0.05)
      const { game, audioLog, time } = testGame({ save, still })
      Object.assign(game.save, save)
      Object.assign(game.room, { reg: auditor && { ...auditor }, regNext })
      game.room.view.cam = 140
      const next = original.inside('regNext')
      time.random = (next - ts - 45000) / 25000
      tickRegulator(game, ts, 0.05)
      expect(game.room.reg).toEqual(JSON.parse(JSON.stringify(original.inside('reg'))))
      expect(game.room.regNext).toBeCloseTo(next, 6)
      expect(game.save.reg).toEqual(JSON.parse(JSON.stringify(original.inside('S.reg'))))
      expect(document.getElementById('sub')?.innerHTML).toBe(
        original.inside("document.getElementById('sub').innerHTML"),
      )
      expect(
        audioLog.filter(call => call.endsWith('.frequency.value=330') || call.endsWith('.frequency.value=220')),
      ).toEqual(
        original.run.audioLog.filter(
          call => call.endsWith('.frequency.value=330') || call.endsWith('.frequency.value=220'),
        ),
      )
    },
  )
})
