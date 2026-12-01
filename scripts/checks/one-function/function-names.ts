import type { AstNode } from './ast-node'

const NAMED = new Set(['FunctionDeclaration', 'TSDeclareFunction', 'ClassDeclaration'])
const FUNCTION_VALUES = new Set(['ArrowFunctionExpression', 'FunctionExpression', 'ClassExpression'])

export const functionNames = (declaration: AstNode | null): string[] => {
  if (!declaration) return []
  if (NAMED.has(declaration.type)) return [String((declaration['id'] as AstNode | null)?.['name'] ?? 'anonymous')]
  if (declaration.type !== 'VariableDeclaration') return []
  return (declaration['declarations'] as AstNode[])
    .filter(declarator => FUNCTION_VALUES.has((declarator['init'] as AstNode | null)?.type ?? ''))
    .map(declarator => String((declarator['id'] as AstNode)['name']))
}
