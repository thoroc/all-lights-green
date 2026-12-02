import { describe, expect, it } from 'bun:test'
import { readCommand } from './read-command'

describe('readCommand', () => {
  it('gives back what a command printed, trimmed, or nothing when it fails', () => {
    expect([readCommand(['echo', ' v0.1.0 ']), readCommand(['git', 'no-such-command'])]).toEqual(['v0.1.0', ''])
  })
})
