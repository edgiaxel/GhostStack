# HANDOFF: M0 to M3 closed, M4 deployed, submission text ready (2026-11-29)

## State

- M0 to M3 are on `main` and verified, including a live local-model run (Ollama `gemma3:4b`, 2026-11-29).
- The app is live on Vercel: https://ghoststack-tau.vercel.app (project `ghoststack`, `vercel.json`). `tests/e2e/deployed-smoke.spec.ts` passes against it.
- The repository is public, Apache-2.0, with `.kiro/` committed. The README opens with a "Built with Kiro" section.
- Demo video: a silent 2:27 cut is rendered at `out/demo/ghoststack-demo.mp4` (git-ignored; the sources are in `demo-video/` and `scripts/demo/`). The Kiro IDE segment is the owner's `docs/Kiro_IDE.mp4`.

## Left for the owner (nothing here can be done by the agent)

1. Record the voiceover with `docs/DEMO-SCRIPT.md`, optionally replace the Kiro clip, render again, upload to YouTube as Public, and paste the URL into the Devpost form and `README.md`.
2. Fill the Devpost form from `docs/SUBMISSION.md`. Request credits only if still needed (closed Dec 1, 12:00 PM PT).
3. Optional bonus: publish a blog post and a social post (`#KiroweenHackathon26` first), then add the URLs. Drafts are in `docs/SUBMISSION.md`.

## Verified (commands run 2026-11-29)

- `npm ci`, `npm run typecheck`, `npm test` (72 files, 821 tests), `npm run build`, `npm run bundle:check` (entry 285.3 kB, player 108.6 kB).
- `OLLAMA_MODEL=gemma3:4b GS_NO_WEBSERVER=1 npx playwright test m3-live-ollama`: passed. `qwen2.5:3b`: the dry run rejected its plan (unknown state variable); the project stayed untouched.
- `GS_DEPLOY_URL=https://ghoststack-tau.vercel.app GS_NO_WEBSERVER=1 npx playwright test deployed-smoke`: passed (template, reload persistence, preview, web export).
- Demo scenes recorded with `node scripts/demo/record.mjs`; video rendered with `npx hyperframes render` (1920x1080, 30 fps, 147 s).

## Fixed in this session

- Ollama returned `{"value": ...}` for every element property because the plan schema left `properties` as an open record. Values are now limited to scalars in the model schema (`packages/ai-providers/src/prompt.ts`, regression test in `prompt.test.ts`). Details: `docs/KIRO-USAGE.md` 4.5.2.

## Contracts (unchanged)

- `docs/UI_CONTRACT.md` sections 1 to 9. AI plans: 12 allowed command types, 50 steps, 64 kB, applied only after Approve as one `session.restore` with a `Before AI:` checkpoint.
- IndexedDB `ghoststack` v2. Env: `GS_PORT`, `GS_BROWSERS`, `GS_NO_WEBSERVER`, `GS_DEPLOY_URL` (smoke test), `OPENROUTER_KEY` and `OLLAMA_MODEL` (live specs only).

## Known gaps

- No desktop MCP client (Kiro or Claude) was used. The SDK stdio client is the verified path.
- Small local models often write plans the checker rejects. The gate stops them.
- The layer panel and visual regression baselines were cut. A real crash test was replaced by the seeded-checkpoint flow.
- Duplicate and paste do not copy behaviors. Deleting an asset cannot be undone for its bytes.
- Undo history does not survive a trip to the preview route.
- Task checkboxes in the M2.x Kiro specs were not kept current; code, tests and handoffs are the record.
- Custom agents are defined in `.kiro/agents/` but were not run in a recorded session.
- Old local branches `feature/m3-behavior`, `feature/m3-commands-history`, `feature/m3-persistence` and their worktrees in `~/Development/GhostStack-wt/` are from the earlier build, unmerged, and were left untouched.
- CI warns that `actions/checkout` and `actions/setup-node` v4 run on a deprecated Node 20.

## Moving to another machine

- `nvm use`, `npm ci`, `npx playwright install --with-deps chromium`. Recreate `.env` by hand if you run the live OpenRouter spec. Stacks live in each browser's IndexedDB: carry them with Export .gsp.
- Ollama on Linux: `OLLAMA_ORIGINS="http://127.0.0.1:5173" ollama serve`.
