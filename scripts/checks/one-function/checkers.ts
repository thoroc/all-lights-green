import { checkBarrel } from './check-barrel'
import { checkEntry } from './check-entry'
import { checkFunctionModule } from './check-function-module'
import { checkStep } from './check-step'
import { checkSupport } from './check-support'
import { checkTest } from './check-test'
import type { ModuleKind } from './module-kind'
import type { Summary } from './summary'

// Which rule each kind of module answers to. See CLAUDE.md, "One function per module".
export const CHECKERS: Record<ModuleKind, (summary: Summary) => string[]> = {
  barrel: checkBarrel,
  entry: checkEntry,
  module: checkFunctionModule,
  step: checkStep,
  support: checkSupport,
  test: checkTest,
}
