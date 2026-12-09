# 0xOGH — Offensive Security Portfolio

Static, GitHub Pages-ready portfolio for **0xOGH**.

## Structure

- `index.html` — Home page (Hero, Terminal Profile, Skills & Arsenal, Latest Writeups, Blog & Research, Contact)
- `writeups.html` — Dedicated Writeups Repository with Hack The Box / TryHackMe platform filtering, difficulty filter, and search
- `writeups/<machine>.html` — Individual standalone page per machine writeup
- `blog/<post>.html` — Individual standalone page per blog/research article
- `assets/js/data.js` — Central list of writeups, skills, and blog metadata

## How to Add a New Writeup

1. Copy `writeups/_template.html` to `writeups/<machine-name>.html`.
2. Place any screenshots inside `writeups/<machine-name>/` and reference them in Markdown (e.g. `![scan](<machine-name>/nmap.png)`).
3. Update the title, badges, tags, and `<script type="text/markdown" id="post-markdown">` block inside your new HTML file.
4. Add one entry at the top of `WRITEUPS_DATA` in `assets/js/data.js` pointing to `url: 'writeups/<machine-name>.html'`.
5. Push to GitHub:
   ```bash
   git add .
   git commit -m "Add <machine-name> writeup"
   git push
   ```
