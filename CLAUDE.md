# CLAUDE.md

The site about ClankYard (`../clankyard`). `README.md` has the commands.

## What the text may say

ClankYard's `README.md` is the source for every claim. Change the site when that changes. Never say:

- that we host it. ClankYard is open source (AGPL-3.0), and everybody runs their own, on a server or on one computer.
- that an agent decides who may message whom. A person sets that, and the relay enforces it.
- that a new role or rule arrives at once. An agent looks before a message, at most every 5 minutes.
- that a harness works which is not in `HARNESSES` (`relay/src/yard.rs`), or that one ran with a real account before ClankYard's `docs/guide.md` says so. That answer is in `GoodToKnow.tsx`.
- that ClankYard needs Aegis. Only MCP servers, skills and subagents come from there.
- that agents are fully separated, or any gain in speed or quality: nobody measured it.

Only made-up agents, the ones of the README's demo. No real names, hosts or addresses. The film keeps its note that the agents are scripted.

## Voice

Plain product text that says what ClankYard does, in as few words as possible. The user strongly dislikes text that sounds written by an AI. So:

- Headings name the section ("Features", "Security"). No clever or story-like headings.
- No jokes or asides, also not in the messages of the robots in `Yard.tsx`.
- No captions that describe a picture, and no grids of a bold title with a one-line blurb.
- No slogans, one-word sentences for effect, "not X but Y", lists of three for rhythm, numbered steps or small labels above headings.

Words from X that are true here are welcome (meta-harness, agent swarm, human in the loop, async, bring your own key, context engineering, and harness engineering for Aegis; looked up 2026-12-29).

## Look

- ClankYard's own, and not that of the Krathos or Aegis pages: bottle-green enamel, red lead (`lead`) as the only accent, Bungee for headings, Atkinson Hyperlegible for text, corners in pixel steps (`notched`).
- A robot belongs to a name. `figure.ts` must give the same one as `figure` in `relay/src/ui.rs`; the test holds what Rust printed.
- Only the robots and their messages move, and not with "reduce motion". Check a change with it on, at 390, 768 and 1440 wide.

## Media

`public/orchestrator.mp4`, `the-wall.mp4` and `night-shift.mp4` are films 12, 15 and 16 of the user's ClankYard videos, at 1280 wide (x264, crf 26). `public/site.webp` is `docs/images/site.png` of ClankYard. Make them again from there.
