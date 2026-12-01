import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { installClaude } from './install-claude'

describe('installClaude', () => {
  const setUp = (url = 'https://alg.test/game.html') => {
    const win: any = new Window({ url })
    const downloads: string[] = []
    installClaude(win, { completionsKey: 'game-completions', playerKey: 'player', downloads })
    return { win, downloads }
  }

  it('gives the same player id every time, made once and kept in storage', async () => {
    const { win } = setUp()
    const user = await win.claude.use('user')
    const first = await user.id()
    expect(first).toBe('00000000-0000-4000-8000-000000000001')
    expect(await user.id()).toBe(first)
    expect(win.localStorage.getItem('player')).toBe(first)
  })
  it('lets the player edit only when the address has ?admin', async () => {
    expect(await (await setUp().win.claude.use('user')).canEdit()).toBe(false)
    expect(await (await setUp('https://alg.test/game.html?admin').win.claude.use('user')).canEdit()).toBe(true)
  })
  it('knows no names', async () => {
    expect(await (await setUp().win.claude.use('user')).profiles(['a'])).toEqual({})
  })
  it('stores a completion record by id in storage, and reads it back', async () => {
    const { win } = setUp()
    const db = await win.claude.use('db')
    const ref = db.doc('completions/abc')
    expect((await ref.get()).exists).toBe(false)
    expect((await ref.get()).data()).toBeUndefined()
    await ref.set({ score: 900 })
    expect((await ref.get()).data()).toEqual({ score: 900 })
    expect(JSON.parse(win.localStorage.getItem('game-completions'))).toEqual({ abc: { score: 900 } })
  })
  it('lists every record in the collection', async () => {
    const { win } = setUp()
    const db = await win.claude.use('db')
    await db.doc('completions/a').set({ score: 1 })
    const docs = (await db.collection('completions').limit(1000).get()).docs
    expect(docs.map((doc: any) => [doc.id, doc.data()])).toEqual([['a', { score: 1 }]])
  })
  it('logs each download with its file name and data', async () => {
    const { win, downloads } = setUp()
    await (await win.claude.use('downloads')).save({ filename: 'x.csv', data: 'a,b' })
    expect(downloads).toEqual(['x.csv a,b'])
  })
  it('refuses a capability it does not offer', async () => {
    expect(setUp().win.claude.use('camera')).rejects.toThrow('camera')
  })
})
