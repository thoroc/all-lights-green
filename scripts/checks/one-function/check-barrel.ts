import type { Summary } from './summary'

export const checkBarrel = (summary: Summary): string[] =>
  summary.reExportsOnly ? [] : ['a barrel holds re-exports only']
