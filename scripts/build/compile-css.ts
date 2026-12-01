// Compiles the Tailwind stylesheet with the Tailwind CLI, minified.
export const compileCss = async (input: string, output: string): Promise<void> => {
  const run = Bun.spawn(['bunx', '@tailwindcss/cli', '--input', input, '--output', output, '--minify'], {
    stdout: 'ignore',
    stderr: 'pipe',
  })
  if ((await run.exited) !== 0) throw new Error(`Tailwind failed: ${await new Response(run.stderr).text()}`)
}
