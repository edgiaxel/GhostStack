# Kiroween 2026 submission: ready-to-paste text

Deadline: Friday, December 4, 2026, 2:00 PM Pacific. Judges are told to look for Kiro evidence, a short sharp video and a project page a stranger understands in 30 seconds. This file holds the text for each field of the Devpost form, mapped to the judging criteria.

## Fields

| Devpost field | Value |
|---|---|
| Category | Resurrection |
| Bonus prizes to tick | Best Demo (automatic), Bonus Blog Prize (after the post is published), Social Blitz Prize (after the post is published). Best Student, Startup, Ghost of Kiroween Past and Kiro Crew: only if they apply to you (not claimed here) |
| App URL | https://ghoststack-tau.vercel.app (public, no login) |
| Repository | https://github.com/edgiaxel/GhostStack (public, Apache-2.0, `.kiro/` committed) |
| Video | YouTube URL (public, under 3 minutes). Not uploaded yet: add it here and in the README |
| Built with | Kiro, TypeScript, React, Vite, Zod, CodeMirror, IndexedDB (idb), Vitest, fast-check, Playwright, Ollama, Model Context Protocol, Vercel |
| Test instructions for judges | Open the app. No login. Choose the "Branching quiz" template, press Preview, play it, return and press Export web app. For AI, open View > AI assistant, choose Demo (offline, no key) on the Provider tab, then ask "Add a two-question quiz about space". Review the plan and press Approve and apply, then Undo |

## Tagline (one line)

Card-based apps, resurrected: build small apps from cards in your browser, with optional AI that asks before it changes anything.

## Project description (the 30-second version first)

**What it is.** GhostStack is a card-based app builder that runs in your browser. You make a stack of cards, put buttons, text and inputs on them, give them simple behaviors, and export the result as a standalone web app. Your projects stay on your machine.

**Who it is for.** People who want to make a small, personal tool (a quiz, a recipe box, an inventory, a guide) without a framework, an account or a server. It is also for anyone who misses the old card-and-stack way of making software.

**Why it is a resurrection.** The classic idea of cards, stacks and scripts anyone could write has no modern home. GhostStack rebuilds it with today's tools: a safe behavior language, portable files, and AI that proposes changes you review.

**What works today**

- A canvas editor with templates (quiz, recipe collection, inventory, guide), multi-select, align, snap, copy and paste, zoom, undo and redo, checkpoints and autosave.
- Behaviors as sentence-like blocks or as GhostScript. Both edit one constrained AST. There is no `eval` and no generated JavaScript.
- State variables and lists, so an inventory (add an item, show the list, remove an item) is built in the editor with no code.
- Preview that matches the editor at any size.
- Export `.gsp` (portable project file) and a standalone web app that runs from `file://`.
- An optional AI assistant with three providers: an offline demo, a local Ollama model, and any OpenAI-compatible service. Every plan is parsed, dry-run on a copy, shown in plain sentences and applied only after approval, as one undo step.
- An MCP server so an outside agent can read the open stack and propose a change. It cannot change anything without approval.

**Checked, not claimed.** 820 unit and property tests, 87 browser flows in Chromium (core flows also in Firefox and WebKit), `npm audit` clean, CI green, and the deployed build passes a smoke test. Live runs: a local Ollama model (`gemma3:4b`), a hosted model through OpenRouter, and an MCP client that built and exported an app.

**Honest limits.** Small local models often write plans the checker rejects; the gate stops them and the project stays untouched. A desktop MCP client was not tested, only the MCP SDK client. Layer panel and visual regression baselines were cut.

## How Kiro was used (the write-up the rules ask for)

The repository keeps the evidence in `.kiro/` and in `docs/KIRO-USAGE.md` and `docs/KIRO-EVIDENCE.md`. Short answers, one per question in the rules:

