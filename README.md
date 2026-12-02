# All Lights Green

Two floors. Seventeen stations. One coding agent called Pip.

All Lights Green is a retro training game for working with Claude Code. You walk a pixel office, talk to colleagues, and
beat a short mini-game at each station. Each station teaches one habit: say what done looks like, plan before the agent
edits, read a permission prompt before you say yes, mask the data a job does not need, and match the depth of review to
the risk.

## Play

The site has three pages: the landing page, which starts you in the basement, and the two games.

| Page | What it is |
| --- | --- |
| Landing page | Your progress on both floors, what each station teaches, and the way in |
| Basement Bootcamp | Floor B1, ten stations. Your first day with a coding agent |
| Ground Control | Floor 0, seven stations. Shipping software you have not read, and where your trust comes from |

Ground Control unlocks once all ten basement lights are green. Opened before then, it sends you back to the landing
page. The lock reads the basement's progress from your browser's local storage, so it is a nudge, not a control.

## Develop

You need [mise](https://mise.jdx.dev). It installs every other tool at the pinned version, and the git hooks.

```bash
mise trust --all
mise install
mise run install
mise run check
```

| Command | What it does |
| --- | --- |
| `mise run check` | Every gate: types, unit tests, scenarios, the project's rules, lint, complexity, agent config, Markdown, workflow |
| `mise run build` | Build the site into `public/` |
| `mise run serve` | Build, then serve it at `http://127.0.0.1:8765/all-lights-green/` |
| `mise run verify-build` | Build, then replay every player journey on both games and compare it with the original |

The landing page is TypeScript in `src/`, styled with Tailwind, with a unit test beside every module and Gherkin
scenarios in `features/`. Both games are built from TypeScript in `src/games/` on a shared engine (`src/arcade/`). The
original single-file games are kept in `fixtures/originals/` as the specification: every ported piece is tested against
the same piece of the original, and every scripted player journey is replayed on the built games and compared with the
recording made on the originals. The rules for the code are in [CLAUDE.md](CLAUDE.md), each enforced by an existing tool
where one fits: ast-grep for one function per module, ArchUnitTS for barrel imports, bun coverage for testing, and one
small check for a test beside each module.

## Host it on GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
3. Open **Actions**, choose **Site**, and **Run workflow** on `main`.

The workflow in `.github/workflows/site.yml` runs each gate as its own check on every push and pull request (`lint`,
`typecheck`, `test`, `bdd`, `rules`, `verify-build`, `plumber`), then `build` builds the site; it deploys `public/` only
when started by hand. All links between pages are relative, so the site works at
`https://<user>.github.io/<repository>/`. A Pages site is public on the internet, even when the repository is private.

jactionlint and Plumber check the workflows, and every action, transitive ones included, is locked to a commit in
`.github/workflows/actions.lock` (GitHub's `gh actions-lock`), which the Actions lock workflow verifies on every push
to main and every pull request. After changing a `uses:` line by hand, run `gh actions-lock` to update it.

Renovate (Mend's hosted app, `renovate.json`) keeps the bun packages, the mise tools, the actions and hk's Pkl package
current, using only releases at least 7 days old (`bunfig.toml` applies the same rule to the packages bun pulls in).
Minor and patch updates arrive together in one pull request that merges itself once every required check passes;
each major update gets its own pull request and waits for a person. The lock files are refreshed every Monday. To
stop it at once, turn off "Allow auto-merge" in the repository settings, or suspend the app on the repository.

## Versions and releases

Every page shows the site's version, from `git describe`: the latest tag, the commits since it and the commit, for
example `v0.1.0-5-gad5e0c7`.

Releasing is merging a pull request. On every push to `main`, the Release workflow (`.github/workflows/release.yml`)
runs [release-please](https://github.com/googleapis/release-please), which opens or updates one release pull request
with `CHANGELOG.md` and `version.txt` for everything not yet released. The version follows the conventional commits
since the last release: a `fix` bumps the patch, a `feat` or, before 1.0, a breaking change bumps the minor. Commits
such as `chore` and `ci` are left out of the changelog and make no release on their own. The release pull request goes
through the same checks as any other. Merge it, and the next run tags the merge commit and publishes the GitHub
release with that version's notes. Its branch is rebuilt on every run, so changes made to it by hand are lost.
`release-please-config.json` holds the settings and `.release-please-manifest.json` the last version.

The workflow acts as a GitHub App of its own, the release app, which is the only one allowed to create tags (the
"Protect all tags" ruleset, `.github/rulesets/README.md`). Until the app's secrets are set, the workflow does nothing.
Setting the app up, replacing its key and switching it off are in `docs/release-app.md`.

- **Re-run it:** Actions, **Release**, **Run workflow**. It finishes a release that stopped half-way.
- **Switch releases off:** disable the Release workflow (Actions, **Release**, the menu, **Disable workflow**), or
  remove the release app from the ruleset's bypass list.

## Known gaps

- **Progress belongs to one web address.** It does not follow a player to another host or another browser.
- **Project sites share storage.** Every project site under one `<user>.github.io` address shares browser storage. The
  game's keys are specific, so a clash is unlikely.
- **Completions stay in one browser.** Reaching the certificate records a completion in the player's own browser, and
  opening a game with `?admin` lists that browser's records. Nothing is sent anywhere, so a training owner cannot see
  who finished, until `COMPLETIONS_ADDRESS` in `src/arcade/completions/constants.ts` is set: then each record written
  is also posted there as JSON (the game, a random player id, dates, score, side quests and rank, never a name), and
  the certificate says so. It is empty; setting it is for the training owners to agree with Compliance and the DPO
  first (lawful basis, retention, who reads the records), and the address must accept a cross-origin POST.
- **No custom 404 page.** Pages shows its default one.

## Licence

The code is under the MIT licence (`LICENSE`). The training content (the games' words, stations and art, the page
texts and the original games) is under CC BY-NC 4.0 (`LICENSE-CONTENT.md`, which says which files are which). The
fonts keep their own SIL Open Font Licence (`src/fonts/`).

---

Not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.
