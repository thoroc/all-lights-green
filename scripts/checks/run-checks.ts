import { deepImports } from './barrel-imports'
import { checkModule, moduleKind, summarise } from './one-function'
import { missingTest } from './test-beside'

export type SourceFile = { path: string; source: string }
export type FileSystem = { exists: (path: string) => boolean; isDirectory: (path: string) => boolean }

export const runChecks = (files: SourceFile[], fs: FileSystem): string[] =>
  files.flatMap(({ path, source }) => {
    try {
      const kind = moduleKind(path)
      const summary = summarise(path, source)
      return [
        ...checkModule(kind, summary),
        ...deepImports(path, source, fs.isDirectory),
        ...missingTest(path, kind, summary, fs.exists),
      ].map(problem => `${path}: ${problem}`)
    } catch (error) {
      return [`${path}: ${error instanceof Error ? error.message : String(error)}`]
    }
  })
