import type { ModuleKind, Summary } from '../one-function'

export const missingTest = (
  path: string,
  kind: ModuleKind,
  summary: Summary,
  exists: (path: string) => boolean,
): string[] => {
  if (kind !== 'module' || summary.exported.length !== 1) return []
  const test = path.replace(/\.ts$/, '.test.ts')
  return exists(test) ? [] : [`no test beside it (${test.split('/').pop()})`]
}
