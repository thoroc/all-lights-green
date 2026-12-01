// Bundles the page's entry for the browser into main.js, the name index.html loads.
export const bundle = async (entry: string, outDir: string): Promise<void> => {
  const result = await Bun.build({
    entrypoints: [entry],
    outdir: outDir,
    target: 'browser',
    minify: true,
    naming: 'main.js',
  })
  if (!result.success) throw new Error(result.logs.map(log => String(log)).join('\n'))
}
