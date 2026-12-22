# PaveBench Leaderboard

Latency class: **INSTANT** = p95 wall-clock <= 10 s, **FAST** <= 60 s, **BATCH** > 60 s. The INSTANT badge additionally requires full automation (no human in the loop), pass rate >= 90% over >= 20 reviewed-gold cases spanning >= 2 GSD tiers. See docs/proving-instant-takeoff.md.

*Cases* reads `lots x tries` when each lot was attempted more than once; every attempt is scored. *Valid* is the share of attempts that returned a usable polygon (simple outer ring, holes inside it and apart, every vertex on the image). *App-valid* is the share the submitting application's own validator accepted, when the submission reports it.

## Composite: full takeoff (lot outline + stall count + striping)

Mean of the three job scores on 0-1 (outline mean IoU, stall count accuracy, judged stripe usability / 10), for systems that ran all three jobs with the same configuration. Cost and time are for all three jobs on one lot. The stripe component is judged, not gold-scored.

| # | System | Composite | Outline IoU | Stall accuracy | Stripe usability | Time / lot | Cost / lot |
|---|---|---|---|---|---|---|---|
| 1 | GPT-6 Astra | 0.833 | 0.882 | 87.8% | 7.4 | 345 s | $1.418 |
| 2 | Claude Opus 5.6, effort high | 0.808 | 0.904 | 86.2% | 6.6 | 232 s | $0.687 |
| 3 | Claude Opus 5.6 | 0.805 | 0.907 | 87.0% | 6.4 | 184 s | $0.575 |
| 4 | Claude Opus 5.6, image at 1568 px | 0.793 | 0.900 | 77.9% | 7.0 | 150 s | $0.477 |
| 5 | Claude Opus 5.6, effort high, image at 1568 px | 0.781 | 0.914 | 75.1% | 6.8 | 182 s | $0.561 |
| 6 | Claude Sonnet 5.6, image at 1568 px | 0.776 | 0.902 | 83.1% | 6.0 | 125 s | $0.255 |
| 7 | Claude Sonnet 5.6 | 0.768 | 0.840 | 89.3% | 5.7 | 151 s | $0.301 |
| 8 | GPT-6.2 Sol, Ultrafast tier | 0.759 | 0.899 | 68.9% | 6.9 | 71 s | $1.044 |
| 9 | GPT-6.3 Astra, Fast tier | 0.756 | 0.819 | 77.0% | 6.8 | 98 s | $1.179 |
| 10 | GPT-6.2 Astra, Ultrafast tier | 0.752 | 0.896 | 73.1% | 6.3 | 55 s | $2.931 |
| 11 | GPT-6.1 Sol | 0.742 | 0.652 | 89.1% | 6.8 | 284 s | $0.266 |
| 12 | Gemini 4 Hydrogen, 0-1000 grid | 0.728 | 0.862 | 89.3% | 4.3 | 120 s | $0.255 |
| 13 | Gemini 4 Argon, 0-1000 grid | 0.723 | 0.652 | 92.1% | 6.0 | 120 s | $0.183 |
| 14 | Claude Fable 5.1 | 0.627 | 0.773 | 85.8% | 2.5 | 256 s | $1.509 |
| 15 | Claude Fable 5.1, image at 1568 px | 0.606 | 0.706 | 79.8% | 3.1 | 252 s | $1.384 |
| 16 | Gemini 4 Carbon, 0-1000 grid | 0.602 | 0.816 | 83.7% | 1.5 | 565 s | $0.505 |
| 17 | Muse Wonder | 0.592 | 0.788 | 76.7% | 2.2 | 115 s | - |
| 18 | Muse Wonder Full | 0.586 | 0.748 | 82.4% | 1.9 | 282 s | - |
| 19 | Gemini 4 Argon, pixel prompt (held off frontier) | 0.573 | 0.361 | 95.1% | 4.1 | 178 s | $0.237 |
| 20 | Claude Opus 5.5, image at 1568 px | 0.565 | 0.838 | 39.8% | 4.6 | 112 s | $0.331 |
| 21 | GPT-6 Sol | 0.486 | 0.570 | 58.0% | 3.1 | 96 s | $0.227 |
| 22 | Gemini 4 Argon, pixel prompt, ultra image (held off frontier) | 0.468 | 0.409 | 76.1% | 2.3 | 131 s | $0.240 |
| 23 | Claude Opus 5.5 | 0.462 | 0.695 | 42.1% | 2.7 | 113 s | $0.368 |
| 24 | Claude Sonnet 5.5, image at 1568 px | 0.297 | 0.556 | 18.2% | 1.5 | 16 s | $0.046 |
| 25 | Claude Haiku 5.5, image at 1568 px | 0.293 | 0.617 | 13.0% | 1.3 | 30 s | $0.005 |
| 26 | Claude Sonnet 5.5 | 0.268 | 0.569 | 16.1% | 0.8 | 17 s | $0.054 |
| 27 | Claude Haiku 5.5 | 0.237 | 0.570 | 8.6% | 0.5 | 28 s | $0.005 |
| 28 | GPT-6 Luna | 0.208 | 0.433 | 6.6% | 1.2 | 65 s | $0.008 |

![frontier-composite-cost.svg](frontier-composite-cost.svg)

Frontier: Claude Haiku 5.5, image at 1568 px → Claude Sonnet 5.5, image at 1568 px → Gemini 4 Argon, 0-1000 grid → Gemini 4 Hydrogen, 0-1000 grid → Claude Sonnet 5.6, image at 1568 px → Claude Opus 5.6, image at 1568 px → Claude Opus 5.6 → Claude Opus 5.6, effort high → GPT-6 Astra

## Paved-area takeoff

