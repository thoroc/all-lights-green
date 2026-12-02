import { describe, expect, it } from 'bun:test'
import { runGit } from './run-git'

describe('runGit', () => {
  it('runs a command and gives back its exit code and output', () => {
    expect(runGit(['git', 'rev-parse', '--is-inside-work-tree'])).toEqual({ exitCode: 0, stdout: 'true\n' })
  })
})
