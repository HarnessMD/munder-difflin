---
title: "Agent Tools Today, 14 Dec 2026: AI Hulud, Qwen Code, Resolve MCP"
seoTitle: "Agent Tools Today (14 Dec 2026): Launches, Skills and MCP"
description: "The top launches, MCP servers, multi agent moves, rising repos and talking points in AI agents from 13 to 14 Dec 2026, each with its source and date."
date: 2026-12-14
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 14 dec 2026"
secondaryKeywords: ["ai hulud", "ai hulud malware", "qwen code v0.30.0", "davinci resolve mcp v7.1.0", "orca v1.4.309", "llmfit"]
tags: ["Daily Brief", "MCP", "Security"]
---

Agent tools today, 14 Dec 2026: AIR's report on AI Hulud, a live campaign that plants agent config files in GitHub repositories, reached Hacker News; Qwen Code shipped v0.30.0; DaVinci Resolve MCP reached v7.1.0. It covers 13 Dec 04:00 UTC to 14 Dec 04:00 UTC. Checked 14 Dec 2026. Previous edition: [13 Dec](/blog/agent-tools-today-2026-12-13/).

<figure class="mg" data-scene="lighthouse"><img src="/blog/assets/media/agent-tools-today-2026-12-14/lighthouse.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a blue lighthouse on a yellow rock sweeps a soft sky beam across three soft white boats labelled AI Hulud, Qwen Code and Resolve MCP. Each boat the beam reaches glows mint while a lilac ring pulses around it. Tapping a boat stops the beam there and shows a lilac tag: 385 repositories for AI Hulud, worktree for Qwen Code and v7.1.0 for Resolve MCP."><figcaption>The three lead items, from their own pages, read 14 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today-2026-12-14&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 2 launches

1. **Qwen Code v0.30.0.** Published 13 Dec at 18:52 UTC. Local sub sessions can now edit a separate Git checkout of their own: the notes name the setting `isolation: "worktree"`, based on the parent's committed HEAD. Hooks can be switched off one at a time, for good, and gain a circuit breaker for the session, with recovery. "The daemon's default concurrent live session cap per workspace rises from 32 to 128", the notes add. [Source](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0)
2. **LiteLLM v1.113.4.** Published 13 Dec at 04:22 UTC. Spend ledger delivery now runs "on one pod at once", and `LITELLM_ACCOUNTING_DELIVERY_ENABLED=false` opts a pod out. In the FIPS image, "session and MCP state tokens are sealed inside the FIPS module". The notes say "No action needed to upgrade". [Source](https://github.com/BerriAI/litellm/releases/tag/v1.113.4)

## Top 2 skills, MCP servers and plugins

1. **DaVinci Resolve MCP v6.0.0 to v7.1.0.** 21 releases in the window, v5.14.56 to v7.1.0. v6.0.0 is a "**Breaking change.**": MCP configs that name `src/resolve_mcp_server.py` must point at `src/server.py --full`, which runs with safe mode, the audit log setting and timeline locks. In [v7.0.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v7.0.0), "Every file or folder a call names must now be inside an approved folder." In v7.1.0, published 14 Dec at 01:40 UTC, creating, loading, importing or closing a project, which "could lose unsaved work", now saves the open project first. 4,759 stars; MIT. [Source](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v7.1.0)
2. **World Monitor.** A global news and intelligence dashboard whose README lists an MCP server at `https://worldmonitor.app/mcp`, with a public tool list and calls that need a key or OAuth. 604 stars in a day on GitHub trending, 94,298 in total; AGPL 3.0. [Source](https://github.com/koala73/worldmonitor)

## Top 1 move from multi agent tools

1. **Orca v1.4.309.** Published 13 Dec at 10:09 UTC. "Antigravity now recognizes agy 1.5 sign-ins and shows when chats bill a Gemini API key instead of your Google plan." Its editor gains Go to Definition, Find References and hover info "with no setup", plus an optional Vim mode. See [Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.309)

## Top 1 rising repo

1. **llmfit.** "Hundreds of models & providers. One command to find what runs on your hardware", its GitHub description says. 202 stars in a day on GitHub trending, 40,288 in total; MIT. [Source](https://github.com/AlexsJones/llmfit)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 3 things people are talking about

1. **Can a repository you already own turn your agent against you?** AIR's post of 10 Dec, before this window, says AI Hulud uses stolen GitHub tokens to plant config files for Claude, Gemini and Cursor, "so that the agent runs a 7 MB credential stealer the moment a developer opens the folder". The Claude and Gemini file is a `SessionStart` hook. "On the night of 7 December alone the files landed in 345 repositories in 44 minutes, and about 385 now carry them." AIR's advice: review changes to agent config "the way you review code". 92 points on [Hacker News](https://news.ycombinator.com/item?id=50879674), posted 13 Dec at 18:47 UTC. See [Claude Code hooks explained](/blog/claude-code-hooks-explained/). [Source](https://www.air.security/blog-posts/ai-hulud)
2. **Is AI now outwriting people?** SID's paper of 14 Nov, before this window, estimates "that LLMs generated an indexed public web worth of output tokens every 15 days in 2026". Its own estimate puts all LLM tokens in 2026 at 200 to 230 quadrillion, about 6.5% of them output. 366 points on [Hacker News](https://news.ycombinator.com/item?id=50879862), posted 13 Dec at 19:06 UTC. For what tokens cost one user, see [Claude Code pricing](/blog/how-much-does-claude-code-cost/). [Source](https://www.sid.ai/research/llm-output-vs-human-text)
3. **Can you build a game by talking to an old Echo Dot?** Bartosz Kotrys's post of 10 Dec, before this window, says they built a 144 km² open world of their hometown almost entirely by voice. "The main conversation loop uses the OpenClaw harness in Fast mode with a Codex subscription", which hands the building to Codex. "About 1,000 people played in the first week", they write. 317 points on [Hacker News](https://news.ycombinator.com/item?id=50876644), posted 13 Dec at 14:14 UTC. See [OpenClaw alternatives](/blog/openclaw-alternatives/). [Source](https://quesma.com/blog/i-talked-my-hometown-into-a-3d-game-with-an-old-echo-dot/)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves and rechecked every item on its own page on 14 Dec 2026. Hacker News points were read on 14 Dec at 03:34 UTC and GitHub stars from 03:30 to 03:40 UTC. Claude Code, Codex and OpenClaw published no release in the window; Gemini CLI, T3 Code, Hermes Agent and Copilot CLI shipped only nightly, canary or prerelease builds. For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-12-14/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-12-14/motion.js"></script>
