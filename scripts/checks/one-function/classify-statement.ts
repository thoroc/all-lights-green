import type { AstNode } from './ast-node'
import { functionNames } from './function-names'

export type Classified = { kind: 'skip' | 'reexport' | 'call' | 'other'; exported: string[]; local: string[] }

export const classifyStatement = (statement: AstNode): Classified => {
  const none = { exported: [], local: [] }
  if (statement.type === 'ImportDeclaration') return { kind: 'skip', ...none }
  if (
    statement.type === 'ExportAllDeclaration' ||
    (statement.type === 'ExportNamedDeclaration' && statement['source'])
  ) {
    return { kind: 'reexport', ...none }
  }
  if (statement.type === 'ExpressionStatement') return { kind: 'call', ...none }
  if (statement.type === 'ExportDefaultDeclaration') return { kind: 'other', exported: ['default'], local: [] }
  if (statement.type === 'ExportNamedDeclaration') {
    return { kind: 'other', exported: functionNames(statement['declaration'] as AstNode | null), local: [] }
  }
  return { kind: 'other', exported: [], local: functionNames(statement) }
}
