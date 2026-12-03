# Ship a Landing Page with v0 and Vercel

> 📚 **NextWork learning project.** This is a practice project I built while working through NextWork's [Ship a Landing Page with v0 and Vercel](https://nextwork.ai/projects/065fd851-4e5d-5bd2-828b-d653483d86a9) guide. It is part of my **Learning** portfolio and is fully separate from my production projects.

**Category:** Learning › Design & Frontend  
**Status:** 🟡 Partially completed

**Proof:** Official NextWork write-up: [web](https://nextwork.ai/build_a_rag_api_with_fastapi_sfitz9111/docs/065fd851-4e5d-5bd2-828b-d653483d86a9) · [PDF](proof/ship-a-landing-page-with-v0-and-vercel.pdf)

## Overview

A landing page is quick to make and easy to get subtly wrong on a phone. I built mine by hand and wrote the checks I'd want before shipping: no sideways scroll, readable contrast, labelled inputs and a form that fails politely.

## Summary

I hand-built a launch page for a concept product (Harbor Desk, based on my triage control room) as one 5 KB HTML file. It has a hero with an inline SVG illustration, how-it-works and pricing sections, and a waitlist form with validation that stores sign-ups only in the visitor's browser. I wrote a pre-ship check in headless Chrome that tests layout at 375, 768 and 1280 px (no sideways scrolling), a single h1, working in-page links, labelled inputs, text alternatives for images, lang/description/viewport tags, a minimum 4.5:1 text contrast (lowest measured 6.3:1), page weight, and the form's bad- and good-email paths. All 12 checks pass, and screenshots at each width are saved. Partial: no v0 generation and no Vercel deployment or domain, so it's checked locally rather than live.

The checks behind this are in [`docs/verification.txt`](docs/verification.txt).

## Skills & tools

HTML, CSS, JavaScript, Responsive design, Web accessibility, Playwright

## What I built

- `index.html`: the whole page (styles, inline SVG, waitlist script) in one file.
- `tests/page_check.mjs` and `tests/run.sh`: the 12 pre-ship checks in headless Chrome.
- `docs/page-375.png`, `docs/page-768.png`, `docs/page-1280.png`: screenshots at each width.

## How to run

```bash
python3 -m http.server 5196     # open http://127.0.0.1:5196/index.html
sh tests/run.sh
```

## Verification

I ran the verification command on 2026-12-03. The full output is in [`docs/verification.txt`](docs/verification.txt).

```bash
PORT=5296 sh tests/run.sh > /tmp/landing-check.txt 2>&1; tail -2 /tmp/landing-check.txt; grep -q 'PAGE OK' /tmp/landing-check.txt && echo LANDING OK
```

## What isn't done, and why

No v0 and no Vercel: the page was written by hand and isn't deployed, so there's no live URL, preview deployment or custom domain. Harbor Desk is a concept, and the waitlist never leaves the browser.

---

Original project: <https://nextwork.ai/projects/065fd851-4e5d-5bd2-828b-d653483d86a9> · Part of my NextWork Learning portfolio ([hub](https://github.com/SFitz911/nextwork-portfolio)).
