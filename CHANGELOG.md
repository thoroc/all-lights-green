# Changelog

## [0.2.0](https://github.com/thoroc/all-lights-green/compare/v0.1.0...v0.2.0) (2026-12-03)


### Features

* **completions:** also send each completion record to an address, empty by default ([366feed](https://github.com/thoroc/all-lights-green/commit/366feedf06bdb2ba2881c5c6b4edd15701cad102))
* **fonts:** serve the two fonts from the site instead of Google Fonts ([b7726a0](https://github.com/thoroc/all-lights-green/commit/b7726a0a4cc8476665b2dbe6777edfb1b6f0ac94))
* **release:** release through a release pull request made by release-please ([#4](https://github.com/thoroc/all-lights-green/issues/4)) ([548433b](https://github.com/thoroc/all-lights-green/commit/548433b59832bbc96b2ca3013fc8a47ef5208602))
* **save:** repair a damaged save field by field instead of starting fresh ([0319492](https://github.com/thoroc/all-lights-green/commit/0319492a2e4b6d422efcf139edaa847cc93d29a7))


### Refactor

* tidy the repo layout (ast-grep under .ast-grep/, rulesets under .github/, no .nojekyll) ([#3](https://github.com/thoroc/all-lights-green/issues/3)) ([f92c178](https://github.com/thoroc/all-lights-green/commit/f92c178dc8d37c36b1ed672eaa7fe9d2d0217e9c))


### Documentation

* explain versions and releases ([c10f334](https://github.com/thoroc/all-lights-green/commit/c10f334ef4ed68e4406ebf56c0b040360d427946))
* license the code under MIT and the training content under CC BY-NC 4.0 ([7e6241f](https://github.com/thoroc/all-lights-green/commit/7e6241f6481d1317613cbd997c7e07b6d40e4d98))
* **rulesets:** add the main-branch ruleset to import: pull requests only, three checks required ([cf6ab1f](https://github.com/thoroc/all-lights-green/commit/cf6ab1f7104a02cead678ac1c1b5179f8b95cdba))
* **rulesets:** add the tag ruleset to import, with step-by-step instructions ([ad5e0c7](https://github.com/thoroc/all-lights-green/commit/ad5e0c74522390809d4d4f9b0bf1ad1484f0ed06))

## [0.1.0] - 2026-12-02

### 🚀 Features

- Add the All Lights Green landing page and the two training games
- *(checks)* Add one function per module, barrel imports, tests beside code and built-games checks
- *(theme)* Add the arcade palette as Tailwind tokens, held to WCAG AA by a test
- *(save)* Read the games' saved progress, with the keys checked against the vendored games
- *(progress)* Read each floor's progress from the games' saves, with the station lists checked against the games
- *(hero)* Add the hero state, the station lights and the new-visitor light demo
- *(building)* Render both floors, the stat lines and the lift lock
- *(page)* Render the lessons, the crew, the locked notice and the whole page from the games' saves
- *(basement)* The station list as typed data, held equal to the original's by the oracle; add zod for the save schema
- *(arcade)* The game context, save load and save, score, header and title screen, as the originals do them
- *(basement)* The ported page, its Tailwind entry without preflight, its config and entry, showing the title screen
- *(arcade)* Make and keep this browser's player id on load, as the original's user id is fetched
- *(arcade)* The room's view and canvas primitives (rect, text, outlined, shadow, polygon, sign), each drawing as the original's
- *(arcade)* The eleven station drawings both games share, each drawing as the original's at every tick
- *(arcade)* People, their accessories and their outlined figures, each drawing as the original's
- Pip, Kevin's position and the basement's props, each drawing as the original's
- *(basement)* The backdrop layers (wall, panelling and floor, ceiling, windows, vent and clock, signs, shelf and board), each drawing as the original's
- *(arcade)* The shared scene layers (canvas set-up, stations and their lights, colleagues, the auditor, the player, light cones, intro caption, flash) and the basement's colleagues as data, each as the original's
- *(arcade)* The camera on each screen and through the intro, as the original's
- *(arcade)* The room drawn whole, frame for frame as the original's draw, with the room state, host and speech it needs
- *(arcade)* Sound, note for note as the original's beep, yay and boo, through a host audio port
- *(basement)* The basement theme, step for step as the original's music loop
- *(basement)* The auditor's six changes to the basement and Pip's lines after, as the original's
- *(basement)* The cloud, the hint words, and the config's special place, auditor and music; random through the host
- *(arcade)* The hint line, walking by keys and to a target, nearness, the animation tick, and acting on a place, as the original's
- *(arcade)* The auditor coming, speaking, waiting and going, as the original's regTick
- *(arcade)* The frame loop, frame for frame as the original's: walking, nearness, the hint, the auditor, Pip and the drawing
- *(arcade)* Input, start, back, restart, the jobs list, the intro window and the page wired up; 29 Basement Bootcamp journeys match the original
- *(talk)* Etiquette, interruptions and the colleagues' reactions
- *(arcade)* Game config carries the interruptions and reactions
- *(screens)* The talk screen
- *(screens)* Interruptions from upstairs
- *(round)* A mini-game round, started when a station opens
- *(play)* The mini-games' rules
- *(arcade)* Play actions and a round's own words
- *(screens)* The stations' mini-game screens
- *(input)* The arrow keys answer sort cards
- *(completions)* The completion record, kept in this browser
- *(host)* Save a file through the host
- *(completions)* The certificate as a PNG
- *(screens)* The certificate screen
- *(screens)* The completions list behind ?admin
- *(completions)* Say the record stays in this browser
- *(basement-bootcamp)* Switch over to the TypeScript port
- *(arcade)* Hooks for a second game
- *(ground-control)* Its stations, colleagues and interruptions
- *(ground-control)* Its scenery, crew, drawings and light
- *(ground-control)* Its music
- *(ground-control)* Its props, voices and auditor
- *(ground-control)* Say the record stays in this browser
- *(ground-control)* Its page, gate, screens and config
- *(ground-control)* Switch over to the TypeScript port
- *(build)* Show the site's version on every page

### 🐛 Bug Fixes

- Trust every mise config file in a fresh clone and in CI, since mise reads package.json too
- *(hero)* Let the hero's lights shrink with the screen so the hero fits a 360 px phone
- *(ci)* Install bonsai-lint with mise's github backend and pin mise in CI
- *(fakes)* Run a frame that falls due with a timer, instead of skipping it
- *(replay)* Give each page its own performance object, so its fake clock stays out of the test runner
- *(replay)* Keep the canvas calls of the latest frame only, so a long wait does not hold every frame in memory
- *(replay)* Write text set as a number as a browser does, so a score of 0 shows as 0
- *(completions)* Draw the certificate again on set-up, as the original

### 📚 Documentation

- Name the tool that enforces each rule in CLAUDE.md and the README
- Name the two standing lists, improvements and the risk register
- *(rules)* Add the TypeScript and Bun standards rule for .ts files
- *(rules)* Trim the TypeScript standards to this repo: no CLI or Cliffy rules, Luxon only for real date and time
- Both games are built from TypeScript
- The ported games, and how they are checked against the originals
- Mutation testing on pull requests

### 🚜 Refactor

- Move the two games to vendor/games, unchanged
- *(checks)* Compare the built games with cmp instead of a custom check
- *(checks)* Enforce barrel imports with ArchUnitTS instead of a custom check
- *(checks)* Enforce one function per module with ast-grep rules instead of a custom parser

### 🧪 Testing

- *(bdd)* Describe the lobby's lock, hero and notice as six Cucumber scenarios
- Hold every file to full line and function coverage, beside the test-beside check
- Keep the two original games in fixtures/originals as test-only references
- *(fakes)* Add a seeded random, a fake clock, and recording canvas and audio fakes for the replay harness
- *(replay)* Install the fakes into a page: time, device and media
- *(replay)* Stub window.claude the way the native port will behave
- *(replay)* Run a game page under every fake, with seeded storage
- *(replay)* Snapshot what a player sees and keeps after each step
- *(replay)* The player's actions (keys, clicks, taps, touches, typing, waiting), and a canvas box for taps
- *(replay)* Play a journey and snapshot each step, stopping at a change of address
- *(replay)* Press keys on an element, hold a pad button by pointer, blur, and throw on an unknown action
- *(journeys)* Every player journey through both original games, as data, each with the text that proves it got there
- *(oracle)* Load an original with an export hook, so a test can compare a ported piece with the original's
- *(replay)* Record goldens from the originals and replay every journey on public/, run by verify-build
- *(replay)* Goldens for all 133 journeys, recorded from the originals
- *(rules)* A data module may list imported functions, as the game's drawings and props will
- *(replay)* Re-record the goldens now that a score of 0 shows as 0
- *(replay)* Play a port from public/port/ as served at the root, list its journeys not yet ported, and add a title journey per game
- *(oracle)* Read and set the original's inner state, so a piece can be compared in any state
- *(oracle)* Cut a piece of the original's own code, so an inline part of draw can be compared
- *(replay)* The port passes the meeting journeys
- *(replay)* The port passes every station and interruption journey
- *(replay)* Record downloads made with a link
- *(replay)* The port passes every Basement Bootcamp journey
- *(bdd)* Basement Bootcamp's main player journeys
- *(landing)* Read the original games from fixtures/originals
- *(replay)* The port passes every Ground Control journey
- *(bdd)* Ground Control's main player journeys
- *(mutation)* Read changed paths exactly

### ⚙️ Miscellaneous Tasks

- Build and check the site on every push, deploy to Pages only by hand, and finish the README and CLAUDE.md
- Run the site checks on a push to any branch, not only main
- *(hk)* Globs for the ported Basement Bootcamp
- Drop vendor/ from the tool configs
- *(mutation)* Mutation-test what a pull request changes
- Add jactionlint, and fix what it finds
- Add plumber, the CI/CD security scanner
- Keep jactionlint only
- Lock the workflows' actions with gh actions-lock
- Add Renovate's config

### 💼 Other

- Add the mise, bun, TypeScript, Tailwind and Cucumber toolchain with the first README and CLAUDE.md
- *(hooks)* Run every gate on commit with hk, and skip vendor/
- Build the site into public/ with the games at its root, and serve it under /all-lights-green/
- Commit mise's oxfmt lock sidecar, which a fresh install needs
- Install oxfmt from bun.lock and stop tracking mise's npm-backend lock sidecar
- Bundle under a given name and format, so a game can be a classic script
- Build each ported game beside its original, its page in public/port/ pointed at the site root
- Leave each ported game's page and styles as copied from the original, since formatting changes their markup
- A ported game moves to the root once its vendored copy is gone
- *(mise)* Verify-build runs the replay
