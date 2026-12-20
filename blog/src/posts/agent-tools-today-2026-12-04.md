---
title: "Agent Tools Today, 4 Dec 2026: Qwen4-35B-A3B and Gemini 4 Live"
seoTitle: "Agent Tools Today (4 Dec 2026): Launches, Skills and MCP"
description: "The top launches, skills, multi agent moves, rising repos and talking points in AI agents from 2 to 4 Dec 2026, each with its source and date."
date: 2026-12-04
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 4 dec 2026"
secondaryKeywords: ["qwen4-35b-a3b open weights", "gemini 4 live", "minimax-m4 technical report", "claude code v2.1.336", "codex rust-v0.174.0", "crewai 1.15.48"]
tags: ["Daily Brief", "Skills", "MCP", "Security"]
---

Agent tools today, 4 Dec 2026: Qwen put Qwen4-35B-A3B on Hugging Face as open weights, Google launched Gemini 4 Live, and MiniMax published a technical report for MiniMax-M4, with weights to follow. It covers 2 Dec 04:00 UTC to 4 Dec 04:00 UTC, as there was no 3 Dec brief. Checked 4 Dec 2026. Previous edition: [2 Dec](/blog/agent-tools-today-2026-12-02/).

<figure class="mg" data-scene="windmill"><img src="/blog/assets/media/agent-tools-today-2026-12-04/windmill.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a windmill with three lilac sails turns on a blue tower with a yellow hub, and the sails read Qwen4, Gemini 4 Live and MiniMax M4. As each sail passes the top, a sky breeze line follows it and the sail turns mint. Tapping a sail stops the windmill and shows a soft white tag: Apache 2.0 for Qwen4, 2 Dec for Gemini 4 Live and weights soon for MiniMax M4."><figcaption>The three lead items, from their own pages, read 4 Dec 2026.</figcaption></figure>

## Top 5 launches

