---
paths:
  - '**/*.ts'
  - '**/*.tsx'
---

# TypeScript/Bun Standards

Rules that apply to **all** TypeScript/Bun code in this project.

## Rule 1: Arrow Functions Only

Every function must be an arrow function assigned to a `const`.

```ts
// ❌
function parseArgs() { ... }
export default function main() { ... }

// ✅
export const parseArgs = (): Args => { ... }
export const main = async (): Promise<void> => { ... }
```

## Rule 2: One Function Per Module

Each `.ts` file contains exactly **one** function — exported or not. No exceptions.

Helper functions are not a loophole: if you need a helper, extract it to its own file and import it. Types and
interfaces directly associated with the file's function (args, return type, deps) may be co-located. Everything else
must live in its own file:

- ❌ A second function of any kind — extract to its own file
- ❌ An exported constant — move to a dedicated `constants.ts`
- ❌ An exported class (use a function instead per Rule 1)

```ts
// ❌  — two functions in one file (even if one is not exported)
const helper = (x: string) => x.trim()
export const foo = () => helper("  bar  ")

// ❌  — two exported functions in one file
export const foo = () => { ... }
export const bar = () => { ... }

// ✅  — each function in its own file
// helper.ts
export const helper = (x: string) => x.trim()

// foo.ts
import { helper } from "./helper"
export interface FooArgs { id: string }
export type FooDeps = { write?: (s: string) => void }
export const foo = (args: FooArgs, deps: FooDeps = {}): void => { ... }

// bar.ts
export const bar = () => { ... }

// constants.ts  (if the constant must be shared)
export const JOB_QUERY = `fields @message | filter ...`;
```

## Rule 3: Barrel Modules Always

Every directory must have an `index.ts` that re-exports all sibling modules.

```ts
// cli/my-feature/index.ts
export * from './types.ts'
export * from './parse-args.ts'
export * from './fetch-data.ts'
// ...every module in the directory
```

## Rule 4: Unit Test Coverage ≥90% + Test Collocation

- Tests live **beside** the source file: `foo.ts` → `foo.test.ts`
- No separate `__tests__/` folders
- Coverage threshold: 90% (enforced in `bunfig.toml`)

```sh
cli/my-feature/
├── parse-args.ts
├── parse-args.test.ts   ← collocated
├── pool.ts
├── pool.test.ts         ← collocated
└── index.ts             ← barrel
```

Run `bun test --coverage` from within the feature directory to verify.

## Rule 5: Group Modules by Domain

Files within a feature must be placed in domain subdirectories, not flat. Identify the domain first, then create the
subdirectory.

```sh
// ❌  — flat layout
cli/my-feature/
├── auth-header.ts
├── fetch-data.ts
├── format-table.ts
├── format-csv.ts
└── index.ts

// ✅  — domain-grouped
cli/my-feature/
├── api/
│   ├── auth-header.ts
│   ├── fetch-data.ts
│   └── index.ts       ← barrel for this domain
├── output/
│   ├── format-table.ts
│   ├── format-csv.ts
│   └── index.ts       ← barrel for this domain
├── types.ts           ← shared across domains, stays at root
└── index.ts           ← root barrel re-exports via subdirectory barrels
```

Shared types, config, and utilities used across multiple domains stay at the feature root.

## Rule 6: Dependency Injection via Function Parameters

Every I/O boundary must be an injectable parameter with a production default. Do not call `process.argv`, `process.env`,
`console.log`, or external service clients directly inside a function body — pass them in so tests can substitute them
without mocks or a DI framework.

When there are **3 or more injectable dependencies**, group them into a `Deps` interface rather than listing them as
positional parameters. This lets callers override only what they need without filling in every preceding default.

```ts
// ❌ — positional list becomes unwieldy beyond 2-3 deps
export const main = async (
    argv = process.argv.slice(2),
    env = process.env,
    write = console.log,
    runQuery: RunQueryFn = defaultRunQuery,
    poll: PollFn = defaultPoll,
    resolve: ResolveFn = defaultResolve,
): Promise<void> => { … };

// ✅ — argv/env stay positional (always present); deps grouped into an interface
type Deps = {
    write?: (s: string) => void;
    runQuery?: RunQueryFn;
    poll?: PollFn;
    resolve?: ResolveFn;
};

export const main = async (
    argv: string[] = process.argv.slice(2),
    env: NodeJS.ProcessEnv = process.env,
    deps: Deps = {},
): Promise<void> => {
    const {
        write = console.log,
        runQuery = defaultRunQuery,
        poll = defaultPoll,
        resolve = defaultResolve,
    } = deps;
    …
};
```

In tests, pass only what needs to differ:

```ts
// ✅ — no need to fill every positional slot
await main([], {}, { poll: mockPoll })
```