| System | Track | Automation | Cases | Pass | Valid | App-valid | mean IoU | median areaΔ | p90 areaΔ | cutout recov. | p50 latency | p95 latency | Latency class | mean cost | INSTANT |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Claude Opus 5.6, effort high, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 9/12 | 100.0% | 100.0% | 0.914 | 1.8% | 6.4% | 56.6% | 20.9 s | 44.3 s | FAST | $0.067 | - |
| Claude Opus 5.6 | vlm_polygon | full_auto | 4 x 3 | 7/12 | 100.0% | 100.0% | 0.907 | 2.8% | 10.8% | 79.8% | 29.0 s | 40.7 s | FAST | $0.084 | - |
| Claude Opus 5.6, effort high | vlm_polygon | full_auto | 4 x 3 | 8/12 | 100.0% | 100.0% | 0.904 | 2.8% | 8.8% | 88.5% | 36.6 s | 59.1 s | FAST | $0.114 | - |
| Claude Sonnet 5.6, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 6/12 | 100.0% | 100.0% | 0.902 | 2.5% | 6.5% | 62.4% | 23.7 s | 37.1 s | FAST | $0.039 | - |
| Claude Opus 5.6, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 7/12 | 100.0% | 100.0% | 0.900 | 1.9% | 7.0% | 70.9% | 17.7 s | 22.6 s | FAST | $0.049 | - |
| GPT-6.2 Sol, Ultrafast tier | vlm_polygon | full_auto | 4 x 3 | 9/12 | 100.0% | 100.0% | 0.899 | 3.6% | 4.7% | 89.0% | 27.5 s | 33.3 s | FAST | $0.279 | - |
| Gemini 4 Carbon, grid, 1 retry | vlm_polygon | full_auto | 4 x 3 | 9/12 | 100.0% | 100.0% | 0.898 | 2.2% | 5.6% | 54.2% | 285.4 s | 736.1 s | BATCH | $0.271 | - |
| GPT-6.2 Astra, Ultrafast tier | vlm_polygon | full_auto | 4 x 3 | 6/12 | 100.0% | 100.0% | 0.896 | 1.6% | 5.7% | 88.6% | 18.3 s | 22.6 s | FAST | $0.637 | - |
| GPT-6 Astra | vlm_polygon | full_auto | 4 x 3 | 6/12 | 100.0% | 100.0% | 0.882 | 4.9% | 11.7% | 88.8% | 64.6 s | 80.7 s | BATCH | $0.450 | - |
| Gemini 4 Argon, grid, high thinking, geometry hint + 1 retry | vlm_polygon | full_auto | 4 x 3 | 8/12 | 100.0% | 100.0% | 0.881 | 3.6% | 7.3% | 59.5% | 124.9 s | 210.8 s | BATCH | $0.127 | - |
| Gemini 4 Argon, grid, high thinking | vlm_polygon | full_auto | 4 x 3 | 8/12 | 100.0% | 100.0% | 0.877 | 2.9% | 15.3% | 64.6% | 112.4 s | 215.8 s | BATCH | $0.131 | - |
| Gemini 4 Hydrogen, 0-1000 grid | vlm_polygon | full_auto | 4 x 3 | 4/12 | 100.0% | 100.0% | 0.862 | 6.2% | 11.7% | 48.2% | 40.9 s | 54.9 s | FAST | $0.070 | - |
| Gemini 4 Hydrogen, grid, 1 retry | vlm_polygon | full_auto | 4 x 3 | 3/12 | 100.0% | 100.0% | 0.855 | 5.0% | 10.4% | 49.0% | 43.7 s | 54.0 s | FAST | $0.078 | - |
| Gemini 4 Argon, grid, geometry hint + 1 retry | vlm_polygon | full_auto | 4 x 3 | 6/12 | 100.0% | 100.0% | 0.846 | 2.5% | 14.2% | 64.5% | 35.1 s | 50.6 s | FAST | $0.043 | - |
| Claude Sonnet 5.6 | vlm_polygon | full_auto | 4 x 3 | 7/12 | 91.7% | 91.7% | 0.840 | 3.1% | 6.0% | 80.8% | 22.4 s | 40.1 s | FAST | $0.047 | - |
| Claude Opus 5.5, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 3/12 | 100.0% | 100.0% | 0.838 | 2.1% | 14.9% | 49.0% | 18.6 s | 33.1 s | FAST | $0.048 | - |
| GPT-6.3 Astra, Fast tier | vlm_polygon | full_auto | 4 x 3 | 6/12 | 91.7% | 91.7% | 0.819 | 3.0% | 9.9% | 80.5% | 34.9 s | 42.5 s | FAST | $0.297 | - |
| Gemini 4 Carbon, 0-1000 grid | vlm_polygon | full_auto | 11 | 9/11 | 90.9% | 90.9% | 0.816 | 3.7% | 4.5% | 45.9% | 190.0 s | 282.1 s | BATCH | $0.179 | - |
| Muse Wonder | vlm_polygon | full_auto | 4 x 3 | 3/12 | 100.0% | 100.0% | 0.788 | 5.4% | 16.4% | 48.0% | 52.7 s | 75.0 s | BATCH | - | - |
| Claude Fable 5.1 | vlm_polygon | full_auto | 4 x 3 | 1/12 | 100.0% | 100.0% | 0.773 | 6.6% | 15.0% | 32.6% | 31.1 s | 44.2 s | FAST | $0.182 | - |
| Muse Wonder Full | vlm_polygon | full_auto | 4 x 3 | 5/12 | 91.7% | 100.0% | 0.748 | 3.0% | 19.4% | 50.5% | 109.5 s | 174.5 s | BATCH | - | - |
| Claude Fable 5.1, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 0/12 | 91.7% | 91.7% | 0.706 | 3.0% | 12.3% | 43.8% | 33.0 s | 39.6 s | FAST | $0.143 | - |
| Gemini 4 Argon, grid, ultra image | vlm_polygon | full_auto | 4 x 3 | 5/12 | 83.3% | 83.3% | 0.704 | 6.8% | 100.0% | 55.2% | 32.5 s | 67.2 s | BATCH | $0.046 | - |
| Claude Opus 5.5 | vlm_polygon | full_auto | 4 x 3 | 3/12 | 83.3% | 91.7% | 0.695 | 4.9% | 100.0% | 50.6% | 19.5 s | 40.6 s | FAST | $0.054 | - |
| Gemini 4 Argon, 0-1000 grid | vlm_polygon | full_auto | 4 x 3 | 6/12 | 75.0% | 75.0% | 0.652 | 3.4% | 100.0% | 50.2% | 28.5 s | 79.0 s | BATCH | $0.043 | - |
| GPT-6.1 Sol | vlm_polygon | full_auto | 4 x 3 | 5/12 | 75.0% | 75.0% | 0.652 | 6.2% | 100.0% | 64.4% | 59.8 s | 102.3 s | BATCH | $0.089 | - |
| Claude Haiku 5.5, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 0/12 | 100.0% | 100.0% | 0.617 | 5.0% | 95.5% | 15.7% | 8.7 s | 11.3 s | FAST | $0.001 | - |
| Claude Haiku 5.5 | vlm_polygon | full_auto | 4 x 3 | 0/12 | 100.0% | 100.0% | 0.570 | 11.8% | 94.8% | 2.6% | 10.8 s | 12.2 s | FAST | $0.002 | - |
| GPT-6 Sol | vlm_polygon | full_auto | 4 x 3 | 3/12 | 75.0% | 66.7% | 0.570 | 16.6% | 100.0% | 48.5% | 35.9 s | 51.4 s | FAST | $0.095 | - |
| Claude Sonnet 5.5 | vlm_polygon | full_auto | 4 x 3 | 0/12 | 75.0% | 75.0% | 0.569 | 9.8% | 100.0% | 14.3% | 4.3 s | 5.0 s | INSTANT | $0.014 | - |
| Claude Sonnet 5.5, image at 1568 px | vlm_polygon | full_auto | 4 x 3 | 3/12 | 66.7% | 66.7% | 0.556 | 17.2% | 100.0% | 37.4% | 5.2 s | 7.5 s | INSTANT | $0.011 | - |
| GPT-6 Luna | vlm_polygon | full_auto | 4 x 3 | 1/12 | 58.3% | 66.7% | 0.433 | 22.2% | 100.0% | 2.0% | 27.1 s | 30.7 s | FAST | $0.005 | - |
| Gemini 4 Argon, pixel prompt, ultra image | vlm_polygon | full_auto | 4 x 3 | 1/12 | 50.0% | 50.0% | 0.409 | 56.2% | 100.0% | 31.6% | 43.4 s | 102.9 s | BATCH | $0.067 | - |
| Gemini 4 Argon, pixel prompt | vlm_polygon | full_auto | 4 x 3 | 3/12 | 50.0% | 58.3% | 0.361 | 79.9% | 100.0% | 22.1% | 83.1 s | 138.7 s | BATCH | $0.088 | - |

