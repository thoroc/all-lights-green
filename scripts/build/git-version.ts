import { runGit } from './run-git'
import type { Run } from './run-git'

// The site's version, as git describe names the checkout: the latest tag, then how many commits past it and the commit
// if any (v0.1.0-3-gabc1234), or the commit alone before the first tag; dev outside a git checkout.
export const gitVersion = (run: Run = runGit): string => {
  const { exitCode, stdout } = run(['git', 'describe', '--tags', '--always'])
  return exitCode === 0 && stdout.trim() ? stdout.trim() : 'dev'
}
