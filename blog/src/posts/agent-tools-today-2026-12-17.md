---
title: "Agent Tools Today, 17 Dec 2026: Gemini Titanium, Gemini Live 1, Muse Ember 1.1"
seoTitle: "Agent Tools Today (17 Dec 2026): Launches, Skills and MCP"
description: "The top launches, skills, multi agent moves, rising repos and talking points in AI agents from 16 to 17 Dec 2026, each with its source and date."
date: 2026-12-17
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 17 dec 2026"
secondaryKeywords: ["gemini titanium", "gemini live duplex 1", "muse ember 1.1", "opencode v2.6.0", "claude code v2.1.349", "opensky skydive alternative"]
tags: ["Daily Brief", "MCP", "Skills"]
---

[Read the latest Agent Tools Today](/blog/agent-tools-today/).

Agent tools today, 17 Dec 2026: Google launched Gemini Titanium, a cyber defense model for approved partners, and two live voice models led by Gemini Live 1; Meta released Muse Ember 1.1, a small model for high volume agent work. It covers 16 Dec 04:30 UTC to 17 Dec 13:00 UTC. Checked 17 Dec 2026. Previous edition: [16 Dec](/blog/agent-tools-today-2026-12-16/).

<figure class="mg" data-scene="cablecars"><img src="/blog/assets/media/agent-tools-today-2026-12-17/cablecars.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, three cable cars glide along an ink cable between two mint hills, past soft sky clouds. The yellow car is labelled Gemini Titanium, the blue one Gemini Live 1 and the lilac one Muse Ember 1.1. A soft white tag then drops under each car: approved partners for Gemini Titanium, 70+ languages for Gemini Live 1 and 1M context for Muse Ember 1.1. Tapping a car makes it sway and turns its tag yellow."><figcaption>The three lead items, from their own pages, read 17 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today-2026-12-17&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 5 launches

