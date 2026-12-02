// A release step: printed, then run, throwing when it fails so the release stops there; on a dry run, only printed.
export const writeCommand = (
  command: string[],
  dryRun: boolean,
  print: (line: string) => void = line => void process.stdout.write(`${line}\n`),
): void => {
  print(`$ ${command.join(' ')}${dryRun ? ' (dry run)' : ''}`)
  if (dryRun) return
  if (Bun.spawnSync(command, { stdout: 'inherit', stderr: 'inherit' }).exitCode !== 0)
    throw new Error(`${command.join(' ')} failed`)
}
