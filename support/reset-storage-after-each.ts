import { afterEach } from 'bun:test'

// Every unit test starts with empty storage and an empty page. A test that takes happy-dom out (scripts/serve) has none.
afterEach(() => {
  globalThis.localStorage?.clear()
  if (globalThis.document) globalThis.document.body.innerHTML = ''
})
