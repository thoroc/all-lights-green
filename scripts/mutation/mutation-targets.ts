export type MutationTargets = { mutate: string[]; tests: string[] }

// What mutation testing covers for a set of changed files: each changed TypeScript module under src/ or scripts/ that
// has its test beside it (barrels, entries and tests themselves are left out), and those tests, which must kill its
// mutants.
export const mutationTargets = (changed: string[], exists: (path: string) => boolean): MutationTargets => {
  const mutate = changed.filter(
    path =>
      /^(src|scripts)\/.*\.ts$/.test(path) &&
      !/(\.test|\/index|\/main)\.ts$/.test(path) &&
      exists(path.replace(/\.ts$/, '.test.ts')),
  )
  return { mutate, tests: mutate.map(path => path.replace(/\.ts$/, '.test.ts')) }
}
