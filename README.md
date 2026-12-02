# meteor-rush-game

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/kingbuno-source/meteor-rush-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/kingbuno-source/meteor-rush-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

**Meteor Rush** is a tiny browser space shooter built by an AI coding agent from a single prompt for the [$100 make.fun bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800). Pilot a starship, blast 3 meteor sizes with HP and damage numbers, collect star shards to build a combo multiplier to x8, keep your shield meter up, grab 5 power-ups, and survive 12 escalating waves — a 400-HP Dreadnought drops in every 5th wave. One HTML file, one canvas, keyboard, mouse and touch controls, with a start screen, a game-over screen with final score and full stats, a saved best score, and synthesized WebAudio sound effects.

## The prompt

> "Build a tiny browser game called Meteor Rush: pilot a starship, blast falling meteors, collect star shards to build a combo multiplier, keep your shield up, and survive escalating waves; include a start screen, a game-over screen with best score saved, and simple sound effects. One single HTML file, canvas, keyboard and touch controls."

## Run it

```sh
python3 -m http.server
```

Then open http://localhost:8000/meteor-rush.html in any browser. Press Space to fly. Steer with Arrow keys / A D, or drag with mouse or touch. Add `?autoplay=1` to watch the game play itself.

## How it plays

- **Score** — meteors pay 50 / 100 / 200 by size, times your combo (x1–x8) and x2 while Double Score is active. Shards pay 25 x combo. Wave clear pays +500.
- **Lives & shield** — 3 lives, shield starts at 100. A meteor hit costs 25 shield; at 0 shield you lose a life and the shield resets to 60 with 2 seconds of invulnerability. Shards restore 6 shield each.
- **Combo** — every shard raises the combo by 1 (max x8); the combo bar lasts 4 seconds and resets when it runs out or you take a hit.
- **Power-ups** — destroyed meteors drop Rapid Fire (10s), Spread Shot (10s), Double Score (10s), Slow Time (8s) and Shield +40.
- **Waves** — each wave asks you to destroy more meteors (15, then +5 a wave) and collect 20 shards. Clear wave 12 and the mission is complete.
- **Dreadnought** — every 5th wave a 400-HP boss meteor with its own HP bar; destroying it pays 2000.

## The entry

`main.ts` (Node 22, standard library only) copies `POST.json` — the address of the X video post about this build — into the output directory for the grader. The video shows the prompt, the agent building the game, and the finished game running, and ends with make.fun's referral end card.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tj9qhgkg&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
