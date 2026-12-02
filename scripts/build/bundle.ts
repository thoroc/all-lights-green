export type BundleOptions = { naming?: string; format?: 'esm' | 'iife' }

// Bundles an entry for the browser, minified, into outDir under `naming`: main.js by default, the name the landing
// page's index.html loads. A game is bundled as an iife, a classic script that keeps its names to itself as the
// original's inline script did. A failed build throws.
export const bundle = async (entry: string, outDir: string, options: BundleOptions = {}): Promise<void> => {
  await Bun.build({
    entrypoints: [entry],
    outdir: outDir,
    target: 'browser',
    minify: true,
    naming: options.naming ?? 'main.js',
    format: options.format ?? 'esm',
    throw: true,
  })
}