1. **Gemini Titanium.** Google's post of 16 Dec calls it "our frontier cybersecurity model with state-of-the-art performance for cyber defense". It goes to approved partners through a new tier called Fairwind Beacon, at $6 per million input tokens and $30 per million output tokens. 719 points on [Hacker News](https://news.ycombinator.com/item?id=50921547), posted 16 Dec at 16:03 UTC. See [Gemini Titanium: Who Gets Access, What It Costs, What It Is Not](/blog/gemini-titanium/). [Source](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)
2. **Gemini Live 1 and Gemini Live Duplex 1.** Google's post of 16 Dec offers two voice models. Live 1 is for voice agents "across 70+ languages and 2000+ voices". Duplex 1 "can see, listen, and talk at the same time" and is mainly tuned for English. Both are in Google AI Studio; Live 1 is also in the Gemini mobile app. 331 points on [Hacker News](https://news.ycombinator.com/item?id=50925298), posted 16 Dec at 20:07 UTC. [Source](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)
3. **Muse Ember 1.1.** Meta calls it "our smallest and most cost-efficient multimodal model". Its page lists a 1M context window, $0.07 per million input tokens and $0.35 per million output tokens, read 17 Dec. In Meta's own table it scores 42.2 on AutomationBench-AA, against 13.9 for Claude Haiku 5.5. 202 points on [Hacker News](https://news.ycombinator.com/item?id=50925648), posted 16 Dec at 20:31 UTC. [Source](https://dev.meta.ai/models/muse-ember)
4. **Model Hardware Standard with Arm.** Anthropic's post of 16 Dec describes MHS as "a specification that allows AI agents to safely operate physical devices", from sensors to robots. It is in research preview, and Anthropic says it is "preparing to make the standard open source". [Source](https://www.anthropic.com/news/model-hardware-standard-arm)
5. **Anthropic SDK for Rust.** Versions 0.1.0 and 0.2.0 came out on 16 Dec. The README says the `anthropic` crate "is developed and maintained by Anthropic" from 0.1.0 on, after a community built version. It is a public beta, and "there may be breaking changes". Apache 2.0. [Source](https://github.com/anthropics/anthropic-sdk-rust)

## Top 2 skills, MCP servers and plugins

1. **blender-anything.** "Give your coding agent a video of a real place", its README says, and it rebuilds the scene in Blender and "tells you what it measured and what it guessed". A Claude Code plugin, created 16 Dec at 12:56 UTC, 454 stars; MIT. [Source](https://github.com/TiElixir/blender-anything)
2. **PaperDraw.** "PaperDraw is a harness for drawing the figures and tables of research papers, operated by agents such as Claude Code and Codex." Several models draw the same figure and a person picks one. Created 16 Dec at 21:50 UTC, 418 stars; Apache 2.0. [Source](https://github.com/xzx34/PaperDraw)

## Top 4 moves from multi agent tools

1. **opencode v2.6.0.** Published 17 Dec at 08:44 UTC. "We ditched Electron for Rust on Rune", with "up to 40% smaller installers" by its own account. Subagents can now start their own subagents by default. Version 2.6.1 followed at 12:59 UTC and restores web tabs and settings lost in the upgrade. See [our opencode explainer](/blog/what-is-opencode/). [Source](https://github.com/anomalyco/opencode/releases/tag/v2.6.0)
2. **Claude Code v2.1.349.** Published 16 Dec at 18:15 UTC. "Added subscribing to events from MCP servers (opt-in beta on Pro, Max and Ultra)", plus a built in plugin that searches the Claude API docs. Versions 2.1.350 and 2.1.351 list only bug fixes. New to MCP? See [our MCP server guide](/blog/what-is-an-mcp-server/). [Source](https://github.com/anthropics/claude-code/releases/tag/v2.1.349)
3. **Cline v4.1.29.** Published 16 Dec at 17:34 UTC. A new Local Models tab runs models "on this machine with Ollama or LM Studio", and Cline "now asks before starting in a folder you haven't trusted". Version 4.1.30 tidies the notice that Cline credits and ClinePass are ending. See [our Cline alternatives](/blog/cline-alternatives/). [Source](https://github.com/cline/cline/releases/tag/v4.1.29)
4. **Orca v1.4.312.** Published 16 Dec at 13:35 UTC. "Type /usage in a Claude or Antigravity chat to see its account and remaining quota", and browse plugins in a new marketplace view. See [our Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.312)

## Top 2 rising repos

1. **Opensky.** Also in the 16 Dec brief, when it had 1,070 stars; it now has 4,171. Version 0.9.0 of this free desktop voice agent came out on 17 Dec at 10:25 UTC; MIT. 541 points on [Hacker News](https://news.ycombinator.com/item?id=50920909), posted 16 Dec at 15:19 UTC. See [OpenAI Skydive Alternatives: 7 Picks for Mac, Windows and Linux](/blog/openai-skydive-alternatives/). [Source](https://github.com/saadkamal/opensky)
2. **Stardive.** "Stardive is a voice agent that operates an iPhone in real time, running on the phone itself", its README says. It is marked experimental, you build it from source, and it needs your own OpenRouter and Soniox keys. Created 16 Dec at 10:20 UTC, 201 stars; Apache 2.0. [Source](https://github.com/DanielOu1208/stardive)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 4 things people are talking about

1. **Should you send colleagues raw Claude output?** A text post says no, loudly: "If you don't understand what Claude wrote you shouldn't even be part of the conversation." 1,627 points, posted 16 Dec at 23:28 UTC. [Source](https://news.ycombinator.com/item?id=50927814)
2. **What does Canada's Bill C-22 change for privacy tools?** Parliament's page says the Lawful Access Act, 2026 "received royal assent on Wednesday, December 16, 2026". The VPN company Windscribe says it is [leaving Canada](https://windscribe.com/blog/windscribe-is-leaving-canada/). 1,852 points on [Hacker News](https://news.ycombinator.com/item?id=50927980), posted 16 Dec at 23:44 UTC. [Source](https://www.parl.ca/legisinfo/en/bill/45-1/c-22)
3. **What did the Redis attacker take?** Redis says an attacker used compromised GitHub tokens on 14 Dec and retrieved "8.4 MB of backup data from a small set of 26 entry level Redis databases". It reports "no confirmed tampering of Redis packages or container images" so far, and asks people who install from packages.redis.io to replace the old signing key. 385 points on [Hacker News](https://news.ycombinator.com/item?id=50923985), posted 16 Dec at 18:45 UTC. [Source](https://redis.io/blog/security-incident-redis-development-systems-122026/)
4. **Can AI write a full CT report?** Dr Mark Bekhit's RadAIBench says the best of the models it ran, GPT-6.3 Astra, produced 13 of 70 reports without a major error from 48 slices per scan, and 19 of 70 when rerun with the full 3D scans. The judge was itself a model, Claude Opus 5.5. 571 points on [Hacker News](https://news.ycombinator.com/item?id=50917761), posted 16 Dec at 11:02 UTC. [Source](https://radaibench.org/articles/why-impressive-radiology-ai-scores-fall-apart-on-real-ct-reports/)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, used scouts' notes only as leads, and rechecked every item on its own page on 17 Dec 2026. Hacker News points were read on 17 Dec from 12:58 to 13:03 UTC and GitHub stars at 13:02 UTC. Qwen Code, OpenClaw, Hermes Agent, Copilot CLI, LangGraph and LiteLLM also published releases in this window. For daily Claude Code use, see [How to Get the Most Out of Your Claude Code Max Plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-12-17/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-12-17/motion.js"></script>
