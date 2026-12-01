import { describe, expect, it } from 'bun:test'
import { recordingAudio } from './recording-audio'

type Context = Record<string, any>

describe('recordingAudio', () => {
  it('builds a context with new, suspended until resumed', async () => {
    const Audio = recordingAudio([], () => 0)
    const ac: Context = new Audio()
    expect(ac.state).toBe('suspended')
    await ac.resume()
    expect(ac.state).toBe('running')
  })
  it('reports the clock in seconds and a fixed sample rate', () => {
    let ms = 1500
    const ac: Context = new (recordingAudio([], () => ms))()
    expect(ac.currentTime).toBe(1.5)
    ms = 2000
    expect(ac.currentTime).toBe(2)
    expect(ac.sampleRate).toBe(48000)
  })
  it('records the calls and settings that make a sound, node by node', () => {
    const log: string[] = []
    const ac: Context = new (recordingAudio(log, () => 0))()
    const osc = ac.createOscillator()
    osc.type = 'square'
    osc.frequency.value = 440
    osc.connect(ac.destination)
    osc.start(0.25)
    expect(log).toEqual([
      'ac.createOscillator()',
      'n1.type=square',
      'n1.frequency.value=440',
      'n1.connect(ac.destination)',
      'n1.start(0.25)',
    ])
    expect(osc.type).toBe('square')
  })
  it('is not a thenable, so awaiting a node returns it at once', async () => {
    const ac: Context = new (recordingAudio([], () => 0))()
    const gain = ac.createGain()
    expect(await gain).toBe(gain)
  })
  it('gives a buffer with channel data of the asked length', () => {
    const ac: Context = new (recordingAudio([], () => 0))()
    expect(ac.createBuffer(1, 10, 48000).getChannelData(0)).toHaveLength(10)
  })
})
