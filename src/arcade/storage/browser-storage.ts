import type { StoragePort } from './storage-port'

// The window's localStorage as a storage port. It is reached on each call, not up front, so a store the browser blocks
// throws inside the caller's try, where the originals expect it.
export const browserStorage = (win: Window): StoragePort => ({
  read: key => win.localStorage.getItem(key),
  write: (key, value) => win.localStorage.setItem(key, value),
})