- **Kiro IDE, CLI, Web, Crew.** The IDE was the only surface used. The Kiro agent harness is shared, so the same `.kiro/` configuration would work in the others. We did not try the CLI, Web or Crew.
- **Custom agents.** Three agents in `.kiro/agents/`: `orchestrator` (locks the shared contract, audits handoffs, merges), `slice-builder` (one git worktree, cannot edit central files) and `reviewer` (read-only). They replaced a long pasted orchestration prompt. Eight worktree slices were merged under this structure.
- **Agent hooks.** Four. `guard-writes` (PreToolUse) blocks credentials, `eval`, `new Function`, a gitignored `.kiro` and central-file edits from worktrees. It fired live and the block is in `.kiro/evidence/`. `session-brief` (SessionStart) prints the real branch, uncommitted count, recent commits and current focus. `typecheck-on-stop` (Stop) runs the type check after a turn that changed code. `task-completion-review` (PostTaskExec) asks the agent to verify acceptance criteria before reporting.
- **Spec-driven development.** Eleven specs in `.kiro/specs/`. Each milestone chunk (design foundations, editor shell, inspector, library and templates, canvas, responsive defaults, behavior lists, quality, AI core, AI providers) has requirements, design and tasks tied to PRD feature IDs. The first spec (`m1-foundation`) carries 69 completed tasks and 24 recorded property-test passes. Compared with prompting directly, the spec fixed the acceptance criteria before code, which is what let parallel worktrees stay consistent. Task checkboxes were not kept up to date in every later spec; the code and tests, not those boxes, are the record.
- **Steering.** Ten files in all four inclusion modes. Always-on files stay short (product, tech, structure, workflow). Large rules load by file pattern (UI contract for `apps/web/**`, behavior runtime for `packages/behavior/**`, design tokens for CSS). The strategy with the biggest effect was a written contract (`docs/UI_CONTRACT.md`) that fixed ownership, one shell, one theme and "no mock data" before parallel work started. A repository search afterwards found no mock data outside tests.
- **MCP.** Development used a GitHub MCP entry in `.kiro/settings/mcp.json`. The product also ships an MCP server (`packages/mcp-server`). An SDK client acting as an external agent read the live stack, proposed an inventory app, the plan waited for approval in the editor, and the app then ran in preview and as a web export.
- **Property-based testing.** `fast-check` in 27 test files covers the GhostScript round trip, runtime safety, layout invariants, undo and redo, `.gsp` round trips, list operations and AI transaction rollback. One property found that a card id like `\ ` made `.gsp` export fail. That became a domain-boundary check before AI or MCP could create such ids.
- **Kiro powers.** None used. Skills (Playwright CLI, HyperFrames for the video, and others) were workflow aids outside `.kiro/`.

## Draft: social post (Social Blitz Prize)

Must start with the hashtag and be published during the submission period. Replace the bracket with your own words, the rules ask for original thoughts.

> #KiroweenHackathon26 I rebuilt the card-and-stack app maker with Kiro. The thing that changed how I work: [your favorite Kiro feature and what it changed, one or two honest sentences]. A hook that blocks secrets before a file is written caught me on day one. App: https://ghoststack-tau.vercel.app Code: https://github.com/edgiaxel/GhostStack

## Draft: blog post outline (Bonus Blog Prize)

Publish on dev.to, Hashnode or Medium during the submission period. It must say it is written as part of the Kiroween 2026 hackathon.

1. What card-and-stack tools were and why GhostStack exists.
2. The safe behavior language: blocks and GhostScript over one AST.
3. Letting AI propose, not apply: dry run, review, approve, one undo step.
4. How Kiro shaped the build: specs, steering contract, hooks, agents, property tests (use the sections above).
5. What went wrong: a local 4B model wrapped every value as `{"value": ...}`, and the fix was a stricter output schema.
6. Links and the demo video.

## Checklist before pressing Submit

- [x] Public GitHub repository with Apache-2.0 and `.kiro/` committed (not in `.gitignore`).
- [x] Working app URL, public.
- [ ] Demo video uploaded to YouTube as Public, under 3 minutes. The cut is 1:37.9. The music (Pale Winter, OpenTracks) is licensed for this use, with the credit in `docs/YOUTUBE.md`. Use `docs/YOUTUBE.md` for title, description, captions and thumbnail.
- [ ] Video URL pasted in the Devpost form and in `README.md`.
- [x] Voiceover recorded and cut (`docs/VO.mp4`), video rendered to `out/demo/ghoststack-demo.mp4`.
- [ ] Devpost text pasted from this file. Kiro features named in the description.
- [ ] "Built with" includes Kiro.
- [ ] Optional: blog post and social post URLs added.
- [ ] No API keys in the repo (checked 2026-11-29 with a search for key patterns).
