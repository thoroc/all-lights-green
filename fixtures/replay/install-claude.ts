export type ClaudeStub = { completionsKey: string; playerKey: string; downloads: string[] }

// The Artifact runtime the originals look for (window.claude.use), behaving the way the port's native features will
// (decisions q1 and q2): records and the player id live in localStorage under the port's keys, editing needs ?admin,
// no names are known, and downloads are logged as "file-name data". Run against an original, it is the specification
// the native port must match. crypto.randomUUID counts up, so ids repeat between runs.
export const installClaude = (win: any, { completionsKey, playerKey, downloads }: ClaudeStub): void => {
  let ids = 0
  win.crypto.randomUUID = () => `00000000-0000-4000-8000-${String(++ids).padStart(12, '0')}`
  const records = (): Record<string, unknown> => JSON.parse(win.localStorage.getItem(completionsKey) ?? '{}')
  const db = {
    doc: (path: string) => {
      const id = path.split('/')[1] ?? ''
      return {
        get: async () => ({ exists: id in records(), data: () => records()[id] }),
        set: async (record: unknown) =>
          win.localStorage.setItem(completionsKey, JSON.stringify({ ...records(), [id]: record })),
      }
    },
    collection: () => ({
      limit: () => ({
        get: async () => ({ docs: Object.entries(records()).map(([id, record]) => ({ id, data: () => record })) }),
      }),
    }),
  }
  const user = {
    id: async () => {
      if (!win.localStorage.getItem(playerKey)) win.localStorage.setItem(playerKey, win.crypto.randomUUID())
      return win.localStorage.getItem(playerKey)
    },
    canEdit: async () => new URLSearchParams(win.location.search).has('admin'),
    profiles: async () => ({}),
  }
  const saver = {
    save: async ({ filename, data }: { filename: string; data: unknown }) =>
      downloads.push(`${filename} ${String(data)}`),
  }
  const offered: Record<string, unknown> = { db, user, downloads: saver }
  win.claude = {
    use: async (name: string) => {
      if (name in offered) return offered[name]
      throw new Error(`no ${name} here`)
    },
  }
}
