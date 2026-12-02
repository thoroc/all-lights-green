// A page built into port/ as the build serves it there, put back as it will be served at the root: without the
// <base href="../"> the build adds, so its relative links and its address resolve as the original's do.
export const pageAtRoot = (page: string): string => page.replace('<head><base href="../">', '<head>')