Apply the same pattern to any function that reads `env` or `argv`.

## Rule 7: Luxon for Real Date and Time

Where code works with real date and time (a calendar date, a time window, a duration), use
[Luxon](https://moment.github.io/luxon/) rather than `Date`, `Date.now()` or manual ms arithmetic. Code that ports or
mirrors behaviour built on `Date`, such as the games and their fake clock, keeps `Date` behind a port that tests can
fake: its calls must match the original's.

| Need                               | Luxon API                                       |
| ---------------------------------- | ----------------------------------------------- |
| Current instant                    | `DateTime.now()`                                |
| Parse ISO string                   | `DateTime.fromISO(s, { zone: "utc" })`          |
| Format for filename                | `dt.toFormat("yyyy-MM-dd")`                     |
| Serialize to ISO                   | `dt.toISO()`                                    |
| Convert to epoch seconds (AWS SDK) | `dt.toUnixInteger()`                            |
| Convert to ms                      | `dt.toMillis()`                                 |
| Add/subtract duration              | `dt.plus(dur)` / `dt.minus(dur)`                |
| Parse duration string              | `Duration.fromObject({ hours, minutes, days })` |
| Duration ISO                       | `dur.toISO()` — e.g. `"PT1H30M"`                |

A function that derives anything from "now" takes `now: DateTime` as an injectable parameter, so tests can assert on a
deterministic result.

### Conversion boundary (AWS SDK)

The AWS SDK requires JS `Date` / epoch integers. Convert at the call site only:

```ts
// ✅ — convert only when handing off to AWS
startTime: start.toUnixInteger(),
endTime:   end.toUnixInteger(),
```

## Rule 8: Test-Driven Development (TDD)

**Write the test file before the implementation file. No exceptions.**

The cycle is: Red → Green → Refactor.

1. **Red** — write a failing test that describes the behaviour you need.
2. **Green** — write the minimum implementation to make the test pass.
3. **Refactor** — clean up without breaking the tests.

```sh
# Correct order
touch parse-args.test.ts   # write tests first
touch parse-args.ts        # then implement

# Wrong order
touch parse-args.ts        # implement first → tests become confirmatory, not design-driven
touch parse-args.test.ts
```

### What this means in practice

- Before creating any `.ts` module, create `<module>.test.ts` with at least one failing test.
- Run `bun test <module>.test.ts` to confirm the test fails for the right reason before writing the implementation.
- When adding a feature to an existing module, add the test first, watch it fail, then implement.
- Never write a test purely to hit coverage — tests must specify behaviour.

### Design benefit

TDD forces the public API to be designed before the internals. If the test is awkward to write, the API is wrong — fix
the API, not the test.

## Rule 9: Extension-free Imports

Never include a file extension or an explicit `/index` segment in an import path.

```ts
// ❌
import { foo } from './foo.ts'
import { bar } from './utils/index.ts'
import { baz } from './utils/index'

// ✅
import { foo } from './foo'
import { bar } from './utils'
```

Bun resolves bare module names and directory imports automatically. Extensions tie imports to a specific file format and
add noise to every import line. No linter rule enforces this in the current Biome setup — it is a manual convention.

## Rule 10: Load Environment Variables via dotenvx

Scripts that need `.env` values must call `dotenvx.config({ quiet: true })` as the first statement of `main`. Do not
rely on the caller to prefix the command with `dotenvx run --`.

```ts
// ❌ — requires caller to run: dotenvx run -- bun run main.ts
export const main = async (env = process.env): Promise<void> => {
  const token = env.MY_TOKEN
  // ...
}

// ✅ — self-contained; bun run main.ts works directly
import dotenvx from '@dotenvx/dotenvx'

export const main = async (env = process.env): Promise<void> => {
  dotenvx.config({ quiet: true })
  const token = env.MY_TOKEN
  // ...
}
```

`quiet: true` suppresses the `⟐ injected env…` banner so stdout stays clean for piping. Tests are unaffected because
they pass their own `env` and never depend on `.env` values.

## Rule 11: Zod for Shared Types and Config Schemas

All shared types and config file shapes must be defined as Zod schemas. Do not write plain TypeScript interfaces for
structures that cross a system boundary (config files, API payloads). Derive the
TypeScript type from the schema with `z.infer`.

```ts
// ❌ — plain interface; no runtime validation, no JSON Schema generation
export interface Config {
  baseUrl: string
  projects: string[]
}

// ✅ — Zod schema is the source of truth; type is derived
import { z } from 'zod'

export const ConfigSchema = z.object({
  baseUrl: z.string().url(),
  projects: z.array(z.string()).min(1),
})

export type Config = z.infer<typeof ConfigSchema>
```
