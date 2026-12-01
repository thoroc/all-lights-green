// The files ast-grep's function-module rule lists, from its --json=compact output, each once and sorted.
export const functionModules = (json: string): string[] =>
  [...new Set((JSON.parse(json || '[]') as { file: string }[]).map(match => match.file))].toSorted()
