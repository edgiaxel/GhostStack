# Demo video: timeline and voiceover
Final cut: 1:37.9, 1920x1080, under the 3:00 limit. Built from real recordings of the running app (`scripts/demo/record.mjs` drives a real browser, the AI scene calls a real local Ollama model, gemma3:4b) and a real recording of the Kiro IDE. Nothing is mocked.
Audio: the voiceover `docs/VO.mp4` (audio only) with its pauses shortened, and the background track `docs/Pale_Winter.mp3` at 25% volume, faded in and out. The music is "Pale Winter" from OpenTracks (formerly DOVA-SYNDROME), free for background use in videos, commercial or not, without credit (credit is welcome and is in the YouTube description). The licence forbids redistributing the file, so `docs/Pale_Winter.mp3` is in `.gitignore`. Subtitles are burned into the picture and also shipped as `docs/ghoststack-demo.en.srt`.
| Time | On screen | Voiceover (as recorded) |
|---|---|---|
| 0:00 to 0:08.7 | Title: GhostStack, card-based apps resurrected | "Do you remember that anyone used to be able to build a small app out of cards? That idea faded from modern machines. So GhostStack brings it back." |
| 0:08.7 to 0:16.8 | The live GhostStack app: a branching quiz from a template, played in preview | "This is the live GhostStack app. I pick a template, open the preview, and play. Answer wrong, try again. Answer right, the next card." |
| 0:16.8 to 0:26 | Editor: select a button, Blocks, then GhostScript | "Each element has behaviors. I edit them as blocks or as a small script called GhostScript. Both change the same safe tree. No eval, no generated JavaScript." |
| 0:26 to 0:40.9 | AI panel, local Ollama model, plan review, approve, undo | "AI is optional. Here, a local model on my PC, Ollama with gemma3. I ask for a result card. The plan is checked on a copy of the project, then shown in plain sentences. Nothing changes until I approve. One approval is one undo step, so I can revert it." |
| 0:40.9 to 0:48.5 | Export web app, then the exported app running from a file | "Then I export a standalone web app. It opens from a file with no editor, no server and no AI." |
| 0:48.5 to 0:50.3 | Built with Kiro | "Now, how it was built." |
| 0:50.3 to 0:56.2 | Kiro IDE recording: the write-guard hook, then the task list of a spec | "I built it in the Kiro IDE. The agent works in the repository while hooks and tests check every turn." |
| 0:56.2 to 1:23.6 | Cards: Specs, Steering, Hooks, Custom agents, Property tests, MCP | "Eleven specs turn each chunk into requirements, design and tasks. Ten steering files carry the rules. Four hooks block secrets and eval before they are written, and typecheck after each turn. Three custom agents split the work across git worktrees. Property tests found a card id that broke export, so it is fixed at the domain boundary. And GhostStack has its own MCP server, so an outside agent can propose a change that still waits for my approval." |
| 1:23.6 to 1:29.1 | Numbers | "820 unit and property tests, 87 browser flows, and zero audit findings." |
| 1:29.1 to 1:37.9 | Outro with the URLs | "This is GhostStack. Open source, live on the web, and built with Kiro for the Resurrection category. Thank you, and try it now." |
The app clips were sped up to fit the voiceover: quiz 1.7x, editor 1.75x, AI 1.95x, export 1.8x. The files are `demo-video/assets/*-fit.mp4`. The Kiro clip is `demo-video/assets/kiro-ide-vo.mp4`, cut from `docs/Kiro_Hook&Spec.mp4` (hooks at 0:03, task list at 0:40) with a box over the `.env` editor tab.
## Render again
1. Silent picture: `cd demo-video && HYPERFRAMES_CACHE_DIR=$HOME/.hf-cache npx hyperframes render --quality delivery -o ../out/demo/silent.mp4`
2. Tighten the voiceover (cut silences over 0.45 s down to 0.2 s, keep 0.25 s before the first word and 0.8 s after the last), then mix. The mix used: voice at full level, music `volume=0.25`, fade in 1.5 s, fade out 3.4 s from 94.4 s, `amix` with `normalize=0`, and `alimiter`.
## Replace the Kiro clip with your own recording

The Kiro clip comes from `docs/Kiro_Hook&Spec.mp4` (earlier cuts used `docs/Kiro_IDE.mp4`). To use a better recording:

1. Record your Kiro IDE at 1920x1080. Show, in this order: the `.kiro` folder in the file tree, a spec (`requirements.md`, `design.md`, `tasks.md`), a steering file, a hook file, and the agent chat running a task. Keep each on screen for about 3 seconds. Do not show tokens, emails, private paths or the contents of `.env`.
2. Trim it to 18 seconds and save it as `demo-video/assets/kiro-ide.mp4` (H.264, no audio, 30 fps):
   `ffmpeg -i your-recording.mp4 -t 18 -vf "scale=1920:1080,fps=30,format=yuv420p" -an -c:v libx264 -crf 17 demo-video/assets/kiro-ide.mp4`
3. Render again from `demo-video/`: `HYPERFRAMES_CACHE_DIR=$HOME/.hf-cache npx hyperframes render --quality delivery -o ../out/demo/ghoststack-demo.mp4`

## Re-record the app scenes

Start the dev server (`npm run dev`) and Ollama (`OLLAMA_ORIGINS="http://127.0.0.1:5173" ollama serve`, model `gemma3:4b`), then `node scripts/demo/record.mjs all`. Clips land in `out/demo/clips/`. Then `bash scripts/demo/normalize.sh` and render as above. The AI clip timing assumes the model wait sits between raw seconds 14 and 32; adjust the trim values in the script if yours differs.

## YouTube

Upload as Public. Title: "GhostStack: card-based apps, resurrected, built with Kiro (Kiroween 2026)". The first line of the description is the app URL, then the repo URL. Add captions or a transcript from the voiceover table above.
