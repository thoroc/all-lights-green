# All Lights Green

A retro training game for working with Claude Code: a landing page and two single-file games, built into `./public` and
served as a static site.

## Commands

Run everything through mise. `mise install` installs the pinned tools and the git hooks.

| Command | What it does |
| --- | --- |
| `mise run install` | Install the bun packages from `bun.lock` |
| `mise run test` | Unit tests (`bun test`) |
| `mise run bdd` | Gherkin scenarios in `features/`, run by Cucumber under bun |
| `mise run typecheck` | `tsc --noEmit`, strict |
| `mise run rules` | ast-grep rule tests and scan (one function per module), and the test-beside check |
| `mise run lint` | oxfmt, oxlint, bonsai-lint, agnix, rumdl, actionlint |
| `mise run check` | Every gate above; the git hook and CI run the same set |
| `mise run build` | Build the site into `./public` |
| `mise run serve` | Build, then serve `./public` at `http://127.0.0.1:8765/all-lights-green/` |
| `mise run verify-build` | Build, check each vendored game in `public/` is byte-identical to `vendor/games/`, then replay every journey |

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/` | The landing page: `index.html`, `styles.css` (Tailwind), `main.ts`, and one folder per concern, each with a barrel |
| `features/` | `lobby.feature`, its step modules in `steps/`, and its Cucumber hooks in `support/` |
| `fixtures/` | Helpers the tests and scenarios share: mount the real page, seed a save |
| `support/` | The DOM and storage reset for `bun test` |
| `rules/`, `rule-utils/`, `rule-tests/` | ast-grep rules for one function per module, with their tests (`sgconfig.yml`) |
| `scripts/arch/` | The ArchUnitTS test for barrel imports |
| `scripts/checks/` | The test-beside check, the one rule no existing tool covers |
| `scripts/build/`, `scripts/serve/` | The build into `public/`, and a server for it under `/all-lights-green/` |
| `vendor/games/` | Ground Control, byte-identical until its port replaces it (see below) |

## Rules

These hold everywhere under `src/`, `scripts/`, `features/`, `fixtures/` and `support/`. Each names the tool that
enforces it; every one runs in the pre-commit hook, `mise run check` and CI.

| Rule | Enforced by |
| --- | --- |
| One function per module, by kind | ast-grep, one rule per kind in `rules/` (`ast-grep scan`), with rule tests in `rule-tests/` |
| Barrels | ArchUnitTS, `scripts/arch/barrels.test.ts`, run by `bun test` |
| A test beside each function module | `scripts/checks/main.ts`: ast-grep lists the function modules, the check looks for each `<name>.test.ts` |
| Every line and function tested | bun coverage threshold, 100% per file (`bunfig.toml`) |
| Tests written first | Not machine-checked: a written rule |
| Behaviour as scenarios | Cucumber `--strict` fails on an undefined step; which behaviour gets a scenario is a written rule |
| Pure first, whole Tailwind classes | Written rules |

### One function per module, no exceptions

Every module is exactly one of these kinds, and no kind holds more than one function:

| Kind | What it holds |
| --- | --- |
| Function module | Exactly one exported function (`export const name = (...) =>` or `export function`). Callbacks written inline inside it are part of it. Types it uses may sit beside it. No other function, no class |
| Entry module (`main.ts`) | No function: it imports and calls |
| Barrel (`index.ts`) | Re-exports only |
| Data module | Constants and types only |
| Step module (`features/steps/`) | One `Given`, `When` or `Then` registration |
| Support module (`support/`, `features/support/`) | One registration (a hook) or one setup call |
| Test (`*.test.ts`) | `describe` and `it` blocks only, no top-level helper function |

A default export, a class and an overload set each count as a function. A helper two tests share is a function module of
its own, with its own test.

### Barrels

Each folder under `src/`, `scripts/` and `fixtures/` has an `index.ts` that re-exports its modules. Code outside a
folder imports the folder, never a file inside it; only files in the same folder import each other directly. Step
modules have no barrel: Cucumber loads them by glob.

### Tests beside the code, written first

Each function module has `<name>.test.ts` in the same folder. Write the test, watch it fail, then write the module. The
test and the module land in the same commit, because the pre-commit hook will not accept a failing test.

### Behaviour as scenarios

Anything a player can see (the lift lock, the hero button, the notice, the lights) is a scenario in
`features/lobby.feature` before it is built. `--strict` fails the run on an undefined or pending step.

### Pure first

Progress and hero state are pure functions of the saved data. Rendering takes that state and touches the DOM. Every
Tailwind class appears whole somewhere in the source, so Tailwind can find it: joining whole classes is fine, building
one from parts (`bg-${colour}`) is not.

## The games: ported or vendored

Basement Bootcamp is built from TypeScript (`src/games/basement-bootcamp/`, on the shared engine in `src/arcade/`) and
replaces its original at the root of `public/`; the original stays byte for byte in `fixtures/originals/`, the
specification the replay checks the port against. `vendor/games/ground-control.html` is still the original single file,
kept byte-identical until its own port replaces it. It is not source: every hook, lint and check skips `vendor/`. The
build copies it to the root of `public/`, beside `index.html`, because Ground Control redirects to the relative
`index.html?locked=1` until the basement is complete.

The landing page reads the games' own saved progress: `localStorage` keys `basement-bootcamp-v3` and
`ground-control-v1`, each holding a `done` map of station id to score. Those keys live in `src/save/`, with a test that
checks them against the original games.

## Git

- Conventional commits. Never skip the hooks (`--no-verify`); fix what fails.
- `public/` and `node_modules/` are not committed. `bun.lock` and `mise.lock` are.
- The deploy to GitHub Pages runs only when started by hand from the Actions tab, until publishing is agreed.

## The two standing lists

Two committed lists outlive any one session, and both say at the top what belongs in them:

- `docs/IMPROVEMENTS.md` — an idea we might want to implement. No trigger, no commitment, nothing yet broken. An idea
  that outgrows one row becomes a plan.
- `docs/RISK_REGISTER.md` — a deferred item, an interim shortcut or an open decision that could bite. Shape and rules:
  the `risk-register` skill.
