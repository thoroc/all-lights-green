# All Lights Green

Two floors. Seventeen stations. One coding agent called Pip.

All Lights Green is a retro training game for working with Claude Code. You walk a pixel office, talk to colleagues, and beat a short mini-game at each station. Each station teaches one habit: say what done looks like, plan before the agent edits, read a permission prompt before you say yes, mask the data a job does not need, and match the depth of review to the risk.

## Play

Open `index.html`, the landing page, and press start.

| Page | What it is |
| --- | --- |
| [`index.html`](index.html) | The landing page: your progress on both floors, what each station teaches, and the way in |
| [`basement-bootcamp.html`](basement-bootcamp.html) | Floor B1, ten stations. Your first day with a coding agent |
| [`ground-control.html`](ground-control.html) | Floor 0, seven stations. Shipping software you have not read, and where your trust comes from |

Ground Control unlocks once all ten basement lights are green. Opened before then, it sends you back to the landing page.

The lock is a nudge, not a control. It reads the basement's progress from your browser's local storage, so anyone who edits that storage can go upstairs early.

## Run it locally

Each page is one self-contained HTML file, with no build step and no dependencies. Serve the folder over http so the pages share browser storage:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/`. Opening the files straight from disk is not supported: some browsers keep a separate store per local file, which leaves Ground Control locked.

## Host it on GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.

The empty `.nojekyll` file tells Pages to serve the files as they are. All links between the pages are relative, so the site works at `https://<user>.github.io/<repository>/`.

A Pages site is public on the internet, even when the repository is private.

## Known gaps

- **Progress belongs to one web address.** It does not follow a player to another host or another browser.
- **Project sites share storage.** Every project site under one `<user>.github.io` address shares browser storage. The game's keys are specific, so a clash is unlikely.
- **Completion tracking.** The certificate says completion tracking is not available. That feature only works when the game runs inside a Claude Artifact.
- **Fonts.** The pages load Press Start 2P and VT323 from Google Fonts, which sends each visitor's IP address to Google.
- **No custom 404 page.** Pages shows its default one.

## Changing the stations

The landing page lists every station's lesson and id. If a station is renamed or reworded in a game, update `index.html` to match.

## Licence

None chosen yet. Until one is, all rights are reserved.

---

Not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.
