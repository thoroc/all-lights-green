import { nextTag, readCommand, writeCommand } from '.'

// `bun scripts/release/main.ts [--publish]`, run with --publish by the Site workflow after a push to main passes every
// gate: when the commits since the latest tag call for a new version (git-cliff, from the conventional commits),
// CHANGELOG.md is written for it and committed to main, the commit tagged, both pushed, and a GitHub release made with
// that version's changes as its notes. Without --publish it only prints the steps (bun keeps --dry-run for itself, so
// publishing is the flag to ask for). The workflow sets the committer and git's credentials; this script touches neither.
const dryRun = !process.argv.includes('--publish')
const latest = readCommand(['git', 'describe', '--tags', '--abbrev=0']) || null
const tag = nextTag(readCommand(['git', 'cliff', '--bumped-version']), latest)
if (!tag) process.stdout.write(`Nothing to release since ${latest ?? 'the start'}.\n`)
else {
  writeCommand(['git', 'cliff', '--tag', tag, '--output', 'CHANGELOG.md'], dryRun)
  writeCommand(['git', 'add', 'CHANGELOG.md'], dryRun)
  writeCommand(['git', 'commit', '--message', `chore(release): ${tag}`], dryRun)
  writeCommand(['git', 'tag', tag], dryRun)
  writeCommand(['git', 'push', 'origin', 'HEAD:main', tag], dryRun)
  const notes = readCommand(['git', 'cliff', '--tag', tag, '--unreleased', '--strip', 'all'])
  writeCommand(['gh', 'release', 'create', tag, '--title', tag, '--notes', notes], dryRun)
}