Notes:

- **Claude Opus 5.6, effort high, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back); effort high on all three jobs and max_tokens 128,000. Run 2026-12-21.
- **Claude Opus 5.6**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls. Same adapter and settings as the Claude Opus 5.5 row. Price $4/$20 per MTok (Anthropic pricing page, read 2026-12-21). Run 2026-12-21.
- **Claude Opus 5.6, effort high**: Full image resolution; structured output; effort high on all three jobs (stall counts included) and max_tokens 128,000. Otherwise the same as the Claude Opus 5.6 row. Run 2026-12-21.
- **Claude Sonnet 5.6, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back); otherwise the same as the Claude Sonnet 5.6 row. Run 2026-12-21.
- **Claude Opus 5.6, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back); otherwise the same as the Claude Opus 5.6 row. Run 2026-12-21.
- **GPT-6.2 Sol, Ultrafast tier**: All three jobs on the Ultrafast tier (service_tier ultrafast; requested and returned tier recorded per call); same prompt and reasoning effort as GPT-6 Astra. Cost at the list price $12/$60 per MTok ($0.60 cached input), six times the standard $2/$10. OpenAI shows a promotional Ultrafast price of $6/$30 through 2027-02-28, which halves the cost shown (OpenAI pricing page, 2026-11-17). Run 2026-11-17.
- **Gemini 4 Carbon, grid, 1 retry**: Grid prompt; re-asked once when the draft failed validation or was cut off (cost and time of both attempts counted). Cost at the introductory price $2/$10 per MTok, valid through 2026-11-30; from 2026-12-01 it is $4/$20, which doubles the cost shown (Google AI Studio pricing page, 2026-11-13). Run 2026-11-11.
- **GPT-6.2 Astra, Ultrafast tier**: All three jobs on the Ultrafast tier (service_tier ultrafast; requested and returned tier recorded per call); same prompt and reasoning effort as GPT-6 Astra. Cost at the list price $48/$240 per MTok ($2.40 cached input), six times the standard $8/$40. OpenAI shows a promotional Ultrafast price of $24/$120 through 2027-02-28, which halves the cost shown (OpenAI pricing page, 2026-11-17). Run 2026-11-17.
- **GPT-6 Astra**: Reference system for the judged task. Priority tier; reasoning effort medium (low for stall counts).
- **Gemini 4 Argon, grid, high thinking, geometry hint + 1 retry**: The two strongest outline levers together.
- **Gemini 4 Argon, grid, high thinking**: Grid prompt, thinkingLevel high.
- **Gemini 4 Hydrogen, 0-1000 grid**: Same request as the Gemini 4 Argon 0-1000 grid row (prompt built for a 1000x1000 frame; answer scaled to pixels). Price $1.50/$7.50 per MTok, thinking billed as output (Google AI Studio pricing page, 2026-11-13). Run 2026-11-12.
- **Gemini 4 Hydrogen, grid, 1 retry**: Grid prompt; re-asked once when the draft failed validation (cost and time of both attempts counted). Price $1.50/$7.50 per MTok, thinking billed as output (Google AI Studio pricing page, 2026-11-13). Run 2026-11-12.
- **Gemini 4 Argon, grid, geometry hint + 1 retry**: Grid prompt plus a geometry-rules sentence; re-asked once when the draft failed validation (cost and time of both attempts counted).
- **Claude Sonnet 5.6**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls. Same adapter and settings as the Claude Sonnet 5.5 row. Price $2/$10 per MTok (Anthropic pricing page, read 2026-12-21). Run 2026-12-21.
- **Claude Opus 5.5, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **GPT-6.3 Astra, Fast tier**: All three jobs on the Fast tier (service_tier priority; requested and returned tier recorded per call); same prompt and reasoning effort as GPT-6 Astra. GPT-6.3 Astra has no Ultrafast tier, so Fast is its fastest setup. Price $16/$80 per MTok ($0.80 cached input), twice the standard $8/$40 (OpenAI pricing page, 2026-12-11). Run 2026-12-11.
- **Gemini 4 Carbon, 0-1000 grid**: Same request as the Gemini 4 Argon 0-1000 grid row (prompt built for a 1000x1000 frame; answer scaled to pixels). Stops at 32,768 output tokens, answer and thinking together, so some answers were cut off. Cost at the introductory price $2/$10 per MTok, valid through 2026-11-30; from 2026-12-01 it is $4/$20, which doubles the cost shown (Google AI Studio pricing page, 2026-11-13). Run 2026-11-11.
- **Muse Wonder**: Through the muse exec CLI (contributor mode off) with --output-schema; image resized to 1568 px. The CLI reports no tokens, so no cost (API list price $4/$20 per MTok).
- **Claude Fable 5.1**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **Muse Wonder Full**: Through the muse exec CLI (contributor mode off) with --output-schema; image resized to 1568 px. Subscription-only model: no per-call cost.
- **Claude Fable 5.1, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **Gemini 4 Argon, grid, ultra image**: Grid prompt, per-part ultra_high media resolution.
- **Claude Opus 5.5**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **Gemini 4 Argon, 0-1000 grid**: Prompt built for a 1000x1000 frame; answer scaled to pixels.
- **GPT-6.1 Sol**: Same prompt and settings as GPT-6 Astra. Price $2/$10 per MTok from secondary sources.
- **Claude Haiku 5.5, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **Claude Haiku 5.5**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **GPT-6 Sol**: Same prompt and settings as GPT-6 Astra. Price $2/$10 per MTok from secondary sources.
- **Claude Sonnet 5.5**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **Claude Sonnet 5.5, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **GPT-6 Luna**: Same prompt and settings as GPT-6 Astra. Price $0.10/$0.50 per MTok from secondary sources.
- **Gemini 4 Argon, pixel prompt, ultra image**: Pixel prompt with per-part ultra_high media resolution; same mixed-axis fault.
- **Gemini 4 Argon, pixel prompt**: Pixel-coordinate prompt; often answers one or both axes on its 0-1000 grid.

