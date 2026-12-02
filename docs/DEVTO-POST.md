---
title: "GhostStack: a card-based app maker, resurrected with Kiro"
published: false
tags: kiro, kiroween, ai, webdev
cover_image: https://raw.githubusercontent.com/edgiaxel/GhostStack/main/docs/media/thumbnail.png
---

*I wrote this post as part of the Kiroween 2026 hackathon (Resurrection category). #KiroweenHackathon26*

GhostStack is a card-based app maker that runs in the browser. You build a stack of cards, place buttons, text and inputs on them, add small behaviors, preview the result, and export a standalone web app. It works with no account, no server and no AI. The AI is optional and always asks first.

- Live app: https://ghoststack-tau.vercel.app
- Code (Apache-2.0): https://github.com/edgiaxel/GhostStack
- Demo video: [add YouTube link]

## Why resurrect this

Small, personal, scriptable apps made from cards used to be something anyone could build. That idea lost its home on modern machines. GhostStack rebuilds it with today's tools: a safe behavior language, portable project files and AI that proposes changes you review.

## What it does

- **Cards and stacks.** Templates for a branching quiz and a recipe or inventory app, both running on the same editor and runtime.
- **One safe behavior language.** Visual blocks and a small script language called GhostScript edit the same JSON syntax tree. Nothing is evaluated as JavaScript.
- **AI that proposes, you approve.** A model (a local Ollama model in the demo) returns a plan. GhostStack checks it on a copy of the project and shows it in plain sentences. Nothing changes until you approve, and one approval is one undo step.
- **Standalone export.** The exported app opens from a file, with no editor, no server and no AI.
- **An MCP server.** An outside agent can read a stack and submit a proposal, but the proposal still waits for approval in the editor.

## How Kiro shaped the build

**Specs.** Eleven specs in `.kiro/specs/`, one per chunk of work. Each has requirements, design and tasks tied to product feature IDs. Fixing the acceptance criteria before writing code is what kept parallel work consistent. One honest limit: task checkboxes were not kept current in every later spec, so the code and tests are the record.

**Steering.** Ten files in all four inclusion modes. A few short files are always on (product, tech, structure, workflow). Large rules load only for matching files, such as the UI contract for the web app and the behavior rules for the runtime package. The biggest win was a written UI contract that fixed file ownership, one shell, one theme and "no mock data" before any parallel work began.

**Hooks.** Four hooks:
- A session-start hook that gives the agent the real branch, uncommitted file count, recent commits and current focus.
- A write guard that runs before a file is saved. It blocks credentials, `eval`, and edits to files that belong to the shared contract. It caught me on day one.
- A typecheck after each agent turn.
- A task-completion review.

Each hook block is logged as evidence, so the claims in this post can be checked.

**Agents.** Three custom agents (orchestrator, slice builder, reviewer) split a chunk across git worktrees. The orchestrator locks the shared contract, each slice builder works in its own worktree, and the reviewer audits the result.

**Property tests.** `fast-check` covers the GhostScript round trip, runtime safety, layout rules, undo and redo, the project file format and AI rollback. One property found that a card id such as `\ ` broke export. The fix went into the domain boundary, so neither AI nor MCP can create that id.

**MCP.** Development used a GitHub MCP entry. The product also ships its own MCP server, and an outside client proposed an inventory app that I approved in the editor.

## What went wrong

A local 4B model wrapped every value as `{"value": ...}`. Prompting did not fix it. A stricter output schema did, and the plan validator now rejects anything that does not match.

## Numbers

820 unit and property tests, 87 browser flows, zero audit findings. These come from commands I ran on the repository, not from estimates.

## Try it

Open the live app, pick the quiz template, press Preview, then try Export web app. The code and the `.kiro` folder are in the repository.

<!-- Student note (use only if it applies to you): add one honest line about being a student, such as the school and program, and what you learned building this. Do not add it if you are unsure you qualify. -->
