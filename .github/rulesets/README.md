# Repository rulesets

GitHub rulesets for this repository, kept as files you can import. GitHub does not read this folder: each one is applied
by hand in the repository's settings, and nothing applies them automatically. Plumber (`mise run plumber`) checks that
they are in place.

| File | What it protects | Why |
| --- | --- | --- |
| `protect-all-tags.json` | Every tag: only the release app can create, move or delete one | Every tag is a release made from a merged release pull request. Plumber's ISSUE-510 |
| `protect-main.json` | `main`: changes only through a pull request whose checks pass; no force push, no deletion | Review before anything deploys. Plumber's ISSUE-501 |

## Protect main

The ruleset targets the default branch, `main`, with no bypass. While it is active:

- Nobody can push to `main` directly. Every change comes through a pull request.
- A pull request merges only when ten checks pass on its latest commit, with the branch up to date with `main`. From
  the Site workflow, one per gate: `lint`, `typecheck`, `test`, `bdd`, `rules`, `verify-build` (the replay) and
  `plumber`, then `build`, which runs once they all pass. From the other workflows: `verify` (Actions lock) and
  `mutation` (Mutation). Every pull request runs all ten. A gate renamed in `site.yml` must be renamed here too, or
  every pull request waits for a check that never comes.
- No approval is needed (the repository has one person with write access), but every review comment must be resolved.
- Merge, squash and rebase merges are all allowed.
- Nobody can force-push to `main` or delete it.

Renovate's pull requests go through the same checks; its minor and patch ones merge by themselves (GitHub's
"Allow auto-merge") once those pass and the branch is up to date. So does the release app's release pull request,
which you merge to release. The deploy to Pages is unchanged: it is still
started by hand on `main`.

### Import it

1. Open the repository on GitHub.
2. Click **Settings** (under the repository name).
3. In the left sidebar, under "Code, planning, and automation", open **Rules**, then click **Rulesets**. GitHub's own
   guide names both entries "Rulesets".
4. Open the **New ruleset** dropdown and click **Import a ruleset**.
5. Choose `.github/rulesets/protect-main.json` from your clone.
6. Check the form GitHub shows:
   - **Ruleset name** is "Protect main" and **Enforcement status** is **Active**.
   - **Target branches** lists **Default**.
   - **Bypass list** is empty.
   - **Branch rules** has **Restrict deletions**, **Require a pull request before merging** (required approvals 0,
     **Require conversation resolution before merging** ticked), **Require status checks to pass** (**Require branches
     to be up to date before merging** ticked, with the ten checks above listed) and **Block force pushes** ticked.
7. Click **Create**.

### Check it worked

1. On the **Rulesets** page, "Protect main" is listed as **Active** beside "Protect all tags".
2. Run `mise run plumber`: ISSUE-501 is gone and the score is 100.
3. A push straight to `main` is refused, with a message naming the ruleset.
4. The next pull request shows the ten checks as required, and merges once they pass.

### Undo it

On the **Rulesets** page, open "Protect main", then either set **Enforcement status** to **Disabled** and **Save
changes**, or use the menu beside its name and **Delete ruleset**.

## Protect all tags

The ruleset targets all tags and restricts creating, updating and deleting them. While it is active, nobody can
create, move or delete a tag (you, a workflow, or a GitHub release that would make a new tag) except the release app,
which is its one bypass actor. The release workflow (`.github/workflows/release.yml`) tags each release with the app's
token.

The file has no bypass actor: an app's actor id belongs to whoever created the app, so it is added by hand after the
import (step 7 below). GitHub refuses the GitHub Actions app as a bypass actor on this repository (the import fails with
"The ruleset you are importing contains an invalid actor"), which is why the release has an app of its own.

### Import it

1. Open the repository on GitHub.
2. Click **Settings** (under the repository name).
3. In the left sidebar, under "Code, planning, and automation", open **Rules**, then click **Rulesets**. GitHub's own
   guide names both entries "Rulesets".
4. Open the **New ruleset** dropdown and click **Import a ruleset**.
5. Choose `.github/rulesets/protect-all-tags.json` from your clone.
6. Check the form GitHub shows:
   - **Ruleset name** is "Protect all tags" and **Enforcement status** is **Active**.
   - **Target tags** lists **All tags**.
   - **Tag protections** has **Restrict creations**, **Restrict updates** and **Restrict deletions** ticked.
   - **Bypass list** is empty.
7. Under **Bypass list**, click **Add bypass**, tick the release app (set up as in `docs/release-app.md`), click
   **Add selected**, and leave it set to **Always allow**.
8. Click **Create**.

### Check it worked

1. On the **Rulesets** page, "Protect all tags" is listed as **Active**, with the release app as its only bypass.
2. Run `mise run plumber`: ISSUE-510 is gone and the score is back to 100, the gate.
3. The next Site run on main is green.
4. A tag you push yourself is refused, with a message naming the ruleset.

### If a release goes wrong

A wrong tag can be moved or deleted only by a bypass actor, and you are not one. To fix it:

1. Open "Protect all tags", add yourself under **Bypass list**, and **Save changes**.
2. Delete the tag (`git push origin --delete refs/tags/vX.Y.Z`) or move it (`git tag --force vX.Y.Z <commit>`, then
   `git push --force origin refs/tags/vX.Y.Z`).
3. If its GitHub release was made, delete it: `gh release delete vX.Y.Z`.
4. Remove yourself from the **Bypass list** and **Save changes**.

A release that stopped half-way (a tag without its GitHub release) needs none of this: start the Release workflow by
hand (Actions, Release, Run workflow) and it finishes it.

### Undo it

On the **Rulesets** page, open "Protect all tags", then either set **Enforcement status** to **Disabled** and **Save
changes**, or use the menu beside its name and **Delete ruleset**.
