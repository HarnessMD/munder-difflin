---
title: "Agent Tools Today, 15 Dec 2026: Skydive, DeepSeek Flash, Gemini Agent"
seoTitle: "Agent Tools Today (15 Dec 2026): Launches, Skills and MCP"
description: "The top launches, MCP servers, multi agent moves, rising repos and talking points in AI agents from 14 to 15 Dec 2026, each with its source and date."
date: 2026-12-15
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 15 dec 2026"
secondaryKeywords: ["openai skydive", "deepseek v4.1 flash 1214", "gemini agent", "claude code v2.1.347", "copilot cli v1.0.126", "context mode"]
tags: ["Daily Brief", "MCP", "Computer Use"]
---

Agent tools today, 15 Dec 2026: OpenAI launched Skydive, fast computer use in the ChatGPT app for macOS; DeepSeek shipped V4.1 Flash 1214 at an unchanged API price; Google rolled out the Gemini agent free of charge. It covers 14 Dec 04:00 UTC to 15 Dec 04:00 UTC. Checked 15 Dec 2026. Previous edition: [14 Dec](/blog/agent-tools-today-2026-12-14/).

<figure class="mg" data-scene="windmill"><img src="/blog/assets/media/agent-tools-today-2026-12-15/windmill.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a blue windmill on a mint hill turns three soft white sails labelled Skydive, DeepSeek and Gemini agent. Each sail glows yellow as it passes the top, while thin sky lines drift past like wind. Tapping a sail stops the windmill there and shows a lilac tag: macOS for Skydive, 83.3 for DeepSeek and free of charge for Gemini agent."><figcaption>The three lead items, from their own pages, read 15 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today-2026-12-15&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 5 launches

