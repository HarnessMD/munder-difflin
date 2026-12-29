---
title: "Agent Tools Today: Check Your Claude Files, 29 Dec 2026"
seoTitle: "Agent Tools Today: Claude Files, FastAPI, 29 Dec 2026"
description: "Which Claude files to check after the outage of 27 Dec, Android apps on your computer, and a stranger who plays the AI, plus new skills for 29 Dec 2026."
date: 2026-12-18
updated: 2026-12-29
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["FastAPI MCP", "Tinydroid", "SomebodyGPT", "Claude outage 27 December"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 29 Dec 2026.** Used Claude Cowork or Claude Code on the web on Sunday? Check your files: some may be missing or damaged. Also: Android apps on your computer. Coverage runs from 28 Dec 04:12 UTC, plus older items that our last brief left out. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark FastAPI with MCP, Tinydroid and SomebodyGPT. Tap the rollers to print again."><figcaption>Three launches, checked on 29 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **FastAPI with MCP, 27 Dec.** FastAPI is a popular way to build web services in Python. Since version 0.169.0, a developer can turn a function, such as a stock check, into a tool that Codex, ChatGPT or Claude can call. The makers warn that by default anyone who can reach the MCP server can call its tools, and that the app's own login rules don't cover them. So set up authentication on the MCP server itself before sharing it. New to the term? Read [what an MCP server is](/blog/what-is-an-mcp-server/). [Source](https://fastapi.tiangolo.com/tutorial/mcp/)
2. **Tinydroid, 28 Dec.** On Windows, drag an Android app file into Tinydroid to try it without running a whole virtual phone. There are Linux and browser versions too. It's experimental. Of 368 apps the maker tried, 169 did their job, 179 started but mostly needed an account, server or second device, and 20 failed. Windows Defender may flag the unsigned download. Check it before trying it on a computer without private data. The maker says it has no ties to crypto tokens. 751 stars. It's free for personal use, and business use needs a paid license. [Source](https://github.com/zhinea/tinydroid)
3. **SomebodyGPT, on Hacker News 28 Dec.** Ask a question as if to ChatGPT. A stranger has 60 seconds to answer in text or a drawing. You can answer for others too. It's free for ages 16 and up, with no email needed. Questions and answers can go public. Leave out names, work and anything private. Never rely on replies for health, legal, money or safety decisions. [Source](https://somebodygpt.com/)

## Top 3 skills and plugins

1. **And Then But.** For anyone who writes email series, videos or stories: before writing, your agent checks that each part leads to the next with a "but" or a "therefore", not just "and then". With real facts it may only choose and reorder, never invent. Its own example is a series of eight emails for a free trial. Created 27 Dec. 39 stars, MIT license. [Source](https://github.com/noahmorriz/and-then-but)
2. **Claude Live Status.** A Claude Code side panel in English and German for the desktop app on Windows and Mac. In a terminal you get text. It shows your usage limits and when they reset, which agents are at work, and the steps done and still to come. A short tone sounds when Claude is done or needs you. It's a community plugin, not made by Anthropic. Created 28 Dec. 64 stars, MIT license. [Source](https://github.com/kromminga15-prog/Claude-Live-Status)
3. **nullish skills.** For small businesses in Switzerland that use nullish: your agent learns which account to choose for a booking, how to match bank payments with invoices, and when to stop and ask you. The skill covers VAT and payroll too, so let your accountant look at the first results. If you only want to ask questions, start with a Read key. Created 28 Dec. 15 stars, MIT license. [Source](https://github.com/usenullish/skills)

## Top 3 moves from agent tools

1. **Orca 1.4.326, 28 Dec.** This patch fixes a terminal crash. Turn on the experimental Unified sidebar to start a chat without picking a project and see chats and workspaces together. It's off by default. Turn off worker agents and task tracking to have a bot do the work itself and reply in chat. You can send GitLab, Linear and Jira tasks to a bot. [Source](https://github.com/stablyai/orca/releases/tag/v1.4.326)
2. **OpenClaw 2026.12.22, 28 Dec.** When you set or edit a single reminder without a time offset, the Gateway now uses the time zone you name. Check saved reminders yourself. Chat summaries make room for your earliest available message but may shorten it. Repeating jobs due during startup now join the queue. [Source](https://github.com/openclaw/openclaw/releases/tag/v2026.12.22)
3. **T3 Code 0.1.18, 26 Dec.** Type `/secret` to hand an agent a masked key instead of pasting it into the chat. GitHub Copilot is now built in: sign in and use it like the other agents. On Windows and Linux, a beta setting keeps agents running after you close the window. [Source](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18)

## Top 2 rising repos

1. **Freehand, from Microsoft.** An agent with one tool and instructions of about 200 words; the model decides the rest. Its makers report the highest scores and lowest costs against six rivals, including Codex and Claude Code, across five benchmarks with leading models. With weaker models they found rivals could score higher. It's an alpha with no sandbox: commands run with your permissions and nothing asks first, so use it only in a container or a virtual machine. Created 17 Nov. 15,005 stars, MIT license. [Source](https://github.com/microsoft/FreeHand)
2. **bloodwall.** A guard for Claude Code that runs on your own computer. It can hide keys and passwords in tool results and block reads of known credential files. An OpenCode plugin is available too. Failed tools can still expose secrets, so don't rely on bloodwall alone. Created 28 Dec. 33 stars, MIT license. [Source](https://github.com/yanstd888/bloodwall)

## Top 2 things people are talking about

1. **The Claude outage of Sunday, 27 Dec.** Anthropic says that some files in cloud sessions of Claude Code on the web and Claude Cowork may be missing or damaged. Check the files from sessions, chats and project threads that you used between 10:40 and 11:30 UTC. If something looks wrong, go on in a new session, and don't delete or archive the old one. [Source](https://status.claude.com/incidents/vvbkfxvwkx5m)
2. **The fraud check in Claude Desktop.** Anthropic says it tested the check from December 15 to 27 on fewer than 10% of Free, Pro, Max and Ultra accounts using the app. Anthropic says it collected details such as hashed machine IDs, hardware specifications and antivirus status without reading chats or documents. The company says it turned the test off and is deleting the data except where the law requires it to keep records. Update the app to remove the code: on the default Stable channel, you need version 20.3155.2 or later. [Source](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 29 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
