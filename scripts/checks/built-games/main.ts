import { compareGames } from '.'

const problems = await compareGames('vendor/games', 'public')
for (const problem of problems) process.stdout.write(`${problem}\n`)
process.stdout.write(`${problems.length} violations\n`)
process.exitCode = problems.length === 0 ? 0 : 1
