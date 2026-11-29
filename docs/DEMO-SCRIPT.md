# Demo video: timeline and voiceover script

Target: under 3:00 (the rendered cut is 2:27). Silent on purpose: no music, so there is nothing to clear for copyright. Record your voice over `out/demo/ghoststack-demo.mp4`, or re-record the Kiro section on your own screen (see "Replace the Kiro clip").

The video is built from real recordings of the running app. Nothing is mocked: the app clips come from `scripts/demo/record.mjs` driving a real browser, and the AI scene calls a real local Ollama model (gemma3:4b).

Read at a calm pace, about 2.3 words per second. Each block fits its time slot.

| Time | On screen | Voiceover |
|---|---|---|
| 0:00 to 0:04 | Title: GhostStack, HyperCard resurrected | "HyperCard let anyone build a small app out of cards. It stopped running on modern machines. GhostStack brings it back." |
| 0:04 to 0:18 | The live Vercel app. A branching quiz from a template, played in preview | "This is the live app on Vercel. I pick a template, open the preview, and play. Answer wrong, try again. Answer right, the next card." |
| 0:18 to 0:34 | Editor: select the Paris button, Blocks, then GhostScript | "Each element has behaviors. Edit them as blocks, or as a small script called GhostScript. Both change the same safe tree. No eval, no generated JavaScript." |
| 0:34 to 1:03 | AI panel, Ollama, plan review, approve, undo | "AI is optional. Here a local model on this PC, Ollama with gemma3. I ask for a result card. The plan is checked on a copy of the project, then shown in plain sentences. Nothing changes until I approve. One approval is one undo step, so I can revert it." |
| 1:03 to 1:17 | Export web app, then the exported app running from a file | "I export a standalone web app. It opens from a file with no editor, no server and no AI." |
| 1:17 to 1:22 | Built with Kiro | "Now, how it was built." |
| 1:22 to 1:40 | Kiro IDE clip | "I built it in the Kiro IDE. The agent works in the repository while hooks and tests check every turn." |
| 1:40 to 2:10 | Cards: Specs, Steering, Hooks, Agents, Property tests, MCP | "Eleven specs turn each chunk into requirements, design and tasks. Ten steering files carry the rules, in all four inclusion modes. Four hooks block secrets and eval before they are written, and typecheck after each turn. Three custom agents split the work across git worktrees. Property tests found a card id that broke export, so it is fixed at the domain boundary. And GhostStack has its own MCP server, so an outside agent can propose a change that still waits for my approval." |
| 2:10 to 2:15 | Numbers | "820 unit and property tests, 87 browser flows, zero audit findings." |
| 2:15 to 2:27 | Outro with the URLs | "GhostStack. Open source under Apache-2.0, live on Vercel, and built with Kiro for the Resurrection category." |

## Replace the Kiro clip with your own recording

The 18 second Kiro clip comes from `docs/Kiro_IDE.mp4`. To use a better recording:

1. Record your Kiro IDE at 1920x1080. Show, in this order: the `.kiro` folder in the file tree, a spec (`requirements.md`, `design.md`, `tasks.md`), a steering file, a hook file, and the agent chat running a task. Keep each on screen for about 3 seconds. Do not show tokens, emails or private paths.
2. Trim it to 18 seconds and save it as `demo-video/assets/kiro-ide.mp4` (H.264, no audio, 30 fps):
   `ffmpeg -i your-recording.mp4 -t 18 -vf "scale=1920:1080,fps=30,format=yuv420p" -an -c:v libx264 -crf 17 demo-video/assets/kiro-ide.mp4`
3. Render again from `demo-video/`: `HYPERFRAMES_CACHE_DIR=$HOME/.hf-cache npx hyperframes render --quality delivery -o ../out/demo/ghoststack-demo.mp4`

## Re-record the app scenes

Start the dev server (`npm run dev`) and Ollama (`OLLAMA_ORIGINS="http://127.0.0.1:5173" ollama serve`, model `gemma3:4b`), then `node scripts/demo/record.mjs all`. Clips land in `out/demo/clips/`. Then `bash scripts/demo/normalize.sh` and render as above. The AI clip timing assumes the model wait sits between raw seconds 14 and 32; adjust the trim values in the script if yours differs.

## YouTube

Upload as Public. Title: "GhostStack: HyperCard resurrected, built with Kiro (Kiroween 2026)". The first line of the description is the app URL, then the repo URL. Add captions or a transcript from the voiceover table above.
