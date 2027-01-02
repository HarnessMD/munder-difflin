---
title: "Agent Tools Today: Grok 5 Opens Its Beta, 1 Jan 2027"
seoTitle: "Agent Tools Today: Grok 5, River-1-Base, 1 Jan 2027"
description: "Grok 5 enters a closed beta, River AI publishes the weights of a giant model, and fake downloads go after Claude Code logins. Agent news for 1 Jan 2027."
date: 2026-12-18
updated: 2027-01-01
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Grok 5 beta", "River-1-Base", "Qwen-Image-3.5", "Digger malware"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 1 Jan 2027.** Grok 5 is out as a closed beta. River AI says four people built a model with 2.66 trillion parameters. And security researchers describe fake downloads that go after Claude Code logins. Coverage runs from 30 Dec, 20:00 UTC, plus older finds. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Grok 5, River-1-Base and Qwen-Image-3.5. Tap the rollers to print again."><figcaption>Three launches, checked on 1 Jan 2027.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Grok 5, 31 Dec.** SpaceXSI's new model for coding, engineering and office work opened as a closed beta. Subscribers to Grok's Ultra plan, $200 a month on the web, can use it now. Everyone else can ask for access, and there is no date for a full release. On the Artificial Analysis index, which puts nine tests into one number, it scores 60, against 65 for Claude Opus 5.6 and 34 for Grok 4.7. More: [what is Grok 5?](/blog/grok-5/) [Source](https://spacexsi.com/news/grok-5)
2. **River-1-Base, 31 Dec.** River AI published the weights, the numbers behind its model with 2.66 trillion parameters. River says four people built it in about 60 days. At an example rental rate of $5.45 per chip per hour, River estimates the training run cost about $7.5 million. This base model continues text and isn't trained to chat or follow orders. The files take up about 5.3 TB. If you share a model you built or improved with these weights outside your organization, its name must include "River". [Source](https://river.ai/river-1-base)
3. **Qwen-Image-3.5, 30 Dec.** Alibaba's new model makes and edits pictures. You can give it up to 10 reference pictures, mark the spot to change, and get a product photo or logo with a transparent background. Alibaba says details hold over more than 100 rounds of edits. In its cloud, the international price is $0.012 for a finished picture at the smaller size, plus $0.008 for each picture you hand in. [Source](https://www.alibabacloud.com/help/en/model-studio/newly-released-models)

## Top 3 skills and plugins

1. **picgrep.** Find two cats on a sofa without a dog, or scans with an invoice number. Your agent can use picgrep as a skill or through the Model Context Protocol (MCP). It searches locally and leaves pictures unchanged. A cloud agent can send its provider file paths, search results, preview sheets and pictures it opens. Detectors make mistakes, so check counts. 322 stars. The code has an MIT license. Some model packs restrict commercial use. [Source](https://github.com/sunmodza/picgrep)
2. **Wet Pixels.** Tell Claude Code or Codex what you want and it draws and animates pixel art, then exports sprite sheets for a game. Drawing needs only Python and one add on. Live light and weather need the free Godot engine. It is an alpha version. 4,058 stars, MIT license. [Source](https://github.com/DeadInternetStudios/wet-pixels)
3. **Unslop Dashboard.** For a dashboard an AI built that looks like every other one. The skill tells Claude to adjust spacing, colors, icons, type and charts one layer at a time, keep your brand color and compare names and numbers before and after. 353 stars, MIT license. [Source](https://github.com/yasirnoori/unslop-dashboard)

## Top 3 moves from agent tools

1. **Orca 1.4.329, 31 Dec.** For edits by Claude, Codex or OpenCode, the approval card shows the first changed lines. Choose Details to see the full text. On the phone you can set a thread aside or mark it done, and your computers show the same. The new phone look needs one app update, which may take a day or two to pass the stores. [Source](https://github.com/stablyai/orca/releases/tag/v1.4.329)
2. **OpenClaw 2026.12.25, 31 Dec.** A scheduled job now keeps to the tools and apps its owner may use today, also when it starts helpers. Only the owner and administrators can change it. Finished answers survive a Gateway restart during delivery. Collectors and forked sessions can now run commands on paired devices when automatic review approves them. Commands that need a person stay blocked. [Source](https://github.com/openclaw/openclaw/blob/v2026.12.25/CHANGELOG/2026.12.25.md)
3. **Gemini 3.8 Flash and 3.6 Flash, from 1 Jan.** Google lists paid Standard prices per million tokens for both models. Input doubles from $0.75 through 31 December to $1.50 from 1 January. Output doubles from $3.75 to $7.50 on the same dates. Both models also have a free tier. If you run an agent on your own Gemini key, check its spending limit. More: [Gemini API prices](/blog/gemini-api-pricing-2027/). [Source](https://ai.google.dev/gemini-api/docs/pricing)

## Top 2 rising repos

1. **LastKV.** A model keeps notes on pieces of text called tokens. LastKV lets layers share one set of notes. Its developers report that in their Qwen4 preview this cuts memory for the global cache by 90%. There are versions for video and 3D scenes too. It is for people who run or train models themselves. 774 stars. The code uses the MIT license, with some vLLM files under Apache 2.0. [Source](https://github.com/Zefan-Cai/LastKV)
2. **VoiceDive.** Talk to your Mac to open apps, click and type. The maker puts it at about 60% of the smarts of OpenAI's Skydive. You need an OpenRouter account with credit. The maker estimates $0.20 an hour of constant use. No ChatGPT plan needed. It requires Apple silicon, macOS 26 or later and permission to use the microphone, record the screen and system audio, and control your Mac. Audio stays local. For cloud tasks, OpenRouter gets your transcribed words, recent conversation, buttons and text from the active window including chats, other window titles, your memory document and sometimes a screenshot. Turn on "Ask Before Sending, Deleting or Paying" first. Public code for noncommercial use. 308 stars. [Source](https://github.com/KinGao294/voicedive/blob/main/README.en.md)

## Top 2 things people are talking about

1. **How does a language model work?** Jonathan Huang's guide of 29 Dec explains it with one sentence, "The capital of France is", and small tables you can follow by eye. It collected 1,128 points on Hacker News. One tip from it: repeat your instruction at the end of a long prompt, after the article you pasted. The model then reads it with the whole text in view. [Source](https://www.jonathanlhuang.com/llms/)
2. **Fake downloads that take AI logins.** Unit 42, the research team of Palo Alto Networks, described a Windows program called Digger on 28 Dec. The attackers use over 100 web addresses that imitate about 40 tools. Digger targets browser cookies, Cursor login and account data, Discord tokens and the file that stores Claude Code login tokens. The imitated products were not broken into, Unit 42 says. Before you download a tool, check that the address is the maker's own. [Source](https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 1 Jan 2027. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