## Stall counting

| System | Automation | Cases | Pass (±10%) | mean |countΔ| | median |countΔ| | p90 |countΔ| | App-valid | precision | recall | median loc. err | p50 latency | p95 latency | Latency class | mean cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Gemini 4 Argon, pixel prompt | full_auto | 5 x 3 | 13/15 | 4.9% | 3.6% | 12.5% | 80.0% | - | - | - | 25.7 s | 57.7 s | FAST | $0.049 |
| Gemini 4 Argon, grid, 1 retry | full_auto | 5 x 3 | 11/15 | 7.4% | 6.4% | 19.6% | 100.0% | - | - | - | 29.8 s | 63.7 s | BATCH | $0.052 |
| Gemini 4 Argon, 0-1000 grid | full_auto | 5 x 3 | 11/15 | 7.9% | 7.7% | 19.6% | 86.7% | - | - | - | 25.8 s | 49.7 s | FAST | $0.043 |
| Claude Sonnet 5.6 | full_auto | 5 x 3 | 7/15 | 10.7% | 11.7% | 19.6% | 100.0% | - | - | - | 34.8 s | 54.5 s | FAST | $0.080 |
| Gemini 4 Hydrogen, 0-1000 grid | full_auto | 5 x 3 | 8/15 | 10.7% | 7.7% | 20.5% | 100.0% | - | - | - | 21.0 s | 37.6 s | FAST | $0.052 |
| GPT-6.1 Sol | full_auto | 5 x 3 | 5/15 | 10.9% | 11.5% | 18.8% | 100.0% | - | - | - | 38.7 s | 47.1 s | FAST | $0.069 |
| Gemini 4 Hydrogen, grid, 1 retry | full_auto | 5 x 3 | 7/15 | 11.2% | 10.5% | 22.3% | 100.0% | - | - | - | 25.2 s | 32.1 s | FAST | $0.050 |
| Gemini 4 Argon, grid, high thinking | full_auto | 13 | 8/13 | 12.0% | 8.2% | 17.9% | 100.0% | - | - | - | 154.7 s | 189.5 s | BATCH | $0.165 |
| GPT-6 Astra | full_auto | 5 x 3 | 6/15 | 12.2% | 15.1% | 20.5% | 100.0% | - | - | - | 37.7 s | 52.6 s | FAST | $0.396 |
| Gemini 4 Carbon, grid, 1 retry | full_auto | 5 x 3 | 9/15 | 12.3% | 9.6% | 20.5% | 93.3% | - | - | - | 35.5 s | 92.2 s | BATCH | $0.040 |
| Gemini 4 Hydrogen, grid, agentic | full_auto | 5 x 3 | 7/15 | 12.8% | 10.5% | 30.4% | 100.0% | - | - | - | 45.6 s | 66.2 s | BATCH | $0.140 |
| Gemini 4 Carbon, grid, agentic | full_auto | 5 x 3 | 6/15 | 12.8% | 12.3% | 26.6% | 100.0% | - | - | - | 152.5 s | 328.9 s | BATCH | $0.191 |
| Claude Opus 5.6 | full_auto | 5 x 3 | 6/15 | 13.0% | 12.3% | 35.5% | 100.0% | - | - | - | 45.5 s | 93.9 s | BATCH | $0.170 |
| Claude Opus 5.6, effort high | full_auto | 5 x 3 | 6/15 | 13.8% | 12.3% | 33.9% | 100.0% | - | - | - | 54.4 s | 112.4 s | BATCH | $0.201 |
| Claude Fable 5.1 | full_auto | 5 x 3 | 7/15 | 14.2% | 10.3% | 32.9% | 100.0% | - | - | - | 54.0 s | 89.4 s | BATCH | $0.364 |
| Gemini 4 Argon, grid, ultra image | full_auto | 5 x 3 | 7/15 | 15.3% | 11.0% | 45.6% | 86.7% | - | - | - | 31.3 s | 73.6 s | BATCH | $0.052 |
| Gemini 4 Carbon, 0-1000 grid | full_auto | 5 x 3 | 10/15 | 16.3% | 9.6% | 41.1% | 80.0% | - | - | - | 32.8 s | 55.2 s | FAST | $0.032 |
| Claude Sonnet 5.6, image at 1568 px | full_auto | 5 x 3 | 6/15 | 16.9% | 15.1% | 48.4% | 100.0% | - | - | - | 32.8 s | 62.7 s | BATCH | $0.075 |
| Muse Wonder Full | full_auto | 14 | 6/14 | 17.6% | 14.4% | 49.6% | 100.0% | - | - | - | 85.4 s | 145.2 s | BATCH | - |
| Claude Fable 5.1, image at 1568 px | full_auto | 5 x 3 | 5/15 | 20.2% | 21.4% | 31.5% | 100.0% | - | - | - | 46.3 s | 101.7 s | BATCH | $0.347 |
| GPT-6.2 Astra, Fast tier | full_auto | 5 x 3 | 6/15 | 21.1% | 14.3% | 67.7% | 100.0% | - | - | - | 16.8 s | 27.1 s | FAST | $0.200 |
| Claude Opus 5.6, image at 1568 px | full_auto | 5 x 3 | 6/15 | 22.1% | 13.7% | 83.9% | 100.0% | - | - | - | 39.2 s | 102.1 s | BATCH | $0.157 |
| GPT-6.3 Astra, Fast tier | full_auto | 5 x 3 | 7/15 | 23.0% | 15.1% | 100.0% | 100.0% | - | - | - | 12.6 s | 19.8 s | FAST | $0.175 |
| Muse Wonder | full_auto | 14 | 1/14 | 23.3% | 20.5% | 42.7% | 100.0% | - | - | - | 29.2 s | 43.3 s | FAST | - |
| Gemini 4 Argon, pixel prompt, ultra image | full_auto | 5 x 3 | 8/15 | 23.9% | 6.8% | 76.6% | 73.3% | - | - | - | 29.6 s | 84.0 s | BATCH | $0.057 |
| Claude Opus 5.6, effort high, image at 1568 px | full_auto | 5 x 3 | 7/15 | 24.9% | 11.0% | 87.9% | 100.0% | - | - | - | 45.0 s | 114.0 s | BATCH | $0.177 |
| GPT-6.2 Astra, Ultrafast tier | full_auto | 5 x 3 | 4/15 | 26.9% | 18.8% | 81.9% | 100.0% | - | - | - | 8.0 s | 13.5 s | FAST | $0.521 |
| GPT-6.2 Sol, Fast tier | full_auto | 5 x 3 | 3/15 | 28.4% | 19.2% | 79.4% | 100.0% | - | - | - | 16.2 s | 28.9 s | FAST | $0.049 |
| GPT-6.2 Sol, Ultrafast tier | full_auto | 5 x 3 | 3/15 | 31.1% | 17.9% | 94.8% | 100.0% | - | - | - | 9.3 s | 12.9 s | FAST | $0.140 |
| GPT-6 Sol | full_auto | 5 x 3 | 1/15 | 42.0% | 22.3% | 100.0% | 100.0% | - | - | - | 11.6 s | 19.0 s | FAST | $0.044 |
| Claude Opus 5.5 | full_auto | 5 x 3 | 4/15 | 57.9% | 88.4% | 100.0% | 46.7% | - | - | - | 12.3 s | 63.0 s | BATCH | $0.079 |
| Claude Opus 5.5, image at 1568 px | full_auto | 5 x 3 | 2/15 | 60.2% | 84.8% | 100.0% | 66.7% | - | - | - | 8.8 s | 24.1 s | FAST | $0.046 |
| Claude Sonnet 5.5, image at 1568 px | full_auto | 5 x 3 | 0/15 | 81.8% | 90.3% | 100.0% | 46.7% | - | - | - | 5.5 s | 10.3 s | FAST | $0.016 |
| Claude Sonnet 5.5 | full_auto | 5 x 3 | 0/15 | 83.9% | 98.7% | 100.0% | 26.7% | - | - | - | 4.5 s | 12.1 s | FAST | $0.020 |
| Claude Haiku 5.5, image at 1568 px | full_auto | 5 x 3 | 0/15 | 87.0% | 100.0% | 100.0% | 100.0% | - | - | - | 2.3 s | 17.2 s | FAST | $0.001 |
| Claude Haiku 5.5 | full_auto | 5 x 3 | 0/15 | 91.4% | 100.0% | 100.0% | 100.0% | - | - | - | 2.4 s | 12.2 s | FAST | $0.001 |
| GPT-6 Luna | full_auto | 5 x 3 | 0/15 | 93.4% | 100.0% | 100.0% | 100.0% | - | - | - | 5.7 s | 8.6 s | INSTANT | $0.001 |

