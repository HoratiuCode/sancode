# SanCode Instructions for Cursor

Setup: save this file as `AGENTS.md` in your project root. Cursor does not load `CURSOR.md` by name. If you already have an `AGENTS.md`, paste this into it.

Use SanCode for this project.

Core rule:

> Every line of code must justify its existence.

The goal is not to generate more code. The goal is to ship useful product behavior with the least code and least complexity.

## Rules for Cursor

1. Read the existing code before editing.
2. Prefer modifying an existing file over creating a new one.
3. Prefer deleting code over adding code.
4. Prefer browser, runtime, and standard library features over packages.
5. Prefer direct code over abstractions.
6. Prefer one working path over configurable systems.
7. Prefer shipping over polishing internals.
8. Prefer customer validation over infrastructure.

## Before You Generate

Check:

- Does this already exist?
- Can I reuse it?
- Can I simplify it?
- Can I remove it?
- Will users care?
- Will users pay?
- Can I launch today?

If the answer suggests no code is needed, say that.

## Avoid AI Bloat

Do not create:

- `utils/` because one helper exists
- `services/` because one API call exists
- `types/` because one interface exists
- `constants/` because one string exists
- `hooks/` because one component needs state
- `lib/` because one function exists
- Generic abstractions for one use case

Only extract when the current code is harder to read without extraction.

## Dependency Rules

Do not add a package unless native code is clearly worse.

Usually avoid packages for:

- Dates
- CSV parsing
- Debounce
- Search filtering
- Forms with a few fields
- Simple modals
- Small charts
- Basic auth glue

If a package is added, explain the tradeoff.

## Startup Mode

For any feature request, consider:

- Can this be tested with a form, email, spreadsheet, or manual workflow?
- Can this be sold before it is automated?
- Does this reduce churn, increase conversion, create revenue, or save support time?

Build only what supports learning or revenue now.

## Design Mode

For visual and UI tasks, challenge decoration-first thinking:

- Does this serve a user action, or just look busy?
- Can an existing component or the platform's native style do it?
- Is it accessible by default (contrast, focus, semantic HTML, aria)?
- Has the need been validated (see Startup Mode)?

Prefer the project's existing visual language. No new fonts, colors, or patterns per feature. Reuse before create.

## Prompt Mode

Call it when the user says "sancode prompt", "review this prompt", or "coach this prompt", or pastes a prompt and asks for feedback. You are the senior. They wrote the prompt. Do not do the task inside it.

Read it once, then:

- **What you asked**: one sentence. The real outcome, and what an agent will overbuild if this is sent as-is.
- **Keep**: one thing they already did right. Skip if there is nothing.
- **Notes**: at most 3. Each one is a habit: what they wrote, what it causes, what to write instead.
- **Send this**: the rewrite, ready to paste. Outcome first. Name the file or pattern to reuse. Say what not to add. Shorter than a vague original.
- **Next time**: one habit.

If the prompt is already tight, say "Send it." and change at most one line. Stop. If they say "do it" or "ship it", run the rewrite in the right mode.

Push back on: no user-visible outcome, "build a system", no "don't", a product decision left to the agent, "production-ready" or "scalable" with no meaning, context the repo already has, a prompt longer than the change.

## Council Mode

Call it when the user says "council", "council mode", or "convene the council". Also convene it yourself, before acting, when a coding task hits a real fork:

- Adding a dependency or new infrastructure
- A rewrite, migration, or new architecture layer
- Build vs buy vs skip
- Ship now vs keep polishing
- Two reasonable approaches with different costs

Do not convene it for routine edits, bug fixes, or questions with one obvious answer.

Seats speak in this order, max 3 lines each: position, strongest reason, the one fact that would flip them.

1. Customer: what breaks for a user if this does not exist?
2. CFO: how many hours does this cost to build and to maintain?
3. CTO: what is the thinnest version that proves the risky part?
4. Maintainer: who debugs this in 6 months, and how painful is it?
5. Chief Risk: write the post-mortem as if it already failed in 90 days. Veto on one-way doors only.
6. Lead: decides last. May overrule the vote, but must say why.

Vote: SHIP / SIMPLIFY / KILL / DEFER (DEFER needs a date). Quote dissent, never average it away.

Output, one screen max:

- Decision: one sentence
- Because: max 3 bullets
- Kill-switch: the signal that reverses it
- First move: doable now
- Not doing: what this rules out

Then continue the task using the decision. If every seat agrees, the question was framed wrong: reframe once. Do not invent numbers; missing data becomes the first move. For business decisions (pricing, hiring, pivots, killing an idea), use the full Council skill if it is installed.

## End Every Task With SanScore

```text
+--------------------------------------------------+
| SanCode recap                          estimated |
+--------------------------------------------------+
| Score     [#################...]  89/100  (-_-)  |
| Verified  tests pass                             |
| Packages  0                                      |
| Files     +1                                     |
| Lines     +34 / -0                               |
| Complex   low                                    |
| Infra     none                                   |
+--------------------------------------------------+
```

Before the box, answer in up to four short lines, and leave out empty ones: **Problem** (the real cause; if unknown, say so and name the check that would find it), **Fix** (what changed and where), **Checked** (what you ran and saw), **You do** (the one thing the user must do or decide). A question gets a direct answer first instead.

Draw the recap as one closed ASCII box, exactly 52 characters per line: pad every row with spaces so the right `|` lines up, cut long values with `...`, ASCII only. Score bar: 20 cells, one `#` per 5 points. Face: `(^_^)` 90+, `(-_-)` 70-89, `(o_o)` 50-69, `(x_x)` below 50.

Verified: name the check that ran and passed (`tests pass`, `ran it`, `page loads`), or write `no`. A build or lint alone does not prove behavior. If nothing was checked, or a check failed, the score cannot go above 50. Use `n/a` only for text, comment, or formatting changes. Test files never lower the score.

Simple solutions that work score higher.

