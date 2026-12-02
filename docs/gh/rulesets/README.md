# Repository rulesets

GitHub rulesets for this repository, kept as files you can import. Each one is applied by hand in the repository's
settings; nothing applies them automatically. Plumber (`mise run plumber`) checks that they are in place.

| File | What it protects | Why |
| --- | --- | --- |
| `protect-all-tags.json` | Every tag: nobody can create, move or delete one | Releases are paused at v0.1.0. Plumber's ISSUE-510 |

## Protect all tags

The ruleset targets all tags and restricts creating, updating and deleting them, with no bypass. While it is active,
nobody can create, move or delete a tag: you, a workflow or a GitHub release that would make a new tag.

It has no bypass because GitHub refuses the GitHub Actions app as a bypass actor on this repository (the import fails
with "The ruleset you are importing contains an invalid actor"). Releases resume once the release has an identity of
its own that a bypass can name, such as a GitHub App or a deploy key, which is a separate change.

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
   - **Bypass list** is empty.
7. Click **Create**.

### Check it worked

1. On the **Rulesets** page, "Protect all tags" is listed as **Active**.
2. Run `mise run plumber`: ISSUE-510 is gone and the score is at or above the gate (85).
3. The next Site run on main is green.

### Undo it

On the **Rulesets** page, open "Protect all tags", then either set **Enforcement status** to **Disabled** and **Save
changes**, or use the menu beside its name and **Delete ruleset**.
