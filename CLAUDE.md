# Kochi Laptops website – project rules for Claude Code

- The full spec is in `BUILD_SPEC.md`. Read it before any work. The approved designs are in `design/`.
- Stack is fixed: Astro 5 static, plain CSS with variables, vanilla JS. Do not add React, Tailwind, GSAP, Three.js or a UI kit.
- Match the designs. Do not invent new sections, copy, stats, prices or testimonials. Keep `[PLACEHOLDER]` text as it is.
- Contact details, brand name and prices live only in `src/data/site.ts`.
- Work one phase at a time (BUILD_SPEC.md section 11). After each phase: run `npm run build`, fix errors, summarise what changed, and wait for my OK.
- Only animate `transform` and `opacity`. Respect `prefers-reduced-motion`.
- Accessibility: real buttons and links, labels on every input, 4.5:1 text contrast.
- Keep it simple. If something needs a backend, a paid service or extra scope, ask me first.