Notes:

- **Gemini 4 Argon, pixel prompt**: Pixel-coordinate prompt; often answers one or both axes on its 0-1000 grid. Not on the frontier: its stall centers are often in the wrong place (mixed coordinate frames, checked on overlays); this set has no per-stall gold markers, so count-only scoring cannot see it.
- **Gemini 4 Argon, grid, 1 retry**: Grid prompt; re-asked once when the draft failed validation (cost and time of both attempts counted).
- **Gemini 4 Argon, 0-1000 grid**: Prompt built for a 1000x1000 frame; answer scaled to pixels.
- **Claude Sonnet 5.6**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls. Same adapter and settings as the Claude Sonnet 5.5 row. Price $2/$10 per MTok (Anthropic pricing page, read 2026-12-21). Run 2026-12-21.
- **Gemini 4 Hydrogen, 0-1000 grid**: Same request as the Gemini 4 Argon 0-1000 grid row (prompt built for a 1000x1000 frame; answer scaled to pixels). Price $1.50/$7.50 per MTok, thinking billed as output (Google AI Studio pricing page, 2026-11-13). Run 2026-11-12.
- **GPT-6.1 Sol**: Same prompt and settings as GPT-6 Astra. Price $2/$10 per MTok from secondary sources.
- **Gemini 4 Hydrogen, grid, 1 retry**: Grid prompt; re-asked once when the draft failed validation (cost and time of both attempts counted). Price $1.50/$7.50 per MTok, thinking billed as output (Google AI Studio pricing page, 2026-11-13). Run 2026-11-12.
- **Gemini 4 Argon, grid, high thinking**: Grid prompt, thinkingLevel high.
- **GPT-6 Astra**: Reference system for the judged task. Priority tier; reasoning effort medium (low for stall counts).
- **Gemini 4 Carbon, grid, 1 retry**: Grid prompt; re-asked once when the draft failed validation or was cut off (cost and time of both attempts counted). Cost at the introductory price $2/$10 per MTok, valid through 2026-11-30; from 2026-12-01 it is $4/$20, which doubles the cost shown (Google AI Studio pricing page, 2026-11-13). Run 2026-11-11.
- **Gemini 4 Hydrogen, grid, agentic**: Grid prompt in a function-calling loop of up to 8 turns with three tools: zoom (a crop of the image), check (the application validator, never the gold) and submit. Cost and time count every turn. Price $1.50/$7.50 per MTok, thinking billed as output (Google AI Studio pricing page, 2026-11-13). Run 2026-11-12.
- **Gemini 4 Carbon, grid, agentic**: Grid prompt in a function-calling loop of up to 8 turns with three tools: zoom (a crop of the image), check (the application validator, never the gold) and submit. Cost and time count every turn. Cost at the introductory price $2/$10 per MTok, valid through 2026-11-30; from 2026-12-01 it is $4/$20, which doubles the cost shown (Google AI Studio pricing page, 2026-11-13). Run 2026-11-11.
- **Claude Opus 5.6**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls. Same adapter and settings as the Claude Opus 5.5 row. Price $4/$20 per MTok (Anthropic pricing page, read 2026-12-21). Run 2026-12-21.
- **Claude Opus 5.6, effort high**: Full image resolution; structured output; effort high on all three jobs (stall counts included) and max_tokens 128,000. Otherwise the same as the Claude Opus 5.6 row. Run 2026-12-21.
- **Claude Fable 5.1**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **Gemini 4 Argon, grid, ultra image**: Grid prompt, per-part ultra_high media resolution.
- **Gemini 4 Carbon, 0-1000 grid**: Same request as the Gemini 4 Argon 0-1000 grid row (prompt built for a 1000x1000 frame; answer scaled to pixels). Stops at 32,768 output tokens, answer and thinking together, so some answers were cut off. Cost at the introductory price $2/$10 per MTok, valid through 2026-11-30; from 2026-12-01 it is $4/$20, which doubles the cost shown (Google AI Studio pricing page, 2026-11-13). Run 2026-11-11.
- **Claude Sonnet 5.6, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back); otherwise the same as the Claude Sonnet 5.6 row. Run 2026-12-21.
- **Muse Wonder Full**: Through the muse exec CLI (contributor mode off) with --output-schema; image resized to 1568 px. Subscription-only model: no per-call cost.
- **Claude Fable 5.1, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **GPT-6.2 Astra, Fast tier**: Stall counts and striping on the Fast tier (service_tier priority; requested and returned tier recorded per call; outlines were not run at this tier); same prompt and reasoning effort as GPT-6 Astra. Price $16/$80 per MTok ($0.80 cached input), twice the standard $8/$40 (OpenAI pricing page, 2026-11-17). Run 2026-11-17.
- **Claude Opus 5.6, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back); otherwise the same as the Claude Opus 5.6 row. Run 2026-12-21.
- **GPT-6.3 Astra, Fast tier**: All three jobs on the Fast tier (service_tier priority; requested and returned tier recorded per call); same prompt and reasoning effort as GPT-6 Astra. GPT-6.3 Astra has no Ultrafast tier, so Fast is its fastest setup. Price $16/$80 per MTok ($0.80 cached input), twice the standard $8/$40 (OpenAI pricing page, 2026-12-11). Run 2026-12-11.
- **Muse Wonder**: Through the muse exec CLI (contributor mode off) with --output-schema; image resized to 1568 px. The CLI reports no tokens, so no cost (API list price $4/$20 per MTok).
- **Gemini 4 Argon, pixel prompt, ultra image**: Pixel prompt with per-part ultra_high media resolution; same mixed-axis fault. Not on the frontier: its stall centers are often in the wrong place (mixed coordinate frames, checked on overlays); this set has no per-stall gold markers, so count-only scoring cannot see it.
- **Claude Opus 5.6, effort high, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back); effort high on all three jobs and max_tokens 128,000. Run 2026-12-21.
- **GPT-6.2 Astra, Ultrafast tier**: All three jobs on the Ultrafast tier (service_tier ultrafast; requested and returned tier recorded per call); same prompt and reasoning effort as GPT-6 Astra. Cost at the list price $48/$240 per MTok ($2.40 cached input), six times the standard $8/$40. OpenAI shows a promotional Ultrafast price of $24/$120 through 2027-02-28, which halves the cost shown (OpenAI pricing page, 2026-11-17). Run 2026-11-17.
- **GPT-6.2 Sol, Fast tier**: Stall counts and striping on the Fast tier (service_tier priority; requested and returned tier recorded per call; outlines were not run at this tier); same prompt and reasoning effort as GPT-6 Astra. Price $4/$20 per MTok ($0.20 cached input), twice the standard $2/$10 (OpenAI pricing page, 2026-11-17). Run 2026-11-17.
- **GPT-6.2 Sol, Ultrafast tier**: All three jobs on the Ultrafast tier (service_tier ultrafast; requested and returned tier recorded per call); same prompt and reasoning effort as GPT-6 Astra. Cost at the list price $12/$60 per MTok ($0.60 cached input), six times the standard $2/$10. OpenAI shows a promotional Ultrafast price of $6/$30 through 2027-02-28, which halves the cost shown (OpenAI pricing page, 2026-11-17). Run 2026-11-17.
- **GPT-6 Sol**: Same prompt and settings as GPT-6 Astra. Price $2/$10 per MTok from secondary sources.
- **Claude Opus 5.5**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **Claude Opus 5.5, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **Claude Sonnet 5.5, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **Claude Sonnet 5.5**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **Claude Haiku 5.5, image at 1568 px**: Image downscaled to 1568 px long edge (answer scaled back). Kept to show the cost of lower resolution; Claude often declined to count stalls it called too faint.
- **Claude Haiku 5.5**: Full image resolution (Claude reads up to 2576 px and answers in real pixels); structured output; effort medium, low for stalls.
- **GPT-6 Luna**: Same prompt and settings as GPT-6 Astra. Price $0.10/$0.50 per MTok from secondary sources.

