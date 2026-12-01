// Bundles the page's entry for the browser into main.js, the name index.html loads. A failed build throws.
export const bundle = async (entry: string, outDir: string): Promise<void> => {
  await Bun.build({
    entrypoints: [entry],
    outdir: outDir,
    target: 'browser',
    minify: true,
    naming: 'main.js',
    throw: true,
  })
}
