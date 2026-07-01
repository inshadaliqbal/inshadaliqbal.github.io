# inshadaliqbal.github.io

My personal portfolio — a minimal **dark neumorphism** design with live, dynamic content.
Served at **https://inshadaliqbal.github.io**.

## What's inside

- **Pure static site** — `index.html`, `styles.css`, `script.js`. No build step, deploys instantly on GitHub Pages.
- **Neumorphism** — soft dual-shadow surfaces, with a light/dark theme toggle (preference saved to `localStorage`).
- **Motion** — animated particle-network background, typing headline, scroll-reveal, animated stat counters, hover lift.
- **Dynamic data** — the *Live Repositories* section fetches my public repos from the GitHub REST API on load and lets you filter by language.

## Editing

| Change | File |
| --- | --- |
| Featured projects | `featured` array in `script.js` |
| Colours / theme tokens | `:root` and `[data-theme="light"]` in `styles.css` |
| Copy / sections | `index.html` |

## Local preview

```bash
# any static server works, e.g.
python -m http.server 8000
# then open http://localhost:8000
```

---

Built with soft shadows and a little motion.