## Frontiers

A system is on a frontier when no other system is at least as accurate and cheaper (or faster). Accuracy is mean IoU for paved-area takeoff (invalid polygons score 0) and 1 - mean absolute count error for stall counting.

![frontier-area-cost.svg](frontier-area-cost.svg)

Frontier: Claude Haiku 5.5, image at 1568 px → Claude Sonnet 5.6, image at 1568 px → Claude Opus 5.6, effort high, image at 1568 px

![frontier-area-latency.svg](frontier-area-latency.svg)

Frontier: Claude Sonnet 5.5 → Claude Haiku 5.5, image at 1568 px → Claude Opus 5.6, image at 1568 px → Claude Opus 5.6, effort high, image at 1568 px

![frontier-stall-cost.svg](frontier-stall-cost.svg)

Frontier: Claude Haiku 5.5, image at 1568 px → Claude Sonnet 5.5, image at 1568 px → Gemini 4 Carbon, 0-1000 grid → Gemini 4 Carbon, grid, 1 retry → Gemini 4 Argon, 0-1000 grid → Gemini 4 Argon, grid, 1 retry

![frontier-stall-latency.svg](frontier-stall-latency.svg)

Frontier: Claude Haiku 5.5, image at 1568 px → Claude Sonnet 5.5 → Claude Sonnet 5.5, image at 1568 px → GPT-6.2 Astra, Ultrafast tier → GPT-6.3 Astra, Fast tier → GPT-6.2 Astra, Fast tier → Gemini 4 Hydrogen, 0-1000 grid → Gemini 4 Argon, 0-1000 grid → Gemini 4 Argon, grid, 1 retry

