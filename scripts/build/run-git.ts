export type Run = (command: string[]) => { exitCode: number; stdout: string }

// A command run to its end, as gitVersion needs it: its exit code and what it printed.
export const runGit: Run = command => {
  const result = Bun.spawnSync(command)
  return { exitCode: result.exitCode, stdout: result.stdout.toString() }
}
