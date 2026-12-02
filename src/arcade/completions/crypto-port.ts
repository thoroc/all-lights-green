// What a player id needs from the browser's crypto: a random UUID where the browser has one, random bytes otherwise.
export type CryptoPort = { randomUUID?: () => string; getRandomValues: (target: Uint8Array) => Uint8Array }
