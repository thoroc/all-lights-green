export type ModuleKind = 'test' | 'barrel' | 'entry' | 'step' | 'support' | 'module'

export const moduleKind = (path: string): ModuleKind => {
  const name = path.split('/').pop() ?? path
  if (name.endsWith('.test.ts')) return 'test'
  if (name === 'index.ts') return 'barrel'
  if (name === 'main.ts') return 'entry'
  if (path.includes('features/steps/')) return 'step'
  if (path.startsWith('support/') || path.includes('/support/')) return 'support'
  return 'module'
}
