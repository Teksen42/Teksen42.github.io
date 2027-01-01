# teksen42.github.io

The source of my website: [teksen42.github.io](https://teksen42.github.io). It shows what I have built, where I work and
what I study, in Danish and English.

| Page | What is on it |
|---|---|
| [Front page](https://teksen42.github.io) | Projects, experience, skills, certificates and contact |
| [Stifinder](https://teksen42.github.io/stifinder/) | A file explorer for Windows, with a search you can try in the browser |
| [Seekwing](https://teksen42.github.io/seekwing/) | A simulated drone that looks for a missing person, with a flight you can play in the browser |

## How it is made

Plain HTML, CSS and JavaScript. There is no framework and nothing to build: GitHub Pages serves the files as they are.

- **Two languages in one page.** One language is in the HTML and the other in a list in the script. The page starts in the
  language of the browser and never shows the wrong one first.
- **Fast.** The CSS is inside the page, and pictures are fetched when they are about to be seen.
- **Light and dark.** It follows the computer, and a button changes it.
- **Calm when asked.** Movement stops when the computer is set to less of it.
- **No cookies.** Visits are counted with [GoatCounter](https://www.goatcounter.com).

| Files | What they are |
|---|---|
| `index.html`, `main.js` | The front page, its two languages and the dialogs |
| `demos.js`, `glass.js` | The small demos and the project showcase |
| `stifinder/` | Stifinder's page, with its own script |
| `seekwing/` | Seekwing's page, with its own script. `tur/` is the recorded flight: a video, and what the drone knew at each picture |
| `nabolys/` | Screens from the app Nabolys, which the front page shows |
| `assets/` | Pictures, certificates and the font |

## Run it

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Credits

The font is [Geist](https://vercel.com/font) (SIL Open Font License). Nabolys uses Atkinson Hyperlegible Next and IBM Plex
Mono (`nabolys/fonts/OFL.txt`).
