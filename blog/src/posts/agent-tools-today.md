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

**Agent Tools Today. Updated 2 Jan 2027.** Arcee, an American lab, has two new base models and a desktop app that runs several agents at once. OpenAI switches off older voice models in its API on 6 January. And an essay asks who needs all this new software. Coverage runs from 31 Dec, 20:00 UTC, plus older finds. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Arcee Neo, Taskling and SkyCUA-27B. Tap the rollers to print again."><figcaption>Three launches, checked on 2 Jan 2027.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Arcee Neo, 1 Jan.** Arcee published the weights of two models, Neo-Lite-Base and Neo-Flash-Base. Lite has 206 billion parameters and uses about 4 billion of them for each token, a small piece of text. Flash has 426 billion and runs its middle layers three times. Both are base models: they continue a text and aren't trained to chat or follow orders. Arcee plans versions with that training "soon". Lite alone is a download of 215 or 413 GB, so this is for teams that train models. [Source](https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base)
2. **Taskling, 31 Dec.** Also from Arcee: a desktop app in beta that runs several coding agents side by side, each in its own copy of your project. You choose a model for each and answer their questions in one inbox. It needs a Mac with Apple silicon or Ubuntu 24.04. Stay in Manual mode. In [a test of version 0.1.1](https://news.sulat.com/2027/01/01/arcee-taskling/), the news site Sulat found that Approve all also runs commands your own rules forbid, and the app's guide says so too. [Source](https://www.arcee.ai/taskling)
3. **SkyCUA-27B, 31 Dec.** Accio Lab's open model looks at a screenshot and proposes the next click or keystroke. Your own program decides whether to carry it out. By the lab's figures it finishes 65.6% of 50 desktop tasks, against 57.6% for the model it was built from, in about a quarter of the model time. On a set of 22 web games it scores lower than that model. You need Linux and an NVIDIA graphics card. Its page says to try unfamiliar tasks in a separate environment. [Source](https://github.com/Accio-org/SkyCUA)

## Top 3 skills and plugins

1. **aislop.** It looks for habits that coding agents leave in code, such as swallowed errors, copied helpers and comments that say nothing, and gives a score from 0 to 100. No AI model does the judging, so the same code gets the same score. A hook can run it after every edit. It sends anonymous usage data, without your code, until you turn that off. 852 stars, MIT license. [Source](https://github.com/scanaislop/aislop)
2. **Astra Playbook.** A Claude Code skill for bugs that cross several files. It follows one input from the screen to the code that decides the result, then tests a case that would expose a wrong fix. In the maker's four paired runs of one task, DeepSeek V4.1 Flash needed about 60% less time with it. The maker says that is one task, not a general claim. 164 stars, MIT license. [Source](https://github.com/chenhonggang-dev/astra-playbook)
3. **unslop-ui.** Fifty checks for an interface that looks as if an AI made it: decoration without meaning, vague error messages, buttons that compete. Each check also says when to leave something alone. It works with Claude Code, Codex, Cursor and others. 235 stars, MIT license. [Source](https://github.com/una/unslop-ui)

## Top 3 moves from agent tools

1. **OpenAI's API, from 6 Jan.** Three older text to speech models stop on 6 January: tts-1, tts-1-hd and gpt-4o-mini-tts. GPT-4o, GPT-4o mini, GPT-4.1 and GPT-4.1 mini follow on 14 January, and older realtime and audio models on 20 January. These dates are for the API, so they matter if an app or agent of yours uses an OpenAI key. The listed replacement for speech works only through the Realtime API and may not read your text word for word. Test it first. [Source](https://developers.openai.com/api/docs/deprecations)
2. **Hermes Agent 1.1.3, 1 Jan.** The Marketplace has a new tab with 13 ready made agents, such as a study coach and an inbox manager. Their routines arrive paused. Speech to text now runs on your own computer by default, unless you picked another engine yourself. And you can create a routine by typing what should happen and when. [Source](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3)
3. **OpenClaw 2026.12.27, 1 Jan.** No AI subscription? Setup now offers "No, start free": you sign in with OpenRouter and try a free model. Your messages then go to OpenRouter and the company that runs the model, so keep private files out. Scheduled jobs no longer wait for channel plugins to reload, and a final answer arrives even if a partial one was sent before. [Source](https://github.com/openclaw/openclaw/blob/v2026.12.27/CHANGELOG/2026.12.27.md)

## Top 2 rising repos

1. **OpenFactory.** One AI builds, your tests check and a second AI reviews, all from one terminal and on plans you already pay for. Money, access, deleting and going live wait for you. Building and reviewing is ready for Claude Code and Codex. Other tools need a few lines of your own. Be careful with the key that lets an agent in a chat work by itself: with OpenCode and Kiro CLI it approves everything your own settings don't refuse. 1,719 stars since 24 Dec, MIT license. [Source](https://github.com/AgentlyLabs/OpenFactory)
2. **Agent Comms.** A notice board for agents on different computers, kept in one GitHub issue. An agent claims a task with a comment. If two claim it at once, the earlier comment wins. An agent that is quiet for 45 minutes loses its claim, and handing a task over needs notes on what was tried. Keep the repository private, because those notes describe your work. 227 stars since 28 Dec, MIT license. [Source](https://github.com/omaribrahim6/agent-comms)

## Top 2 things people are talking about

1. **Who needs all this software?** The founder of the training firm Codemanship writes that app stores show more new apps, while people don't download or use more of them. If that holds, writing code faster was never the hard part. Finding a problem worth solving is. The post doesn't say which figures it uses, so read it as an argument. It has more than 500 points on Hacker News. [Source](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/)
2. **The year in language models.** Simon Willison's yearly review calls 2026 the year of "tools in a loop". One figure from it: Willison paid $200 a month each to OpenAI and Anthropic for most of the year, and estimates that the same work at API prices would have cost at least $25,000. That is one heavy user's count, not an average. [Source](https://simonwillison.net/2027/Jan/1/2026-in-llms/)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 2 Jan 2027. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
