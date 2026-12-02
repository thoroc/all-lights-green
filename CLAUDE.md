# All Lights Green

A retro training game for working with Claude Code: a landing page and two games, Basement Bootcamp and Ground Control,
all TypeScript, built into `./public` and served as a static site.

## Commands

Run everything through mise. `mise install` installs the pinned tools and the git hooks.

| Command | What it does |
| --- | --- |
| `mise run install` | Install the bun packages from `bun.lock` |
| `mise run test` | Unit tests (`bun test`) |
| `mise run bdd` | Gherkin scenarios in `features/`, run by Cucumber under bun |
| `mise run typecheck` | `tsc --noEmit`, strict |
| `mise run rules` | ast-grep rule tests and scan (one function per module), and the test-beside check |
| `mise run lint` | oxfmt, oxlint, bonsai-lint, agnix, rumdl, jactionlint |
| `mise run check` | Every gate above; the git hook and CI run the same set |
| `mise run build` | Build the site into `./public` |
| `mise run serve` | Build, then serve `./public` at `http://127.0.0.1:8765/all-lights-green/` |
| `mise run replay` | Build, then play every journey on the built games and compare it with its golden |
| `mise run verify-build` | The replay, as CI runs it after the gates |
| `mise run record-goldens` | Play every journey on the original games and write the goldens (see below for when) |
| `mise run mutation [base]` | Mutation testing (Stryker) of the modules changed since base (`origin/main`), with the tests beside them |
| `mise run plumber` | CI/CD security scan of the workflows and repository settings (Plumber), gated at 100 points |

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/` | The landing page: `index.html`, `styles.css` (Tailwind), `main.ts`, and one folder per concern, each with a barrel |
| `src/arcade/` | The engine both games share: screens, rules, drawing, sound, input, the save and the completion record |
| `src/games/<game>/` | One game: its page and styles, `main.ts`, its data and `config.ts`, and the art, sound and screens of its own |
| `src/fonts/` | The two pixel fonts (Latin woff2) with their stylesheet and OFL licences, copied to `public/fonts/` by the build |
| `features/` | `lobby.feature`, `basement.feature` and `ground.feature`, their steps in `steps/`, Cucumber hooks in `support/` |
| `fixtures/originals/` | The two original single-file games, byte for byte: the specification, never edited |
| `fixtures/oracle/` | Loads an original under every fake, so a test can compare a ported piece with the same piece of the original |
| `fixtures/journeys/` | Scripted player journeys per game, the journeys each port passes, and the deliberate text changes |
| `fixtures/replay/` | The replay harness (fakes installed in a page, actions, snapshots) and the recorded goldens |
| `fixtures/games/`, `fixtures/views/`, `fixtures/fakes/` | A game ready for a unit test, a recording view, and the fake clock, random, canvas and audio |
| `support/` | The DOM and storage reset for `bun test` |
| `.ast-grep/` | ast-grep rules for one function per module (`rules/`), shared rule parts (`utils/`) and rule tests (`tests/`); `sgconfig.yml` at the root points at them |
| `scripts/arch/` | The ArchUnitTS test for barrel imports |
| `scripts/checks/` | The test-beside check, the one rule no existing tool covers |
| `scripts/build/`, `scripts/serve/` | The build into `public/`, and a server for it under `/all-lights-green/` |
| `scripts/replay/` | Records the goldens from the originals and compares the built games with them |
| `docs/` | `release-app.md`: setting up the release app that the Release workflow acts as |
| `.github/rulesets/` | GitHub rulesets as files to import by hand, with step-by-step instructions in its README |

## Rules

These hold everywhere under `src/`, `scripts/`, `features/`, `fixtures/` and `support/`. Each names the tool that
enforces it; every one runs in the pre-commit hook, `mise run check` and CI.

| Rule | Enforced by |
| --- | --- |
| One function per module, by kind | ast-grep, one rule per kind in `.ast-grep/rules/` (`ast-grep scan`), with rule tests in `.ast-grep/tests/` |
| Barrels | ArchUnitTS, `scripts/arch/barrels.test.ts`, run by `bun test` |
| A test beside each function module | `scripts/checks/main.ts`: ast-grep lists the function modules, the check looks for each `<name>.test.ts` |
| Every line and function tested | bun coverage threshold, 100% per file (`bunfig.toml`) |
| Cognitive complexity of 15 at most | bonsai-lint (`bonsai-lint.toml`) |
| Tests written first | Not machine-checked: a written rule |
| Behaviour as scenarios | Cucumber `--strict` fails on an undefined step; which behaviour gets a scenario is a written rule |
| The games behave as the originals | Piece tests against the oracle, and the replay in `verify-build` |
| Tests that kill mutants | Stryker, in the Mutation workflow on every pull request: the changed modules, 80% killed at least |
| Pure first, whole Tailwind classes | Written rules |

### One function per module, no exceptions

Every module is exactly one of these kinds, and no kind holds more than one function:

| Kind | What it holds |
| --- | --- |
| Function module | Exactly one exported function (`export const name = (...) =>` or `export function`). Callbacks written inline inside it are part of it. Types it uses may sit beside it. No other function, no class |
| Entry module (`main.ts`) | No function: it imports and calls |
| Barrel (`index.ts`) | Re-exports only |
| Data module | Constants and types only, including lists of imported functions |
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

Anything a player can see (the lift lock, the hero button, the notice, the lights, a game's main journeys) is a
scenario in `features/` before it is built. `--strict` fails the run on an undefined or pending step.

### Pure first

Progress and hero state are pure functions of the saved data. Rendering takes that state and touches the DOM. Every
Tailwind class appears whole somewhere in the source, so Tailwind can find it: joining whole classes is fine, building
one from parts (`bg-${colour}`) is not.

## The games

Both games are built from TypeScript, each in its own folder on the shared engine in `src/arcade/`. A game's
`data/config.ts` holds what makes it different, as data: its save key, stations and drawings, colleagues, words, special
place, door, music, props, its auditor's changes and any screens of its own. The engine takes the game as its first
argument everywhere, in place of the originals' closure variables, and reaches the browser only through ports: the host
(timers, frames, clocks, sound, random numbers, saving a file) and storage.

The build puts each game's page, script and styles at the root of `public/`, beside `index.html`. Ground Control's gate,
in `src/games/ground-control/gate/`, is inlined into its page by the build, so it runs before anything renders and sends
a player to the relative `index.html?locked=1` until the basement is complete.

The originals ran inside a Claude Artifact for the completion record, the completions list and downloads. The ports use
the browser instead: the record is kept in `localStorage` under a random player id; the Completions list shows only
when the page is opened with `?admin`, and lists this browser's records; the certificate PNG and the CSV are
downloaded as files. A record is sent nowhere unless `COMPLETIONS_ADDRESS` (`src/arcade/completions/constants.ts`,
empty) is set: then each record written is also posted there through the host's `post`, and the certificate says so.

The landing page reads the games' saved progress: `localStorage` keys `basement-bootcamp-v3` and `ground-control-v1`,
each holding a `done` map of station id to score. Those keys live in `src/save/`, with a test that checks them against
the originals.

## How a port is checked against its original

`fixtures/originals/` holds both original games, byte for byte. They are the specification: a port is right when it
does what its original does. Every hook, lint and check skips them, and they are never edited.

Two kinds of check compare against them, both under the same fakes: a fixed clock driving timers and frames, a seeded
random, a canvas that records every call, audio that records every node, `TZ=UTC`, and a stub of the Artifact API that
behaves as the ports' native features do.

- **Piece tests, through the oracle.** `loadOriginal` (in `fixtures/oracle/`) runs an original and exposes its pieces;
  `inside(code)` reads or sets its inner state, and `originalSnippet` cuts a piece of its own code. A ported module's
  test runs the same piece in the original and expects the same canvas calls, sound, markup or state.
- **Journeys, through the replay.** `fixtures/journeys/` scripts player journeys per game, each with `shows` markers it
  must reach. `mise run record-goldens` plays them on the originals and writes the goldens in
  `fixtures/replay/goldens/`: for each step, the markup of the game's areas, storage, the address, the canvas calls of
  the frame, the sound and any download. `mise run replay` (and `verify-build` in CI) plays them on the built games in
  `public/` and reports each journey's first difference. `fixtures/journeys/ported.ts` lists the journeys each port
  passes; all of them do.

The goldens change only when the originals or the deliberate changes do. `fixtures/journeys/deliberate-changes.ts` lists
them by page, and the oracle and the recorder apply them to the originals as they load:

- **Four texts, worded differently** because the ports' completion record stays in the browser
  (`text-changes.ts`).
- **The save repair.** Where an original starts fresh from a save that is incomplete, the ports repair it field by
  field: a field of the wrong type takes its fresh value, a map keeps only its numbers, and a player on an unknown
  screen goes to the room. Fields a game does not know are kept. `save-repair.ts` swaps each original's load for the
  same repair in plain script, and its test checks the two agree with `repairSave` in `src/arcade/save/`.

After re-recording, the goldens' diff must show only the lines you meant to change.

## Git

- Conventional commits. Never skip the hooks (`--no-verify`); fix what fails.
- `public/` and `node_modules/` are not committed. `bun.lock` and `mise.lock` are.
- `main` is protected by the "Protect main" ruleset (`.github/rulesets/`): never push to it. Work on a branch and open
  a pull request; it merges once its ten required checks pass, with no approval needed: one per gate from the Site
  workflow (`lint`, `typecheck`, `test`, `bdd`, `rules`, `verify-build`, `plumber`), then `build`, `verify` and
  `mutation`. Rename a gate in `site.yml` and `protect-main.json` together.
- Renovate (Mend's hosted app, configured in `renovate.json`) keeps every dependency current, each release at least a
  week old: minor and patch updates in one pull request that GitHub merges once the checks pass, majors one pull
  request each for a person, and the lock files refreshed weekly. It regenerates `actions.lock`, `mise.lock` and
  `bun.lock` itself, using the tool versions under `constraints`, which move with mise.toml and the workflows. Do not
  run `gh actions-lock` on a Renovate branch. `bunfig.toml` holds bun to the same 7 days. The actions in
  `release.yml` are never merged automatically: they run with the release app's token, so a person reviews them
  (decided 02-12-2026).
- Releases go through a release pull request, made by release-please (`release.yml`, configured in
  `release-please-config.json`, the last version in `.release-please-manifest.json`) with the release app's token. On
  every push to `main` it opens or updates the release pull request with `CHANGELOG.md` and `version.txt`, from the
  conventional commits since the last release; once that pull request is merged, it tags the commit and publishes the
  GitHub release. The person releases by merging it. Only the release app may create tags ("Protect all tags"). Never
  push a tag, never commit to the release pull request's branch (each run rebuilds it), and never edit `CHANGELOG.md`,
  `version.txt` or the manifest by hand. The pages show the version from `git describe`, not `version.txt`.
- The deploy to GitHub Pages runs only when started by hand from the Actions tab, until publishing is agreed.

## The two standing lists

Two committed lists outlive any one session, and both say at the top what belongs in them:

- `docs/IMPROVEMENTS.md` — an idea we might want to implement. No trigger, no commitment, nothing yet broken. An idea
  that outgrows one row becomes a plan.
- `docs/RISK_REGISTER.md` — a deferred item, an interim shortcut or an open decision that could bite. Shape and rules:
  the `risk-register` skill.
