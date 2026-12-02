# GhostStack

**Card-based apps, resurrected. Build small apps from cards. Local-first. Optional AI that asks before it touches your work.**

[**Live app**](https://ghoststack-tau.vercel.app) · [Demo video](#demo-video) · [How Kiro built it](#built-with-kiro) · [Submission text](docs/SUBMISSION.md)

Kiroween 2026, category **Resurrection**. License: Apache-2.0.

![GhostStack editor with the behavior editor open](docs/screenshots/editor-behaviors.png)

---

# 👻 BUILT WITH KIRO

**Every part of this repository was built in Kiro and is checked into git, so you can open it and look.** The `.kiro/` folder at the root is committed on purpose and is not in `.gitignore`.

| Kiro feature | What we did with it | Look here |
|---|---|---|
| **Specs** | 11 specs turn each milestone chunk into requirements, design and tasks, linked to PRD feature IDs. `m1-foundation` has 69 tasks and 24 recorded property-test passes | [`.kiro/specs/`](.kiro/specs) |
| **Steering** | 10 steering files in all four inclusion modes (always, auto, fileMatch, manual). A written UI contract keeps parallel slices on one shell, one theme and real data | [`.kiro/steering/`](.kiro/steering) |
| **Hooks** | 4 hooks. `guard-writes` blocks secrets, `eval`, `new Function` and a gitignored `.kiro` before a write happens, and it fired live. `session-brief` starts every session from the real repo state. `typecheck-on-stop` and `task-completion-review` check each turn | [`.kiro/hooks/`](.kiro/hooks) · [log](.kiro/evidence) |
| **Custom agents** | `orchestrator`, `slice-builder` and `reviewer` split milestone work across git worktrees with exclusive folder ownership. 8 worktree slices were merged | [`.kiro/agents/`](.kiro/agents) |
| **MCP** | GhostStack ships its own MCP server. An outside agent reads the open Stack and proposes a plan that still waits for the creator's approval. A client built and exported an app this way in a real test | [`docs/MCP.md`](docs/MCP.md) · [`packages/mcp-server`](packages/mcp-server) |
| **Property-based testing** | 27 test files use `fast-check`. A property found a card id (`\ `) that broke `.gsp` export. It is now rejected at the domain boundary before AI or MCP can create one | [`docs/KIRO-USAGE.md`](docs/KIRO-USAGE.md) section 4.7 |
| **Kiro IDE** | The primary surface for the whole build | [`docs/KIRO-USAGE.md`](docs/KIRO-USAGE.md) |

The full write-up (what worked, what did not, with evidence): [`docs/KIRO-USAGE.md`](docs/KIRO-USAGE.md). A generated inventory of the configuration, spec progress, hook events and git history: [`docs/KIRO-EVIDENCE.md`](docs/KIRO-EVIDENCE.md).

---

## Why a resurrection

The classic card-and-stack tools let ordinary people build interactive apps from cards, buttons and a small script. It no longer runs on current computers, and nothing replaced the idea: small, personal, scriptable apps that you own.

GhostStack brings it back for the browser.

- **Stacks of cards.** Place text, buttons, inputs, images, shapes and lines on a zoomable canvas. Align, snap, copy, paste and undo.
- **Behavior you can read.** Edit behavior as sentence-like blocks or as GhostScript. Both edit the same safe tree. There is no `eval` and no generated JavaScript anywhere.
- **State and lists.** Variables and lists make an inventory or a recipe collection possible.
- **Local-first.** Projects live in your browser (IndexedDB) with autosave, checkpoints and recovery. Export a portable `.gsp` file.
- **Standalone export.** One zip that runs from `file://` or any static host, with no editor and no AI.
- **Optional AI with a gate.** An assistant (offline demo, a local Ollama model, or a hosted OpenAI-compatible service) proposes a plan. The plan is checked on a copy, shown in plain sentences and applied only after you approve it, as one undo step.

![A plan from a local Ollama model, ready for review](docs/screenshots/ai-plan-review.png)

AI is optional. Creating, editing, saving, preview, import and export work with no provider, no key and no internet.

## Demo video

![GhostStack: build apps from cards, built with Kiro](docs/media/thumbnail.png)

Under two minutes (1:38), recorded from the running app and the Kiro IDE. The script, timeline and voiceover text are in [`docs/DEMO-SCRIPT.md`](docs/DEMO-SCRIPT.md). The video source is a HyperFrames project in [`demo-video/`](demo-video); the app scenes are recorded by [`scripts/demo/record.mjs`](scripts/demo/record.mjs).

YouTube link: see [`docs/SUBMISSION.md`](docs/SUBMISSION.md) (added when the video is public).

## Try it

**Live:** https://ghoststack-tau.vercel.app. Pick a template (a branching quiz is the quickest), press Preview, then try Export web app.

**Run it yourself.** Needs Node.js 22 or later and npm.

```sh
git clone https://github.com/edgiaxel/GhostStack.git && cd GhostStack
npm ci
npm run dev          # http://127.0.0.1:5173 (set GS_PORT to change the port)
npm run build        # production build in apps/web/dist
```

Checks: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test`, `npm run bundle:check`, `npm run test:hooks`. End-to-end tests: `npx playwright install chromium` once, start `npm run dev`, then `GS_NO_WEBSERVER=1 npm run test:e2e`. Use `GS_BROWSERS=firefox,webkit` for the other browsers.

Line endings are LF everywhere (`.gitattributes`). `apps/web/public/player.standalone.js` is generated by `npm run dev` and `npm run build`. Stacks live in the browser's IndexedDB: move one with Export .gsp and Import.

### Deploy

`vercel.json` builds with `npm run build` and serves `apps/web/dist`. The app is static and needs no server and no environment variables.

## AI providers

Open the assistant with View > AI assistant (key `A`) and choose a provider on the Provider tab.

| Provider | Where it runs | Status |
|---|---|---|
| Demo | In the browser, offline | Rule-based and repeatable. Builds quiz and list examples. |
| Ollama | Your machine (`http://127.0.0.1:11434`) | Labeled local. **Verified live** on 2026-11-29 with `gemma3:4b`: plan, review, approve, preview, undo (`tests/e2e/m3-live-ollama.spec.ts`). A second model (`qwen2.5:3b`) produced a plan the dry run rejected, and the gate stopped it. |
| OpenAI-compatible | Any base URL you enter | Labeled remote, with a consent step before the first send. **Verified live** with OpenRouter on 2026-11-27. |

The API key stays in memory for the session. It is never written to storage, `.gsp` files, exports or logs. GhostStack never switches from a local provider to a hosted one by itself.

Local models: start Ollama with the page origin allowed, for example `OLLAMA_ORIGINS="http://127.0.0.1:5173" ollama serve`. For the deployed app use its own origin. Small models make mistakes, which is why every plan is dry-run and reviewed before anything changes.

Live checks: `OLLAMA_MODEL=gemma3:4b GS_NO_WEBSERVER=1 npx playwright test m3-live-ollama`, and `node --env-file=.env node_modules/@playwright/test/cli.js test m3-live-openrouter` with `OPENROUTER_KEY` in a git-ignored `.env`.

## MCP

An external agent can read the open Stack and propose changes through the GhostStack MCP server. Build it with `npm run build -w @ghoststack/mcp-server`, register `node packages/mcp-server/dist/cli.mjs` as a stdio server, and paste the pairing code it prints into the AI panel. The server listens on `127.0.0.1` only and cannot change a project: proposals wait for your approval. Setup, tools and the security model are in [`docs/MCP.md`](docs/MCP.md).

## Quality

Last full run (2026-11-27 and 2026-11-29): 820 unit and property tests; 87 Chromium browser flows pass, with Firefox and WebKit passing the core flows; typecheck, lint, format, build and bundle budget green; `npm audit` reports 0 vulnerabilities; CI green on a GitHub runner. The deployed build passes `tests/e2e/deployed-smoke.spec.ts`.

## Project documents

| Document | Purpose |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | Product scope, features and acceptance criteria |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Screens, interactions and visual direction |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Technical architecture and engineering constraints |
| [`docs/MILESTONE.md`](docs/MILESTONE.md) | Milestones M0 to M4 and progress |
| [`docs/UI_CONTRACT.md`](docs/UI_CONTRACT.md) | Shared UI, data and worktree rules |
| [`docs/MCP.md`](docs/MCP.md) | MCP server setup and security |
| [`docs/KIRO-USAGE.md`](docs/KIRO-USAGE.md) | How Kiro was used |
| [`docs/SUBMISSION.md`](docs/SUBMISSION.md) | Kiroween submission text and checklist |
| [`docs/DEMO-SCRIPT.md`](docs/DEMO-SCRIPT.md) | Demo video timeline and voiceover |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) | Completed changes |
| [`HANDOFF.md`](HANDOFF.md) | Current state and next steps |
| [`AGENTS.md`](AGENTS.md) | Instructions for coding agents |

## Disclosure

The project was started and built during the Kiroween 2026 submission period. Open-source libraries (React, Vite, Zod, CodeMirror, idb, fflate, fast-check, Playwright and others) are used under their own licenses. The fonts are system fonts. The brand is generated from code (`scripts/brand/`).

## License

Apache-2.0. See [`LICENSE`](LICENSE).
