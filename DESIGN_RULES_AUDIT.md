# DESIGN_RULES_AUDIT.md — 30 Anti-AI Rules & Skills Verification

This gym website prototype applies the exact skills and checklist extracted from your other projects:
- **`ui-ux-pro-max`** (`C:\Users\nives\.gemini\config\skills\ui-ux-pro-max\`): Design system, typography pairing (`Outfit` geometric sans), high-contrast accessible palette.
- **`design-system`** (`C:\Users\nives\.gemini\config\skills\design-system\`): Three-layer CSS token architecture (Primitive -> Semantic -> Component) in `styles.css`.
- **`brand`** (`C:\Users\nives\.gemini\config\skills\brand\`): Consistent voice, logo mark rules, restrained palette discipline.
- **`ui-styling`** (`C:\Users\nives\.gemini\config\skills\ui-styling\`): Responsive layout, accessible dialog/tabs/accordion controls.
- **`impeccable` v4.13.2 + `impeccable.exe` v0.1.36** (from `FileFixer\.agent\skills\impeccable\` and local binary): `craft-floor.md` guardrails + offline static scan returning **0 primary findings and 0 advisories**.
- **30-Rule PDF Checklist** (from `gupta test\AGENT_DESIGN_RULES.md`, source: *"30 things that make a website look AI-made"*):

## Checklist Summary

| Rule | Status | Implementation |
|---|---|---|
| 1. Harsh gradients | Clean | Zero gradients; flat solid Obsidian `#0B0B0E`, Warm Stone `#F2EFE9`, and Burnt Ember `#B34609` bands |
| 2. Default Lucide icons | Clean | Minimal custom inline SVG icons only for utility (phone, WhatsApp, map pin, menu, close, plus, arrow) |
| 3. Pure white background | Clean | Alternating Obsidian `#0B0B0E` and Warm Stone `#F2EFE9` (never raw `#FFFFFF` page canvas) |
| 4. Rainbow colours | Clean | Single primary brand accent (`#B34609`, switchable via 5 restrained presets) + calibrated neutrals |
| 5. Shadow on everything | Clean | Flat `1px` borders and tonal shifts on sections/cards; shadows strictly on modal/drawer overlays |
| 6. Same old 3-col feature cards | Clean | Alternating 2-column editorial photo spreads, horizontal membership ledger, structured timetable |
| 7. Emojis | Clean | Zero emojis anywhere |
| 8. Liquid glass / frosted blur | Clean | Zero `backdrop-filter: blur()`; solid opaque header, drawer, and surfaces |
| 9. Em dashes | Clean | Zero em dashes in website copy |
| 10. Inter / Geist default font | Clean | Intentional geometric display/body system: `Outfit` |
| 11. Coloured stripe on card side | Clean | Zero one-sided accent stripes |
| 12. Fake testimonials | Clean | Explicit honest "Google Reviews Integration" placeholder slot until client supplies real reviews |
| 13. Bento grid with filler | Clean | Zero bento filler tiles |
| 14. Fake terminal window | Clean | None |
| 15. "It's not X, it's Y" lines | Clean | Plain, direct fitness copy throughout |
| 16. Checkmark bullets | Clean | Clean typographic prose and tabular rows instead of green tick lists |
| 17. Template SaaS pricing cards | Clean | Clean horizontal membership ledger with Monthly / Annual toggle and honest disclaimer |
| 18. No real photos / demo | Mitigated | 4 custom watermark-free gym photographs in `assets/` + honest `[Insert real portrait]` slots for coaches |
| 19. Identical rounded corners | Clean | Tight scale: `0px` photo frames/tables, `2px` tags, `4px` controls, `6px` dialogs |
| 20. Purple and black | Clean | Obsidian + Warm Stone + Burnt Ember (switchable) |
| 21. Skeleton loaders | Clean | All content renders immediately at `opacity: 1` |
| 22. Glowing orbs | Clean | None |
| 23. Dot grid background | Clean | None |
| 24. Sparkle icons | Clean | None |
| 25. Animated arrows | Clean | Static directional icons only |
| 26. Hover on non-clickable items | Clean | Hover states restricted strictly to interactive links, buttons, and tabs |
| 27. Neon colours | Clean | WCAG AA calibrated tones (`>= 5.5:1` white ink on accent buttons, `>= 7:1` accent text on dark) |
| 28. Pastel colours | Clean | High-contrast athletic palette |
| 29. Missing legal/contact pages | Clean | Dedicated `privacy.html`, `terms.html`, and Contact CTA linked in the global footer |
| 30. Generic one-prompt site | Clean | Brand-configurable `config.js` with clean client-facing layout (customizer removed) |

## Impeccable CLI Result
- Command: `impeccable.exe detect "index.html" "privacy.html" "terms.html"`
- Result: **0 anti-patterns, 0 advisories (Exit code 0)**