1. **OpenAI Skydive.** OpenAI's post of 14 Dec calls it "a new interface for your computer that turns words into actions", in the ChatGPT desktop app for macOS. It is rolling out "to all Pro users outside of the European Economic Area, United Kingdom, and Switzerland, and all Business Premium users globally". In the vendor's own figures it took around 2 minutes per OSWorld 2.1 task, against 11 before. 1,149 points on [Hacker News](https://news.ycombinator.com/item?id=50895017), posted 14 Dec at 19:02 UTC. See [What Is OpenAI Skydive?](/blog/what-is-openai-skydive/) [Source](https://openai.com/index/meet-skydive/)
2. **DeepSeek V4.1 Flash 1214.** DeepSeek's change log of 14 Dec says it is live across web, app and API, and "The API calling method and pricing remain unchanged". In DeepSeek's own figures it scores 61.1 on Terminal Bench 4.1, run in the Claude Code harness, and 83.3 on an offline subset of OSWorld V2.1. It now makes parallel tool calls. 1,948 points on [Hacker News](https://news.ycombinator.com/item?id=50889013), posted 14 Dec at 12:40 UTC. See [DeepSeek V4.1 Flash 1214: What Changed, the Price and Agent Setup](/blog/deepseek-v4-1-flash-1214/). [Source](https://api-docs.deepseek.com/updates/)
3. **Gemini agent.** Google's release notes of 14 Dec call it "personal, proactive, and powerful, now in one continuous conversation". It is "Rolling out free of charge in English in the U.S., Canada, and Australia, plus French in Canada and Korean in South Korea", for people 18 or over on personal Google accounts. 450 points on [Hacker News](https://news.ycombinator.com/item?id=50893169), posted 14 Dec at 17:12 UTC. See [Gemini Agent: What Google's New Agent Does, Who Gets It and the Price](/blog/what-is-gemini-agent/). [Source](https://gemini.google/us/release-notes/?hl=en)
4. **Claude Code v2.1.347.** Published 14 Dec at 19:55 UTC. It adds `/eval-builder`, in beta on paid Claude plans, "to test `/code-review` on your past pull requests and see if a `REVIEW.md` change helps". The notes mark 5 changes as breaking; one is that `Bash(rm *)` style allow rules no longer cover commands that `xargs` runs. [Source](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)
5. **Copilot CLI v1.0.126.** Published 14 Dec at 17:03 UTC. It adds "GPT-6.3 Astra to the model picker for accounts with access", and "Stalled MCP tool calls now time out instead of leaving Copilot CLI waiting indefinitely." See [GitHub Copilot CLI alternatives](/blog/github-copilot-cli-alternatives/). [Source](https://github.com/github/copilot-cli/releases/tag/v1.0.126)

## Top 2 skills, MCP servers and plugins

1. **Context Mode.** "A free, local plugin for 11 coding agents. It keeps tool output out of your agent's context window and keeps all usage data on your machine", its README says, "under a source-available license". 1,527 stars in a day on GitHub trending, 40,449 in total, with 36 commits in the window. See [What Is Context Mode? A Plugin That Keeps Tool Output Out of Context](/blog/what-is-context-mode/). [Source](https://github.com/mksglu/context-mode)
2. **DaVinci Resolve MCP v7.1.1 to v10.0.1.** Seven releases in the window, after the 14 Dec brief stopped at v7.1.0. In [v9.0.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v9.0.0), "A change is reported as made only after it is read back"; v10.0.0 extends that to the `--full` tools. [v8.0.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v8.0.0) refuses a change that crashed Resolve twice on the same build. Each of the three says: "None of this has been run in a live Resolve yet." 4,781 stars; MIT. [Source](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v10.0.0)

## Top 3 moves from multi agent tools

1. **Hermes Agent v1.0.4.** Published 14 Dec at 15:00 UTC. A patch that "rolls up the ~146 PRs merged since v1.0.3 into a stable release for every channel"; the curated notes "ship with v1.1.0". 272,379 stars. See [Hermes Agent: what it is, how to install it and what it costs](/blog/what-is-hermes-agent/). [Source](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.4)
2. **Orca v1.4.310.** Published 14 Dec at 10:06 UTC. "Orca now runs in multiple windows, so you can spread your work across your screens." A Telegram connector arrives, and signing in to Antigravity from Orca now uses its new agy login. See [Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.310)
3. **OpenClaw v2026.12.11.** Published 14 Dec at 10:47 UTC, with "226 commits · 164 pull requests · 67 contributors". Its [changelog](https://github.com/openclaw/openclaw/blob/v2026.12.11/CHANGELOG/2026.12.11.md) says gateway restarts now "preserve working chats" and MCP now honors "per-client tool grants". See [OpenClaw alternatives](/blog/openclaw-alternatives/). [Source](https://github.com/openclaw/openclaw/releases/tag/v2026.12.11)

## Top 1 rising repo

1. **HyperFrames.** "The open-source AI video editor: create, edit, remake", HeyGen's README says, then: "Write HTML. Render video. Built for agents." 1,514 stars in a day on GitHub trending, 104,660 in total, with 30 commits in the window; Apache 2.0. [Source](https://github.com/heygen-com/hyperframes)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 3 things people are talking about

1. **Do the Alpöge, Anonymous and Claude Lean proofs check out?** For the statements as written, yes. Andrew Sutherland's page at MIT, checks run with Claude Code and last updated 14 Dec at 16:28 UTC, says "41 of 41 statements pass every check that has finished". It adds: "Whether those statements say what is intended is a separate question, not settled here." 46 points on [Hacker News](https://news.ycombinator.com/item?id=50899093), posted 15 Dec at 00:05 UTC. [Source](https://math.mit.edu/~drew/alpoge-anon-claude/index.html)
2. **How does GPT-6.3 Astra make a video with no video model?** With code. Simon Willison's post of 13 Dec, before this window, says Astra made a 30 second clip from six generated images plus its own animation engine: 1,635 lines of C++, 660 of Python and 158 of JavaScript. 232 points on [Hacker News](https://news.ycombinator.com/item?id=50899404), posted 15 Dec at 00:41 UTC. See [GPT-6.3 Astra: price, persistent mode and benchmarks](/blog/gpt-6-3-astra/). [Source](https://simonwillison.net/2026/Dec/13/astra-is-a-beast/)
3. **Can one agent log eat a disk?** Antigravity CLI issue 1641, opened 18 Nov, before this window, reports a background task's output file "rewritten in full every second while the command runs: 287 GB written in ~3.5 h for a 25 MB log", on agy 1.5.11 for Linux. It was still open on 15 Dec. 513 points on [Hacker News](https://news.ycombinator.com/item?id=50888073), posted 14 Dec at 10:40 UTC. [Source](https://github.com/google-antigravity/antigravity-cli/issues/1641)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, used scouts' notes only as leads, and rechecked every item on its own page on 15 Dec 2026. Hacker News points were read on 15 Dec at 03:38 UTC and GitHub stars from 03:35 to 03:45 UTC. Codex, Gemini CLI, Qwen Code, T3 Code and the OpenAI Agents SDK shipped only alpha, nightly, preview or prerelease builds in the window; CrewAI published no release. For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-12-15/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-12-15/motion.js"></script>
