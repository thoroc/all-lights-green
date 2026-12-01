import { existsSync, readFileSync } from 'node:fs'
import { listSources, runChecks } from '.'

const roots = process.argv.slice(2)
const paths = await listSources(roots, process.cwd())
const files = paths.map(path => ({ path, source: readFileSync(path, 'utf8') }))
const problems = runChecks(files, { exists: existsSync })
for (const problem of problems) process.stdout.write(`${problem}\n`)
process.stdout.write(`${paths.length} files checked, ${problems.length} violations\n`)
process.exitCode = problems.length === 0 ? 0 : 1
