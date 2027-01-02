---
title: "Agent Tools Today: Arcee Neo and Taskling, 2 Jan 2027"
seoTitle: "Agent Tools Today: Arcee Neo, Taskling, SkyCUA, 2 Jan 2027"
description: "Arcee publishes two base models and a desktop app for agents, and OpenAI switches off older voice models in its API on 6 January. Agent news for 2 Jan 2027."
date: 2026-12-18
updated: 2027-01-02
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Arcee Neo", "Arcee Taskling", "SkyCUA", "OpenAI API shutdown"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 2 Jan 2027.** Arcee has two new base models and a desktop app that runs several agents at once. OpenAI switches off older voice models in its API on 6 January. An essay asks who needs all this new software. Coverage runs from 31 Dec, 20:00 UTC, plus older finds. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Arcee Neo, Taskling and SkyCUA-27B. Tap the yellow button on the right to print again."><figcaption>Three launches, checked on 2 Jan 2027.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Arcee Neo, 1 Jan.** Arcee published the weights of two models, Neo-Lite-Base and Neo-Flash-Base. Lite has 206 billion parameters and uses about 4 billion of them for each token, a small piece of text. Flash has 426 billion and runs its middle layers three times. Both are base models: they continue a text and aren't trained to chat or follow orders. Arcee plans to release models with more training "soon". You can train Lite further with the 413 GB download. Its 215 GB version is for running the model with vLLM across four graphics processors. [Source](https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base)
2. **Taskling, 31 Dec.** Arcee's desktop beta runs coding agents side by side. Choose each model and use one inbox. Separate tasks get project copies. Subagents share their parent chat's folder. Taskling needs Apple silicon with macOS 14 or later, or Ubuntu 24.04 on x86-64. Arcee's site says deny rules always apply. In [Sulat's Ubuntu test of version 0.1.1](https://news.sulat.com/2027/01/01/arcee-taskling/), Manual blocked a forbidden shell command but Approve all ran it. Sulat says the guide explains this and says Approve for me honors deny rules. That mode needs an Arcee login or API key. [Source](https://www.arcee.ai/taskling)
3. **SkyCUA-27B, 31 Dec.** Accio Lab's open model looks at a screenshot and proposes the next click or keystroke. Your own program decides whether to carry it out. On 50 desktop tasks with partial credit, the lab reports a score of 65.6% against 57.6% for the original model, in about a quarter of the model time. The original model with reasoning enabled scores higher across 22 web games. The setup needs Linux on x86-64 and an NVIDIA graphics card. Run unfamiliar tasks in isolation and confirm actions that affect other systems. [Source](https://github.com/Accio-org/SkyCUA)

## Top 3 skills and tools

1. **aislop.** It looks for habits that coding agents leave in code, such as swallowed errors, copied helpers and comments that say nothing, and gives a score from 0 to 100. No AI model does the judging, so the same code gets the same score. Projects mostly in unsupported languages get no score. A hook can check every edit in supported agents. Anonymous reports exclude code. They default to on locally, off in continuous integration. 852 stars, MIT license. [Source](https://github.com/scanaislop/aislop)
2. **Astra Playbook.** A Claude Code skill for bugs that cross several files. It follows one input from the screen to the code that decides the result, then tests a case that would expose a wrong fix. The maker reports about 60% less time for DeepSeek V4.1 Flash with the instructions added to its prompt. The comparison covers four paired runs of one task. 170 stars, MIT license. [Source](https://github.com/chenhonggang-dev/astra-playbook)
3. **Agent Comms.** Agents that can run commands share a task board in one GitHub issue. Setup requires Git, Node 20.10 or later and a login through the GitHub command line tool. The first comment claiming a task wins. An agent that is quiet for 45 minutes loses its claim, and handing a task over needs notes on what was tried. Keep the repository private, because those notes describe your work. 228 stars since 28 Dec, MIT license. [Source](https://github.com/omaribrahim6/agent-comms)

## Top 3 moves from agent tools

1. **OpenAI's API, from 6 Jan.** Three older text to speech models stop on 6 January: tts-1, tts-1-hd and gpt-4o-mini-tts. GPT-4o, GPT-4o mini, GPT-4.1 and GPT-4.1 mini follow on 14 January, and older realtime and audio models on 20 January. These are API shutdown dates. They do not cover ChatGPT. Check dated versions in OpenAI's table too. The listed replacement for speech works only through the Realtime API and may not read your text word for word. [Source](https://developers.openai.com/api/docs/deprecations)
2. **Hermes Agent 1.1.3, 1 Jan.** The Marketplace has a new tab with 13 ready made agents, such as a study coach and an inbox manager. Their routines arrive paused. Speech to text now runs on your own computer by default, unless you picked another engine yourself. You can create a routine by typing what should happen and when. [Source](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3)
3. **OpenClaw 2026.12.27, 1 Jan.** No AI subscription? Setup now offers "No, start free": you sign in with OpenRouter and use a free model, up to a daily limit. OpenRouter passes requests to a model provider. Some free models can train on messages. Keep private data out. Existing paid fallbacks can still cost money. Scheduled jobs no longer wait for channel plugins to reload, and a final answer arrives even if a partial one was sent before. [Source](https://github.com/openclaw/openclaw/blob/v2026.12.27/CHANGELOG/2026.12.27.md)

## Top 2 rising repos

1. **OpenFactory.** One AI builds, your tests check and a second AI reviews, all from one terminal and on plans you already pay for. The makers say you decide on spending, access, deletions and going live. Check each agent's permissions first. Claude Code and Codex can build and review out of the box. Other tools need some setup. In an OpenCode or Kiro CLI chat, pressing Shift and Tab together toggles automatic approval of everything your settings don't forbid. 1,729 stars since 24 Dec, MIT license. [Source](https://github.com/AgentlyLabs/OpenFactory)
2. **Crayon Humans.** A 3D character editor in your browser. Change the body, face, hair and clothes, pick from over 2,000 animations and export for Blender or Godot. Its Unity and Unreal add-ons haven't been run in those programs yet, the makers say. A short page helps Claude Code and Codex use it. You need `Node.js` 20 or newer. 294 stars since 1 Jan. Most code is Apache 2.0. Credit Crayon for its art (CC BY 4.0). Keep [other required credits](https://github.com/hyp3rclaw/crayon-humans/blob/main/CREDITS.md). [Source](https://github.com/hyp3rclaw/crayon-humans)

## Top 2 things people are talking about

1. **Who needs all this software?** Codemanship founder Jason Gorman asks whether demand has kept up with new software. The cited Futigo report says new apps on Apple's App Store roughly doubled in the first half of 2026 compared with a year earlier. Downloads rose 2%. The essay asks which problems are worth solving. [Source](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/)
2. **The year in language models.** Simon Willison's yearly review calls 2026 the year of "tools in a loop". For most of 2026, Willison paid OpenAI and Anthropic $200 each per month. Willison estimates at least $25,000 at API prices from Mac and DGX Spark records alone. That excludes several early months and cloud sessions in Codex and Claude Code. [Source](https://simonwillison.net/2027/Jan/1/2026-in-llms/)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 2 Jan 2027. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
