import { existsSync } from 'node:fs'
import { functionModules, missingTests } from '.'

// ast-grep lists the function modules (.ast-grep/rules/function-module.yml); each must have a test beside it.
const scan = Bun.spawnSync(['ast-grep', 'scan', '--json=compact', '--filter', '^function-module$'])
const modules = functionModules(scan.stdout.toString())
const problems = missingTests(modules, existsSync)
for (const problem of problems) process.stdout.write(`${problem}\n`)
process.stdout.write(`${modules.length} function modules checked, ${problems.length} without a test\n`)
process.exitCode = scan.exitCode === 0 && problems.length === 0 ? 0 : 1
