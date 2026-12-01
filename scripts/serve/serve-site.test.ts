import { GlobalRegistrator } from '@happy-dom/global-registrator'
import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { serveSite } from './serve-site'

// The unit tests run under happy-dom, whose Response and fetch replace Bun's. A real server needs Bun's own, so this
// file takes happy-dom out for its run and puts it back afterwards.
describe('serveSite', () => {
  const dir = mkdtempSync(join(tmpdir(), 'alg-serve-'))
  writeFileSync(join(dir, 'index.html'), '<h1>lobby</h1>')
  writeFileSync(join(dir, 'ground-control.html'), '<h1>gc</h1>')
  let server: ReturnType<typeof serveSite>
  const url = (path: string) => `http://127.0.0.1:${server.port}${path}`
  beforeAll(async () => {
    await GlobalRegistrator.unregister()
    server = serveSite(dir, 0, '/all-lights-green/')
  })
  afterAll(() => {
    server.stop(true)
    rmSync(dir, { recursive: true, force: true })
    GlobalRegistrator.register({ url: 'http://127.0.0.1:8765/all-lights-green/' })
  })

  it('serves the lobby at the sub-path', async () =>
    expect(await (await fetch(url('/all-lights-green/'))).text()).toBe('<h1>lobby</h1>'))
  it('serves a page under the sub-path, query string and all', async () =>
    expect(await (await fetch(url('/all-lights-green/ground-control.html?x=1'))).text()).toBe('<h1>gc</h1>'))
  it('redirects the bare sub-path to the trailing slash', async () => {
    const response = await fetch(url('/all-lights-green'), { redirect: 'manual' })
    expect([response.status, response.headers.get('location')]).toEqual([301, '/all-lights-green/'])
  })
  it('answers 404 outside the sub-path and for missing files', async () => {
    expect((await fetch(url('/index.html'))).status).toBe(404)
    expect((await fetch(url('/all-lights-green/nope.html'))).status).toBe(404)
  })
  it('refuses to leave the folder', async () =>
    expect((await fetch(url('/all-lights-green/%2e%2e/%2e%2e/etc/hosts'))).status).toBe(404))
})
