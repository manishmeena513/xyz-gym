# IRONHOUSE Athletic Club (Gym Website Prototype)

A fast, static, high-contrast gym website prototype built with HTML, CSS, and vanilla JavaScript. Designed to be easily rebranded for any gym client by editing `config.js`.

## Structure
- `index.html`: Main landing page (hero split, filterable programs, club standards, Mon–Sun class timetable, coach slots, membership ledger with monthly/annual toggle, FAQ accordion, free trial booking modal with WhatsApp handoff, mobile quick-action bar).
- `config.js`: Central configuration for gym name, city, address, phone, WhatsApp, accent colour, schedule, and membership plans.
- `styles.css`: Three-layer CSS token system alternating Obsidian (`#0B0B0E`) and Warm Stone (`#F2EFE9`) surfaces.
- `app.js`: Interactive filtering, timetable switching, billing toggle, modal handling, and URL query overrides.
- `privacy.html` / `terms.html`: Legal pages linked from the footer.
- `assets/`: High-contrast gym photography.

## Local Preview
Open `index.html` directly or run:

```bash
python -m http.server 4173
```
