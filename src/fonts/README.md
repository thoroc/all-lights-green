# Fonts

Press Start 2P and VT323, the two fonts every page uses, served from the site itself so a visitor's browser makes no
request to Google. Each is the Latin subset (woff2, weight 400), downloaded once from Google Fonts on 02-12-2026; the
pages use no character outside it that these fonts have.

| File                                                      | What it is                                                        |
| --------------------------------------------------------- | ----------------------------------------------------------------- |
| `fonts.css`                                               | The `@font-face` rules; each page links `fonts/fonts.css`         |
| `press-start-2p-latin-400.woff2`, `vt323-latin-400.woff2` | The fonts                                                         |
| `press-start-2p-OFL.txt`, `vt323-OFL.txt`                 | Their licence, the SIL Open Font Licence 1.1, from `google/fonts` |

The build copies everything here but this README into `public/fonts/`.
