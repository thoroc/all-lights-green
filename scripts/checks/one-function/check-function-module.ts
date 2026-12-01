import type { Summary } from './summary'

export const checkFunctionModule = (summary: Summary): string[] => {
  const names = [...summary.exported, ...summary.local]
  const problems: string[] = []
  if (names.length > 1) problems.push(`${names.length} functions (${names.join(', ')}); one function per module`)
  if (names.length === 1 && summary.local.length === 1) problems.push(`function ${names[0]} is not exported`)
  if (summary.calls > 0) {
    problems.push(`${summary.calls} top-level call; only entry, step and support modules may call at the top level`)
  }
  return problems
}
