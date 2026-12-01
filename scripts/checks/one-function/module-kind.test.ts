import { describe, expect, it } from 'bun:test'
import { moduleKind } from './module-kind'

describe('moduleKind', () => {
  it('reads a test from its suffix', () => expect(moduleKind('src/hero/hero-state.test.ts')).toBe('test'))
  it('reads a barrel from index.ts', () => expect(moduleKind('src/hero/index.ts')).toBe('barrel'))
  it('reads an entry from main.ts', () => expect(moduleKind('scripts/build/main.ts')).toBe('entry'))
  it('reads a step from features/steps', () => expect(moduleKind('features/steps/lift-locked.ts')).toBe('step'))
  it('reads a support module from support/', () => expect(moduleKind('support/register-dom.ts')).toBe('support'))
  it('reads a support module from features/support/', () =>
    expect(moduleKind('features/support/reset-storage.ts')).toBe('support'))
  it('treats anything else as a module', () => expect(moduleKind('src/hero/hero-state.ts')).toBe('module'))
})
