// Each function module needs <name>.test.ts in the same folder (CLAUDE.md, "Tests beside the code").
export const missingTests = (modules: string[], exists: (path: string) => boolean): string[] =>
  modules
    .map(module => ({ module, test: module.replace(/\.ts$/, '.test.ts') }))
    .filter(({ test }) => !exists(test))
    .map(({ module, test }) => `${module}: no test beside it (${test.split('/').pop()})`)
