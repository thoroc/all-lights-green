import { describe, expect, it } from 'bun:test'
import { gitVersion } from './git-version'

describe('gitVersion', () => {
  it('names the build by git describe: the tag, how many commits past it, and the commit', () => {
    const asked: string[][] = []
    const version = gitVersion(command => {
      asked.push(command)
      return { exitCode: 0, stdout: 'v0.1.0-3-gabc1234\n' }
    })
    expect([version, asked]).toEqual(['v0.1.0-3-gabc1234', [['git', 'describe', '--tags', '--always']]])
  })
  it('falls back to dev outside a git checkout', () => {
    expect(gitVersion(() => ({ exitCode: 128, stdout: '' }))).toBe('dev')
  })
  it('reads the real checkout by default', () => {
    expect(gitVersion()).toMatch(/^(v\d+\.\d+\.\d+|[0-9a-f]{7,})/)
  })
})
