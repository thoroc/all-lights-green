import { parseSync } from 'oxc-parser'
import { dirname, join, normalize } from 'node:path'

type Node = { type: string; source?: { value: string } | null }

export const deepImports = (path: string, source: string, isDirectory: (path: string) => boolean): string[] => {
  const body = parseSync(path, source).program.body as unknown as Node[]
  const folder = dirname(path)
  return body
    .map(statement => statement.source?.value)
    .filter((specifier): specifier is string => typeof specifier === 'string' && specifier.startsWith('.'))
    .filter(specifier => {
      const target = normalize(join(folder, specifier))
      return dirname(target) !== folder && !isDirectory(target) && !target.endsWith('/index')
    })
    .map(specifier => `imports "${specifier}" from inside another folder; import the folder's barrel`)
}
