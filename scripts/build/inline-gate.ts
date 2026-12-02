import { existsSync } from 'node:fs'
import { join } from 'node:path'

// A game's page with its gate (gate/main.ts in its folder, as Ground Control has) bundled as a classic script and put
// in place of the page's <script src="<page>-gate.js"> in its head, so it runs before anything renders and cannot
// fail open by not loading. A page without a gate comes back as it is.
export const inlineGate = async (folder: string, page: string, html: string): Promise<string> => {
  const entry = join(folder, 'gate', 'main.ts')
  if (!existsSync(entry)) return html
  const built = await Bun.build({ entrypoints: [entry], format: 'iife', target: 'browser', minify: true })
  const [output] = built.outputs
  if (!built.success || !output) throw new Error(`could not bundle ${entry}`)
  const code = (await output.text()).trim()
  return html.replace(`<script src="${page}-gate.js"></script>`, () => `<script>${code}</script>`)
}
