# All Lights Green

Two floors. Seventeen stations. One coding agent called Pip.

All Lights Green is a retro training game for working with Claude Code. You walk a pixel office, talk to colleagues, and
beat a short mini-game at each station. Each station teaches one habit: say what done looks like, plan before the agent
edits, read a permission prompt before you say yes, mask the data a job does not need, and match the depth of review to
the risk.

## Develop

You need [mise](https://mise.jdx.dev). It installs every other tool at the pinned version, and the git hooks.

```bash
mise trust
mise install
mise run install
mise run check
```

`mise run serve` builds the site and serves it at `http://127.0.0.1:8765/all-lights-green/`. The rules for the code are
in [CLAUDE.md](CLAUDE.md).

## Licence

None chosen yet. Until one is, all rights are reserved.

---

Not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.
