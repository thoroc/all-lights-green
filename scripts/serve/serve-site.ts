import { existsSync, statSync } from 'node:fs'
import { join, normalize } from 'node:path'

// Serves a built site under a sub-path, the way GitHub Pages serves a project site.
export const serveSite = (dir: string, port: number, base: string) =>
  Bun.serve({
    hostname: '127.0.0.1',
    port,
    fetch: request => {
      const { pathname } = new URL(request.url)
      if (`${pathname}/` === base) return Response.redirect(base, 301)
      if (!pathname.startsWith(base)) return new Response('Not found', { status: 404 })
      const relative = normalize(decodeURIComponent(pathname.slice(base.length)) || 'index.html')
      const file = join(dir, relative)
      if (relative.startsWith('..') || !existsSync(file) || !statSync(file).isFile()) {
        return new Response('Not found', { status: 404 })
      }
      return new Response(Bun.file(file))
    },
  })
