# Repository rulesets

GitHub rulesets for this repository, kept as files you can import. Each one is applied by hand in the repository's
settings; nothing applies them automatically. Plumber (`mise run plumber`) checks that they are in place.

| File | What it protects | Why |
| --- | --- | --- |
| `protect-all-tags.json` | Every tag: nobody can create, move or delete one | Release tags are made only by the Site workflow's release job. Plumber's ISSUE-510 |

## Protect all tags

The ruleset targets all tags and restricts creating, updating and deleting them. One actor may bypass it: the GitHub
Actions app (`actor_id` 15368), which is what the release job's own token acts as when it pushes a new tag. Nobody
else, you included, can create, move or delete a tag while it is active.

### Import it

1. Open the repository on GitHub.
2. Click **Settings** (under the repository name).
3. In the left sidebar, under "Code, planning, and automation", open **Rules**, then click **Rulesets**. GitHub's own
   guide names both entries "Rulesets".
4. Open the **New ruleset** dropdown and click **Import a ruleset**.
5. Choose `docs/gh/rulesets/protect-all-tags.json` from your clone.
6. Check the form GitHub shows:
   - **Ruleset name** is "Protect all tags" and **Enforcement status** is **Active**.
   - **Target tags** lists **All tags**.
   - **Tag protections** has **Restrict creations**, **Restrict updates** and **Restrict deletions** ticked.
   - **Bypass list** shows **GitHub Actions** with **Always allow**.
7. Click **Create**.

### Check it worked

1. On the **Rulesets** page, "Protect all tags" is listed as **Active**.
2. Run `mise run plumber`: ISSUE-510 is gone and the score is back above the gate.
3. The next release (the first push to main after a `feat` or `fix` commit) creates its tag. Its Site run's release job
   is green, and the new tag shows under **Releases**.

### If GitHub Actions is not in the bypass list

GitHub's documentation lists GitHub Apps as bypass actors, but does not say whether the built-in GitHub Actions app can
be one in a repository owned by a person rather than an organisation. If step 6 shows an empty **Bypass list**:

1. Click **Add bypass**, type "GitHub Actions", and pick it from **Suggestions** if it is offered, then
   **Add Selected**.
2. If it is not offered, click **Create** anyway. Tags are then protected, Plumber passes, and the next release job
   fails when it pushes its tag, with a message naming the ruleset. That failure is the signal to move the release job
   to a GitHub App's token, which is a separate change.

### Undo it

On the **Rulesets** page, open "Protect all tags", then either set **Enforcement status** to **Disabled** and **Save
changes**, or use the menu beside its name and **Delete ruleset**.
