import { readFileSync } from 'node:fs'

// Mounts the body of src/index.html into a test DOM, so scenarios and tests drive the real markup.
export const mountPage = (root: Document): void => {
  const html = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8')
  root.body.innerHTML = html.match(/<body>([\s\S]*)<\/body>/)?.[1] ?? ''
}