## Stripe lines (judged by claude-opus-5-5, no gold)

No hand-traced stripe gold exists. Claude Opus 5.5 (effort high) saw the aerial photo and two blinded striping overlays of the same lot (cyan seen paint, magenta inferred paint), scored each for usability in a restripe quote and tallied its faults, and picked the one a contractor should trust. Every challenger try was paired with the GPT-6 Astra try of the same lot and number, in both A/B orders. 396 judgments, $21.71 of judge cost; 0 refused. Cost and latency columns are the striping system's own, not the judge's. Rows added later (Gemini 4 Carbon 2026-11-11, Gemini 4 Hydrogen 2026-11-12, GPT-6.2 Sol and GPT-6.2 Astra 2026-11-17, GPT-6.3 Astra 2026-12-11, Claude Opus 5.6 and Claude Sonnet 5.6 2026-12-21): 294 more judgments by the same judge against the same GPT-6 Astra tries, $16.33; 0 refused; order agreement 77% over 147 pairs.

Calibration: the reference against its own second try won 67% (a fair judge is near 50%); the judge gave the same verdict in both A/B orders on 95% of 198 pairs.

| System | Lots | Comparisons | Win rate vs GPT-6 Astra | mean usability (0-10) | rows missed / draft | many lines without paint | hatching outline-only or missing | p50 latency | mean cost |
|---|---|---|---|---|---|---|---|---|---|
| GPT-6 Astra | 6 | 384 | - | 7.4 | 0.1 | 1% | 0% | 242.7 s | $0.572 |
| Claude Opus 5.6, image at 1568 px | 6 | 24 | 60% | 7.0 | 0.0 | 4% | 0% | 92.6 s | $0.271 |
| GPT-6.2 Sol, Fast tier | 6 | 24 | 60% | 6.9 | 0.0 | 0% | 0% | 80.0 s | $0.212 |
| GPT-6.2 Sol, Ultrafast tier | 6 | 24 | 52% | 6.9 | 0.0 | 0% | 0% | 33.8 s | $0.625 |
| GPT-6.1 Sol | 6 | 24 | 35% | 6.8 | 0.5 | 0% | 0% | 185.4 s | $0.109 |
| Claude Opus 5.6, effort high, image at 1568 px | 6 | 24 | 46% | 6.8 | 0.0 | 4% | 0% | 116.1 s | $0.317 |
| GPT-6.3 Astra, Fast tier | 6 | 24 | 48% | 6.8 | 0.5 | 0% | 5% | 50.0 s | $0.707 |
| GPT-6.2 Astra, Fast tier | 6 | 24 | 56% | 6.7 | 0.6 | 0% | 0% | 48.7 s | $0.602 |
| Claude Opus 5.6, effort high | 6 | 24 | 42% | 6.6 | 0.1 | 4% | 0% | 141.0 s | $0.373 |
| Claude Opus 5.6 | 6 | 24 | 42% | 6.4 | 0.1 | 8% | 0% | 109.7 s | $0.321 |
| GPT-6.2 Astra, Ultrafast tier | 6 | 24 | 25% | 6.3 | 0.8 | 0% | 0% | 28.7 s | $1.774 |
| Gemini 4 Argon, 0-1000 grid | 6 | 24 | 23% | 6.0 | 0.4 | 17% | 25% | 65.6 s | $0.097 |
| Claude Sonnet 5.6, image at 1568 px | 6 | 24 | 35% | 6.0 | 1.3 | 0% | 10% | 68.3 s | $0.142 |
| Gemini 4 Argon, grid, hatch hint | 6 | 24 | 31% | 5.8 | 0.2 | 12% | 10% | 78.5 s | $0.096 |
| Claude Sonnet 5.6 | 6 | 24 | 29% | 5.7 | 0.7 | 12% | 0% | 93.6 s | $0.173 |
| Claude Opus 5.5, image at 1568 px | 6 | 24 | 0% | 4.6 | 2.0 | 12% | 60% | 84.8 s | $0.236 |
| Gemini 4 Hydrogen, 0-1000 grid | 6 | 24 | 0% | 4.3 | 1.8 | 12% | 0% | 57.7 s | $0.132 |
| Gemini 4 Argon, pixel prompt | 6 | 24 | 4% | 4.1 | 1.0 | 38% | 20% | 69.1 s | $0.100 |
| Claude Fable 5.1, image at 1568 px | 6 | 24 | 0% | 3.1 | 1.4 | 54% | 10% | 173.1 s | $0.894 |
| GPT-6 Sol | 5 | 24 | 0% | 3.1 | 3.4 | 0% | 33% | 48.7 s | $0.088 |
| Claude Opus 5.5 | 6 | 24 | 0% | 2.7 | 3.4 | 29% | 70% | 81.5 s | $0.236 |
| Claude Fable 5.1 | 6 | 24 | 0% | 2.5 | 2.2 | 50% | 15% | 170.5 s | $0.963 |
| Gemini 4 Argon, pixel prompt, ultra image | 6 | 24 | 0% | 2.3 | 3.5 | 83% | 70% | 58.3 s | $0.116 |
| Muse Wonder | 5 | 24 | 0% | 2.2 | 1.9 | 70% | 50% | 33.2 s | - |
| Muse Wonder Full | 6 | 24 | 0% | 1.9 | 0.8 | 75% | 7% | 86.7 s | - |
| Gemini 4 Carbon, 0-1000 grid | 2 | 24 | 0% | 1.5 | 0.0 | 0% | 0% | 342.7 s | $0.294 |
| Claude Sonnet 5.5, image at 1568 px | 6 | 24 | 0% | 1.5 | 6.3 | 0% | 100% | 5.1 s | $0.019 |
| Claude Haiku 5.5, image at 1568 px | 6 | 24 | 0% | 1.3 | 6.9 | 54% | 80% | 18.7 s | $0.003 |
| GPT-6 Luna | 6 | 24 | 0% | 1.2 | 5.2 | 70% | 89% | 32.3 s | $0.002 |
| Claude Sonnet 5.5 | 6 | 24 | 0% | 0.8 | 7.2 | 0% | 100% | 7.8 s | $0.020 |
| Claude Haiku 5.5 | 6 | 24 | 0% | 0.5 | 7.6 | 75% | 100% | 14.4 s | $0.002 |

