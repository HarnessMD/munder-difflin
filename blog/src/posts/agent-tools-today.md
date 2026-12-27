---
title: "Agent Tools Today: Open Maker Designs in 3D, 27 Dec 2026"
seoTitle: "Agent Tools Today: Open Maker, Alma, 27 Dec 2026"
description: "Open Maker turns words into 3D prints, Alma shows your coding agents as chats, and Blood Browser needs no Chrome, plus new skills for 27 Dec 2026."
date: 2026-12-18
updated: 2026-12-27
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Open Maker", "Alma herdr", "Blood Browser", "Lacuna"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 27 Dec 2026.** Describe an object and print it in 3D, answer your coding agents from your phone, or stop passwords before they reach an AI company. Checked 27 Dec, 04:05 UTC. Coverage runs from 26 Dec 04:15 UTC, plus items from 22 to 26 Dec that our last brief left out. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Open Maker, Alma and Blood Browser. Tap the rollers to print again."><figcaption>Three launches from 24 to 26 Dec, checked on 27 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Open Maker 0.1.6, 25 Dec.** Say what you want, and the AI you already use, such as Claude Code or Codex, designs it in 3D on your own Mac or PC. You get sliders for the sizes that matter and files for a 3D printer. Four founders in Bengaluru built it as an alternative to [Claude 3D Builds](/blog/claude-3d-builds/), and say 3D Builds can still do some things it can't. It is a beta, and the downloaded app isn't signed yet, so your computer will stop it the first time. AGPL 3.0 license. [Source](https://github.com/afterlight-engineering/open-maker)
2. **Alma.** One app that shows your Claude Code, Codex and pi agents as chats and puts the ones waiting for you first. The agents run in herdr, and you can answer them from a Mac, Windows or Linux computer or from your phone. The iPhone and Android apps are in public beta. Its public repository dates from 24 Dec. 6,228 stars, MIT license. Compare [other herdr options](/blog/herdr-alternatives/). [Source](https://github.com/yetone/alma)
3. **Blood Browser 0.1.3, 26 Dec.** A new browser for scraping and automation, with no Chromium inside. On Linux and on Macs with Apple chips, an MCP server is built in, so Claude Code, Codex and Cursor can browse with it. The Windows version does not have it yet. In the maker's own test of version 0.1.1, it crawled 933 pages in 3.8 seconds, against 14.5 for headless Chromium. The maker adds that the gap shrinks on heavy sites and that Chrome wins some. Check a site's rules before you collect from it. MIT license. [Source](https://github.com/context-dot-dev/blood-browser)

## Top 3 skills and MCP servers

1. **Lacuna 1.7.0, 27 Dec.** A plugin for Claude Code, Codex and OpenCode that looks for passwords and keys in what your agent is about to send, then asks whether to blank them out, block the message or carry on. In Codex it can block a message you type, but it can't blank out the secret in it. The check runs on your own computer, on a Mac or Linux. Created 23 Dec. 30 stars, Apache 2.0 license. [Source](https://github.com/leverage-computer/lacuna)
2. **Last 1 Year.** Fourteen skills that turn dated notes, calendar entries or commits into a review of your year. Start with a few excerpts and take private details out first: the maker warns that a skill file on your computer does not mean your notes are processed there. Created 24 Dec. 33 stars, MIT license. [Source](https://github.com/Neeeophytee/last-1-year)
3. **illustrate.** Name a machine or an organ of the body and get a page that explains it, with a drawing you can play, cut open and turn round. The maker has tested it with Claude models in Claude Code only so far. Created 23 Dec. 160 stars, MIT license. [Source](https://github.com/boraiks/illustrate)

## Top 3 moves from agent tools

1. **Qwen Code 0.32.0, 26 Dec.** Its browser view, Web Shell, can now make charts from the table rows you select, and shows column statistics beside them. The notes list one breaking change: Qwen Code's server mode now runs skills from where they are installed instead of copying them for each turn. [Source](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0)
2. **CrewAI 1.15.55, 26 Dec.** Agents get a tool that searches Excel files by meaning. The update also hides credentials in traces, and keeps the keys of tools and MCP servers out of checkpoints. [Source](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55)
3. **OpenCode's new terminal app, preview 10, 26 Dec.** `opencode-native` is written in Rust, and looks and works like the current OpenCode screen. It is a preview: the team has run it on Linux, and says it has not tried every platform by hand yet. [Source](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10)

## Top 2 rising repos

1. **Chop.** A video editor for Macs with Apple chips. Drop in your footage, say what you want, and get a cut you can still edit by hand. It runs the Claude Code or Codex you already have, on your own plan. Created 26 Dec. 111 stars, AGPL 3.0 license. [Source](https://github.com/ReedG20/chop)
2. **SenPai Academy.** Plain text instructions that turn your AI agent into a tutor. It plans lessons, checks your work and helps you pick up where you stopped, for Python, French, physics or whatever you name. Created 24 Dec. 172 stars, Apache 2.0 license. [Source](https://github.com/MatinSenPai/senpai-academy)

## Top 2 things people are talking about

1. **Laptop models are about 11 months behind.** Epoch AI found that the best open weight models small enough for a MacBook Pro with 48GB of memory took 11.2 months on average, since January 2024, to match the top models on its capability index. If you want to try one, see [how to run an agent team on a local model](/blog/local-llm-agent-team/). [Source](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
2. **"Everyone is building something."** A Hacker News post from 26 Dec argues that people now build so many tools that nobody tries anyone else's. It drew more than 1,400 points and 1,000 comments in a day. Before you build your next tool, spend ten minutes looking for one that exists. [Source](https://news.ycombinator.com/item?id=51061881)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 27 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