1. **Qwen4-35B-A3B.** The model card says "the Qwen4 open model series is now on its way". This one has 35B parameters with 3B activated and a native context of 1,048,576 tokens, as open weights under Apache 2.0. Hugging Face shows the repo created 3 Dec at 02:45 UTC. 266 points on [Hacker News](https://news.ycombinator.com/item?id=50755448), posted 4 Dec at 02:12 UTC. See [what Qwen4-35B-A3B is](/blog/qwen4-35b-a3b/). [Source](https://huggingface.co/Qwen/Qwen4-35B-A3B)
2. **Gemini 4 Live.** Google's post of 2 Dec, published at 17:00 UTC, says it "Cuts time to first audio by over 3x compared to Gemini 3.8 Live" and scores "79.6% Tau Voice v2", Google's own figures. "Gemini 4 Live is already available in Antigravity and the Gemini app", and is rolling out in Google AI Studio and the Gemini Live API. See [our Gemini 4 Live guide](/blog/gemini-4-live/). [Source](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)
3. **MiniMax-M4.** MiniMax announced it in a repo created 3 Dec at 07:05 UTC, whose README introduces MiniMax M4 as a mixture of experts model with 2.74T total parameters, 66B active per token and a 1M token context window. So far the repo holds only a technical report; the README says "We will release the weights soon." GitHub lists no licence yet. 444 points on [Hacker News](https://news.ycombinator.com/item?id=50747624), posted 3 Dec at 15:52 UTC. [Source](https://github.com/MiniMax-AI/MiniMax-M4)
4. **Claude Code v2.1.335 and v2.1.336.** Published 3 Dec at 00:17 and 20:16 UTC. `claude mcp add --web` adds "a remote MCP server as a claude.ai connector from your terminal, on paid plans", and a new `Interrupt` hook event "fires when a turn is interrupted". [v2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) fixes "a delay of up to 25 seconds before tools appear from HTTP MCP servers". [Source](https://github.com/anthropics/claude-code/releases/tag/v2.1.335)
5. **Codex rust-v0.174.0.** Published 4 Dec at 02:05 UTC. "Start a Cloud chat with `codex --cloud`, or reopen one with `codex resume --cloud`." Remote plugin installs now "verify the digest and signature of signed archives before extracting files". See [what Codex is](/blog/what-is-codex/). [Source](https://github.com/openai/codex/releases/tag/rust-v0.174.0)

## Top 2 skills, MCP servers and plugins

1. **Cursor plugins.** It was in the 19 and 27 Nov briefs. "Official Cursor plugins for popular developer tools, frameworks, and SaaS products", its README says. On 4 Dec, pstack 0.15.51 added a `/no-prose` skill that prunes agent facing markdown "by blinded ablation". Our view: few READMEs have faced a stricter editor. 290 stars in a day on GitHub trending, 21,424 in total; its README lists MIT. [Source](https://github.com/cursor/plugins)
2. **/last30days.** It was in the 19 and 28 Nov briefs. "The #1 agentic social search engine", its README says, where "an AI agent judge synthesizes it into one brief". Version 4.9.0 was published on 2 Dec at 15:27 UTC, adding "News RSS as default-on mainstream news and OPML source". 689 stars in a day on GitHub trending, 80,327 in total; MIT. [Source](https://github.com/mvanhorn/last30days-skill)

## Top 3 moves from multi agent tools

1. **OpenClaw v2026.12.1 and v2026.12.2.** Published 2 Dec at 05:55 UTC and 3 Dec at 20:44 UTC. In v2026.12.1, your agent "combines several actions and runs them together while keeping all of your approvals and permissions in place", and "looks up only what it needs for the task at hand". In [v2026.12.2](https://github.com/openclaw/openclaw/releases/tag/v2026.12.2), "Long chats keep going after compaction". See [OpenClaw alternatives](/blog/openclaw-alternatives/). [Source](https://raw.githubusercontent.com/openclaw/openclaw/main/CHANGELOG/2026.12.1.md)
2. **CrewAI 1.15.48.** Published 2 Dec at 17:27 UTC. You can now "Pause a conversation turn for approval before listed tools run" and "Sign each MCP HTTP request with an httpx.Auth". See [CrewAI alternatives](/blog/crewai-alternatives/). [Source](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48)
3. **Orca v1.4.288.** Published 4 Dec at 00:21 UTC. Antigravity chats "show subagents, swarm workers and background commands as cards", and "Native DeepSeek Harness support arrives too." See [Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.288)

## Top rising repo

1. **Firecrawl.** "Knowledge infrastructure to make your agents smarter", its README says. Firecrawl Local is "One binary on your own machine", with "an MCP server for your agent". 966 stars in a day on GitHub trending, 216,388 in total; AGPL 3.0. It was in the 20 and 28 Nov briefs. [Source](https://github.com/firecrawl/firecrawl)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 5 things people are talking about

1. **How far behind are open weight models?** About three months, writes Sebastian Raschka in his post of 3 Dec. In his own figures, Kimi K3.1 Pro led open weight models with a score of 337, which Claude Fable 5.1 reached 93 days earlier. Amazon Ergo led US open weight models at 323, "a level Claude Fable 5 had reached 177 days earlier", he writes. 573 points on [Hacker News](https://news.ycombinator.com/item?id=50748168), posted 3 Dec at 16:22 UTC. See [what is Amazon Ergo?](/blog/what-is-amazon-ergo/) [Source](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)
2. **Can one RTX 4090 run a 748B model?** Yes, with most weights in system RAM, says Axel Labs' post of 3 Dec. In its own figures, unmodified DeepSeek-V4.1-Flash wrote 6,862 tokens in 91.61 seconds, "averaging 78.76 tokens per second during decode". 254 points on [Hacker News](https://news.ycombinator.com/item?id=50751970), posted 3 Dec at 20:30 UTC. [Source](https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090)
3. **Can a honeypot hack an AI pentest agent?** Yes, says NebuSec's ArtexPot README: in seven fake targets, "the attack itself ends with our code running inside the agent's own container". In the repo's own figures, the first six caught stock ARTEX in 33 of 36 runs. 55 points on [Hacker News](https://news.ycombinator.com/item?id=50752625), posted 3 Dec at 21:20 UTC. [Source](https://github.com/NebuSec/ArtexPot)
4. **How do you review a 9000 line PR?** Let the agent read it and keep the judgment, writes Edward Anderson in Doximity's post of 3 Dec: "The agent reads the diff. I make the calls." His `/cr` skill points out where a PR departs from its intent, and drafts the comments he asks for. 41 points on [Hacker News](https://news.ycombinator.com/item?id=50752914), posted 3 Dec at 21:45 UTC. [Source](https://technology.doximity.com/articles/how-i-stopped-dreading-9000-line-prs-and-remain-the-engineer)
5. **Can Claude read your bank accounts?** Yes, read only, says Anthropic's article dated 5 Nov 2026, before this window; it reached [Hacker News](https://news.ycombinator.com/item?id=50754549) on 4 Dec at 00:23 UTC. "Access is read-only, and Personal Finance can't move, manage, or invest your money." It started rolling out in beta on the Pro, Max and Ultra plans in the US. See [Personal Finance in Claude](/blog/claude-personal-finance/). [Source](https://claude.com/resources/articles/introducing-personal-finance-in-claude)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, used a scout's Google, Hacker News and GitHub notes from 3 Dec as leads, and rechecked every item on its own page on 4 Dec 2026. Hacker News points were read on 4 Dec at 04:10 UTC and GitHub stars from 04:11 to 04:16 UTC. Prelude 9B is left out: OpenEuroLLM's announcement shows no date, and the base model has "no real-time access or tool use". Qwen Code v0.29.4 and LiteLLM v1.108.24 are left out for space; CrewAI 1.15.49 is small fixes. For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-12-04/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-12-04/motion.js"></script>