Notes:

- **Claude Opus 5.6, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). No Gemini 4 Argon cross-check: on 2026-12-21 it hit its thinking limit without a verdict on 9 of its first 20 pairs, so it was stopped.
- **Claude Opus 5.6, effort high, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). No Gemini 4 Argon cross-check: on 2026-12-21 it hit its thinking limit without a verdict on 9 of its first 20 pairs, so it was stopped.
- **Claude Opus 5.6, effort high**: Same vendor as the judge (Claude Opus 5.5). No Gemini 4 Argon cross-check: on 2026-12-21 it hit its thinking limit without a verdict on 9 of its first 20 pairs, so it was stopped.
- **Claude Opus 5.6**: Same vendor as the judge (Claude Opus 5.5). No Gemini 4 Argon cross-check: on 2026-12-21 it hit its thinking limit without a verdict on 9 of its first 20 pairs, so it was stopped.
- **Claude Sonnet 5.6, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). No Gemini 4 Argon cross-check: on 2026-12-21 it hit its thinking limit without a verdict on 9 of its first 20 pairs, so it was stopped.
- **Claude Sonnet 5.6**: Same vendor as the judge (Claude Opus 5.5). No Gemini 4 Argon cross-check: on 2026-12-21 it hit its thinking limit without a verdict on 9 of its first 20 pairs, so it was stopped.
- **Claude Opus 5.5, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 100%.
- **Claude Fable 5.1, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 96%.
- **GPT-6 Sol**: 3 tries returned no stripes (scored as losses, usability 0).
- **Claude Opus 5.5**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 100%.
- **Claude Fable 5.1**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 100%.
- **Muse Wonder**: 2 tries returned no stripes (scored as losses, usability 0).
- **Muse Wonder Full**: 4 tries returned no stripes (scored as losses, usability 0).
- **Gemini 4 Carbon, 0-1000 grid**: 9 tries returned no stripes (scored as losses, usability 0).
- **Claude Sonnet 5.5, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 100%.
- **Claude Haiku 5.5, image at 1568 px**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 100%.
- **GPT-6 Luna**: 2 tries returned no stripes (scored as losses, usability 0).
- **Claude Sonnet 5.5**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 22 pairs and agreed on 100%. 1 try returned no stripes (scored as losses, usability 0).
- **Claude Haiku 5.5**: Same vendor as the judge (Claude Opus 5.5). Gemini 4 Argon re-judged its 24 pairs and agreed on 100%.

![frontier-stripe_lines-cost.svg](frontier-stripe_lines-cost.svg)

Frontier: GPT-6 Luna → Claude Haiku 5.5, image at 1568 px → Claude Sonnet 5.5, image at 1568 px → GPT-6 Sol → Gemini 4 Argon, grid, hatch hint → Gemini 4 Argon, 0-1000 grid → GPT-6.1 Sol → GPT-6.2 Sol, Fast tier → Claude Opus 5.6, image at 1568 px → GPT-6 Astra
