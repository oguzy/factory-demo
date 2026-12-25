# Factory queue snapshot

The operational queue lives in GitHub issue labels. This file is a reviewable snapshot
written by `factory-triage` and reported by `/factory`; implementation routines query
GitHub directly.

An unmerged update to this file must never block a later routine from seeing work. Durable
run evidence lives in one file per run under `docs/factory/runs/`.

**Dispositions**

| Disposition | Next stage |
|---|---|
| `ready-to-implement` | factory-implement picks it up |
| `ready-to-spec` | human runs factory-spec |
| `needs-info` | parked, question is on the issue |
| `wait-to-implement` | parked, blocker named below |
| `awaiting-review` | PR open, human owns it |
| `done` | merged by a human |

The corresponding live labels use the `factory:` prefix, for example
`factory:ready-to-implement` and `factory:awaiting-review`. The live issue also carries a
`factory-handoff:v1` comment with the fields needed by implementation.

---

## FQ-1: Add a persistent light and dark theme toggle
- disposition: ready-to-implement
- source: https://github.com/oguzy/factory-demo/issues/1
- last_triaged: 2026-12-25
- repro: not-attempted (feature request, not a bug)
- files_expected: app/layout.tsx, app/globals.css, components/theme-toggle.tsx, lib/theme.ts, lib/theme.test.ts
- load_bearing: false
- gate_level: full
- done_when: (1) new `lib/theme.test.ts` fails without the change and passes with it, covering: no stored or invalid choice follows system light/dark, a stored light/dark choice overrides the system, and an explicit choice is written to local storage and read back; (2) `gates.sh full` reports `status=GREEN`; (3) manual checks at 375px and 1440px confirm that the header control works by keyboard with an accessible name and visible focus, the choice survives reload, no wrong-theme flash occurs on load, both nav links remain usable, and TMDB attribution stays visible
- confidence: high
- notes: Vitest runs in a Node environment with no DOM library installed, and package manifests are load-bearing. Keep resolution and persistence in pure functions with injected storage so they can be tested without a new dependency.

---
