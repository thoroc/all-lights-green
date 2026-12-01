import { mkdirSync, rmSync } from 'node:fs'

export const clean = (dir: string): void => {
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
}
