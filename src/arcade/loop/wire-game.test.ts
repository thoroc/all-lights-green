import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { wireGame } from './wire-game'

describe('wireGame', () => {
  it('starts the music first, then renders, fits and asks for the first frame', () => {
    const { game, timers, frames } = testGame({ save: { screen: 'room', x: 300, done: {}, q: {}, met: {} } })
    wireGame(game, window)
    expect(timers.map(timer => [timer.ms, timer.every])).toEqual([[150, true]])
    expect(document.querySelector('#panel .bar')?.textContent).toBe('JOBS.TXT')
    expect(frames).toHaveLength(1)
    frames[0]?.(16)
    expect(frames).toHaveLength(2)
  })
  it('walks by keys and pad, uses what is near, taps the canvas, restarts and toggles sound', () => {
    const { game, time } = testGame({ save: { screen: 'room', x: 628, done: {}, q: {}, met: {}, snd: false } })
    wireGame(game, window)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    expect(game.room.keys.r).toBe(1)
    document.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight', bubbles: true }))
    game.room.keys.l = 1
    window.dispatchEvent(new Event('blur'))
    expect(game.room.keys).toEqual({ l: 0, r: 0 })
    document.getElementById('right')?.dispatchEvent(new Event('pointerdown', { cancelable: true }))
    expect(game.room.keys.r).toBe(1)
    document.getElementById('right')?.dispatchEvent(new Event('pointerup'))
    game.room.near = 200
    ;(document.getElementById('use') as HTMLButtonElement).disabled = false
    document.getElementById('use')?.click()
    expect(game.room.specialUses).toBe(1)
    const canvas = game.room.view.main.canvas
    canvas.dispatchEvent(new MouseEvent('pointerdown', { clientX: 500, clientY: 260 }))
    expect(game.room.target).not.toBeNull()
    game.room.target = null
    canvas.dispatchEvent(new MouseEvent('click', { clientX: 500, clientY: 260 }))
    expect(game.room.target).toBeNull()
    time.now = 900
    canvas.dispatchEvent(new MouseEvent('click', { clientX: 500, clientY: 260 }))
    expect(game.room.target).not.toBeNull()
    document.getElementById('snd')?.click()
    expect(game.save.snd).toBe(true)
    document.dispatchEvent(new Event('pointerdown'))
    window.dispatchEvent(new Event('resize'))
    document.getElementById('restart')?.click()
    expect([game.save.screen, game.save.snd]).toEqual(['title', true])
  })
})
