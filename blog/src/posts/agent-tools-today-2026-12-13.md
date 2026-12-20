---
title: "Agent Tools Today, 13 Dec 2026: GPT-6.3 Astra, Transcribe and Crush"
seoTitle: "Agent Tools Today (13 Dec 2026): Launches, Skills and MCP"
description: "The top launches, skills, multi agent moves, rising repos and talking points in AI agents from 10 to 13 Dec 2026, each with its source and date."
date: 2026-12-13
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 13 dec 2026"
secondaryKeywords: ["gpt-6.3 astra", "gemini transcribe 1", "crush 1.0", "claude code v2.1.346", "codex rust-v0.177.3", "superpowers v7.1.0"]
tags: ["Daily Brief", "Skills", "MCP", "Security"]
---

Agent tools today, 13 Dec 2026: OpenAI launched GPT-6.3 Astra, Google launched Gemini Transcribe 1, and Charm shipped Crush 1.0. It covers 10 Dec 04:00 UTC to 13 Dec 04:00 UTC, as there were no briefs 11 and 12 Dec. Checked 13 Dec 2026. Previous edition: [10 Dec](/blog/agent-tools-today-2026-12-10/).

<figure class="mg" data-scene="telescope"><img src="/blog/assets/media/agent-tools-today-2026-12-13/telescope.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a blue telescope on a yellow stand sweeps across three soft white stars labelled Astra, Transcribe and Crush. Each star it points at glows mint while a sky ring pulses around it. Tapping a star stops the telescope there and shows a lilac tag: Persistent mode for Astra, 8 hours for Transcribe and v1.0.0 for Crush."><figcaption>The three lead items, from their own pages, read 13 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today-2026-12-13&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 5 launches

