// What the games need from a store: read a value by key (null when absent), and write one. Either may throw, as a
// blocked or full localStorage does; callers keep the originals' try/catch around them.
export type StoragePort = { read: (key: string) => string | null; write: (key: string, value: string) => void }
