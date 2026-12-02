// What a command printed, trimmed, or nothing when it fails: for the release's questions to git and git-cliff.
export const readCommand = (command: string[]): string => {
  const result = Bun.spawnSync(command)
  return result.exitCode === 0 ? result.stdout.toString().trim() : ''
}