1. **GPT-6.3 Astra.** OpenAI's post of 11 Dec calls it "our new flagship model for your hardest work". In the API, prices on 11 Dec are "unchanged from GPT-6.2 Astra ($8 for input, $0.40 for cached input, and $40 for output, all per million tokens)". Its new Persistent mode "can work independently for hours, sometimes for more than a day". 1,719 points on [Hacker News](https://news.ycombinator.com/item?id=50857431), posted 11 Dec at 18:57 UTC. See [GPT-6.3 Astra: price, persistent mode and benchmarks](/blog/gpt-6-3-astra/). [Source](https://openai.com/index/introducing-gpt-6-3-astra/)
2. **Gemini Transcribe 1.** Google's post of 10 Dec says it is "Built for batch transcription on audio up to 8 hours long, offering word-level timestamps and recognition of up to 8 speakers on recordings under 15 minutes." It supports 93 languages; its sibling, Gemini Transcribe Live 1, streams in 88. 587 points on [Hacker News](https://news.ycombinator.com/item?id=50841026), posted 10 Dec at 17:17 UTC. See [Gemini Transcribe 1](/blog/gemini-transcribe-1/). [Source](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)
3. **Crush 1.0.** Charm published v1.0.0 on 10 Dec at 15:43 UTC. "Crush can now run an interactive terminal. It can use it, you can use it, and you both can use it", the notes say. 263 points on [Hacker News](https://news.ycombinator.com/item?id=50856699), posted 11 Dec at 18:05 UTC. See [Crush 1.0: real terminals, new compaction and upgrade notes](/blog/crush-1-0/). [Source](https://github.com/charmbracelet/crush/releases/tag/v1.0.0)
4. **Claude Code v2.1.345 and v2.1.346.** Published 10 Dec at 22:04 UTC and 11 Dec at 19:54 UTC. v2.1.345 adds "a way to resume workflows that failed or that you stopped: press `p` in `/workflows`". [v2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) adds `sandbox.allowNewRepositories` for macOS, so "sandboxed commands can clone or create git repositories inside your project". [Source](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)
5. **Codex rust-v0.177.0 and rust-v0.177.3.** Published 11 Dec at 00:32 UTC and 23:26 UTC. In v0.177.0 you can "Switch between conversations, side chats, and Command Center tasks while preserving live output and editor state." In [v0.177.3](https://github.com/openai/codex/releases/tag/rust-v0.177.3), "GPT-6.3 Astra is now the default model in the bundled catalog". See [what Codex is](/blog/what-is-codex/). [Source](https://github.com/openai/codex/releases/tag/rust-v0.177.0)

## Top 3 skills, MCP servers and plugins

1. **Superpowers v7.1.0.** Published 12 Dec at 00:03 UTC. "Brainstorming has a shorter path for small changes. If your agent can show you the whole fix in a message, you can approve it right there." See [what Superpowers is](/blog/what-is-superpowers/). [Source](https://github.com/obra/superpowers/releases/tag/v7.1.0)
2. **GeminiDock.** Its README says it turns the macOS Gemini.app in Task Mode "into a zero-popup background CLI and MCP subagent", so Claude Code, Codex, Cursor and others can hand it work. Apple Silicon and macOS 15 or later only. Created 12 Dec; 518 stars; MIT. [Source](https://github.com/hejingzhouai/geminidock)
3. **DaVinci Resolve MCP v5.14.53.** Published 13 Dec at 02:04 UTC. "Four calls could change or delete more than they were asked to. They now refuse with an explanation." 4,737 stars; MIT. [Source](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.14.53)

## Top 3 moves from multi agent tools

1. **OpenClaw v2026.12.8, v2026.12.9 and v2026.12.10.** Published 10 Dec at 21:49 UTC, 11 Dec at 21:59 UTC and 12 Dec at 03:48 UTC. In v2026.12.9 you can "Send a new direction while OpenClaw waits on an eligible local or sandbox command, child task, or computer wait, without killing the running command." See [OpenClaw alternatives](/blog/openclaw-alternatives/). [Source](https://github.com/openclaw/openclaw/releases/tag/v2026.12.9)
2. **Copilot CLI v1.0.125.** Published 11 Dec at 17:38 UTC. It adds `copilot sessions list` "to list local or remote sessions without opening the interactive CLI, with `--json` output for scripts". See [GitHub Copilot CLI alternatives](/blog/github-copilot-cli-alternatives/). [Source](https://github.com/github/copilot-cli/releases/tag/v1.0.125)
3. **CrewAI 1.15.52.** Published 11 Dec at 18:52 UTC. Its notes list "Graduate conversational agents and agent projects from experimental" and add `crewai flow states` "to list a flow's persisted states". See [CrewAI alternatives](/blog/crewai-alternatives/). [Source](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52)

## Top 2 rising repos

1. **ARTEX.** "Autonomous penetration testing that keeps its receipts", its README says: a self hosted platform where "a planner splits a goal into intents, workers execute them with real tools". 1,090 stars in a day on GitHub trending, 39,389 in total; AGPL 3.0. [Source](https://github.com/BaaRai/ARTEX)
2. **Ponytail.** A skill that makes your agent write less code. "Ponytail puts him inside your AI agent", its README says of the lazy senior developer who replaces fifty lines with one. 1,109 stars in a day on GitHub trending, 210,761 in total; MIT. [Source](https://github.com/DietrichGebert/ponytail)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 5 things people are talking about

1. **Did an OpenAI model prove the abc conjecture?** OpenAI posted a manuscript titled "The abc conjecture" to its openai/math repository on 12 Dec, written by an unnamed internal model; its own Lean catalogue, which includes the abc formalization, lists its review status as "unchecked". 508 points on [Hacker News](https://news.ycombinator.com/item?id=50867875), posted 12 Dec at 18:11 UTC. See [what the paper claims](/blog/openai-abc-conjecture/). [Source](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)
2. **Would a US bill log who downloads agent harnesses?** Neil Macintyre's notes of 11 Dec say the proposed TRACE Act "requires a record of people who upload or download certain agent loops and harnesses" developed in designated countries. 342 points on [Hacker News](https://news.ycombinator.com/item?id=50862859), posted 12 Dec at 05:16 UTC. [Source](https://neilmacintyre.com/posts/trace-act/)
3. **What did the PostHog attacker want?** AI keys. PostHog's post of 11 Dec says the attacker "took 329 third-party AI provider keys", sent to PostHog in plain text "such as LLM traces, AI chats, and SQL queries". Its timeline lists the first step: "Used a bug in our MCP server". 183 points on [Hacker News](https://news.ycombinator.com/item?id=50860362), posted 11 Dec at 22:46 UTC. [Source](https://posthog.com/blog/posthog-attack-dec-2026)
4. **Do research agents search for their own guess?** Dan Shapiro's post of 8 Dec, before this window, names it search smuggling: "guessing an answer, then searching for websites that support your guess." 710 points on [Hacker News](https://news.ycombinator.com/item?id=50863065), posted 12 Dec at 06:09 UTC. [Source](https://www.danshapiro.com/blog/2026/12/search-smuggling/)
5. **How close is Astra to Claude Fable 5.2?** One point, in Artificial Analysis's own figures of 11 Dec: at max effort Astra reaches 64 on its Intelligence Index, "behind only Claude Fable 5.2 (65)", and costs "$6.13 per Intelligence Index task against $26.54 for Claude Fable 5.2". 504 points on [Hacker News](https://news.ycombinator.com/item?id=50859326), posted 11 Dec at 21:12 UTC. [Source](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, used a scout's Google, Hacker News and GitHub notes from 12 Dec as leads, and rechecked every item on its own page on 13 Dec 2026. Hacker News points were read on 13 Dec at 04:03 UTC and GitHub stars from 04:05 to 04:15 UTC. Gemini CLI shipped only nightly builds; LangGraph 1.3.2 and 1.3.3, LiteLLM and Orca are left out for space. For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-12-13/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-12-13/motion.js"></script>
