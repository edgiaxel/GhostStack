# Changelog

Notable completed changes to GhostStack are documented here.

This file records completed work only. Do not list planned features or unverified activity.

## [Unreleased]

### Added
- M4: static deployment on Vercel (`vercel.json`, https://ghoststack-tau.vercel.app) with a deployed-build smoke test (`tests/e2e/deployed-smoke.spec.ts`).
- M4: README with a Kiro-first section, `docs/SUBMISSION.md` (Devpost text and checklist), `docs/DEMO-SCRIPT.md` (timeline and voiceover), and the demo video sources (`scripts/demo/`, `demo-video/`).
- M3.6: live Ollama check (`tests/e2e/m3-live-ollama.spec.ts`), passed with `gemma3:4b` on 2026-11-29.
- M3.0 to M3.5: AI plan contract and command allowlist; `ai-core` (plan parsing, dry run, summary, context, transaction with checkpoint and revert); `ai-providers` (offline demo, Ollama, OpenAI-compatible); AI panel with provider settings, consent, review, approve, progress, report and revert; MCP server (stdio plus loopback WebSocket bridge) with six tools and an approval queue. Live verification is listed under Verified.
- M2.1: tokens v2, five accent presets (AA checked in tests), generated brand, 16-component kit, `/design` gallery.
- M2.2: menu bar, tool rail, status bar, resizable and collapsible panels, console drawer, canvas zoom and pan, shortcut sheet.
- M2.3: tabbed inspector, 3 by 3 anchor picker, color swatches, card background and reference frame size.
- M2.4: library grid with thumbnails, search, sort, duplicate; five user-started templates; navigator thumbnails and drag reorder.
- M2.5: multi-select, copy and paste, duplicate, align, distribute, snap guides, in-place text edit, asset manager, orphan-free exports.
- M2.6: new elements scale by default, Fit preview, `Card.background` in player and export.
- M2.7: list state, list actions and expressions, next and previous card, GhostScript names and error lines, sentence blocks.
- M2.8 (part): GitHub Actions CI file, axe scan, path-safe id validation, split bundle with a budget check.

- M1 foundation: React + Vite web app with shared shell, hash router, three editor themes.
- Shared contracts (zod Stack model, commands, storage port) and pure domain commands for Stacks and Cards.
- IndexedDB Stack repository with validation on save.
- `.gsp` export and import library with checksum and path-traversal checks.
- Project Library and Card navigator screens.
- Vitest unit tests and a Playwright end-to-end flow.
- Apache-2.0 license.
- M2 core creation workflow, without AI: card editor (canvas, six element types, inspector, z-order, anchoring and scaling, viewport switcher, image upload with missing-file fallback).
- Canonical behavior AST, safe runtime, GhostScript parser and printer, visual action-stack editor and CodeMirror 6 script editor over the same AST.
- Editing session with undo and redo, debounced autosave, crash recovery and checkpoints.
- Preview, standalone web export (zip, runs from file://), .gsp export and import with integrity checks.
- IndexedDB v2 (assets, checkpoints) and domain integrity validation of references.
- Post-M2 audit report (`docs/AUDIT-M2.md`) with screenshots and 24 new end-to-end flows covering library, cards, elements, behavior, recovery, exports, theme contrast and layout at 390, 768 and 1024 px.

### Changed

- M3.6: the system prompt lists element properties per type and shows one step and one behavior example. Structured output is on for OpenRouter. A failed dry-run step shows its reason under the step.
- Editor text uses system font stacks; the unloaded `Inter` and JetBrains Mono declarations are removed. Brand files add a mono mark, a light-surface wordmark and a stacked lockup.
- The `#/design` gallery is no longer linked from the top bar (test and review page only).

### Fixed
- AI plan schema: element property values are limited to string, number or boolean in the schema sent to the model, because Ollama treated an open record as any JSON and small models wrapped every value in an object. Prompt rules and a regression test added.

- Hosted providers could not produce a usable plan. The plan JSON schema dropped every behavior action branch, leaving an empty `oneOf` that OpenAI-style servers reject. Model output now gets empty element and behavior defaults and creates Cards before the elements that link to them; every step is still checked by the dry run before review.
- Top bar overflowed by 12 px at 390 px on Linux (wider fallback font), failing CI.
- Two flaky unit tests: fake timers starved fake-indexeddb (`session.test.ts`), and a leftover debounced save overwrote the next test's Stack (`HistoryControls.test.tsx`).
- Two source-rule and socket-close tests failed on Windows only.

### Verified

- 2026-11-27: OpenRouter (`openai/gpt-4o-mini`) completes consent, plan, approve, undo, redo, save and preview from Chromium. An MCP SDK stdio client builds an inventory app that is approved in the editor and runs in preview and as a web export from `file://`. Core flows pass on Firefox and WebKit. CI is green on a GitHub runner.

### Removed

-

## [0.1.0] — YYYY-MM-DD

Initial public release.

### Added

-

### Changed

-

### Fixed

-
