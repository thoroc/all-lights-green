import { parseSync } from 'oxc-parser'
import type { AstNode } from './ast-node'
import { classifyStatement } from './classify-statement'
import type { Summary } from './summary'

export const summarise = (path: string, source: string): Summary => {
  const result = parseSync(path, source)
  if (result.errors.length > 0) throw new Error(`${path}: ${result.errors[0]?.message ?? 'parse error'}`)
  const parts = (result.program.body as unknown as AstNode[]).map(classifyStatement)
  const count = (kind: string) => parts.filter(part => part.kind === kind).length
  return {
    exported: [...new Set(parts.flatMap(part => part.exported))],
    local: [...new Set(parts.flatMap(part => part.local))],
    calls: count('call'),
    reExportsOnly: count('reexport') > 0 && count('reexport') === parts.filter(part => part.kind !== 'skip').length,
  }
}
