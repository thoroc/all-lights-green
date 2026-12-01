import { CHECKERS } from './checkers'
import type { ModuleKind } from './module-kind'
import type { Summary } from './summary'

export const checkModule = (kind: ModuleKind, summary: Summary): string[] => CHECKERS[kind](summary)
