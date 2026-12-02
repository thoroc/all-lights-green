import type { Game } from '../game'
import { writeSave } from './write-save'

// The originals' save(): the game's save written under its key. The result says whether it was saved.
export const saveGame = ({ storage, config, save }: Game): boolean => writeSave(storage, config.key, save)
