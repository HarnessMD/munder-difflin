---
title: "Agent Tools Today: What Was Taken From Google, 30 Dec 2026"
seoTitle: "Agent Tools Today: Gemini Code, iPhone Previews, 30 Dec 2026"
description: "What Google says was copied from Gemini, iPhone app previews without a Mac, and an app that splits a song into its parts, plus new skills for 30 Dec 2026."
date: 2026-12-18
updated: 2026-12-30
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Stem Fission", "Kalino", "Codex Cloud iPhone preview", "Gemini code copied"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 30 Dec 2026.** Google says an attacker copied code from two of its Gemini models, and that it found no signs of access to user data. Also: try an iPhone app idea without a Mac. Coverage runs from 28 Dec, 20:00 UTC, plus older items that our last brief left out. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark iPhone previews, Stem Fission and Kalino. Tap the rollers to print again."><figcaption>Three launches, checked on 30 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **iPhone previews in Codex Cloud, 28 Dec.** Describe an iPhone or iPad app, and Codex Cloud can show you a working preview in your browser. OpenAI offers it to Codex Cloud users on ChatGPT Plus, Pro and Business. It's for trying an idea: nothing gets installed on your phone, and the finished app still needs a Mac with Xcode. Read [what Codex Cloud is](/blog/what-is-codex-cloud/). [Source](https://help.openai.com/en/articles/20001545-using-codex-cloud)
2. **Stem Fission, from Meta's research team, on Hacker News 28 Dec.** Give it a song and you get four files: vocals, drums, bass and everything else. Handy for a karaoke evening or to practice one part. It runs from the command line, and Meta strongly recommends a graphics card: at BF16 precision the large model needs 7 GB of video memory and the small one needs 4 GB. Only use music you have the rights to. 560 stars, MIT license. [Source](https://github.com/facebookresearch/stem-fission)
3. **Kalino 0.2.3, 28 Dec.** This free voice agent clicks and types in your apps. It runs on Macs with Apple silicon and macOS 15 or later, Windows x64 and Linux with X11. Use ChatGPT Plus or Pro, an API key or your own server. Model use can cost extra. The maker says it asks by default before it sends, deletes or pays. On a Mac it needs Screen Recording, Accessibility, Input Monitoring and Microphone permissions. Close private windows first and stay with it. An outside API provider gets screenshots and your words as text. 324 stars, Apache 2.0 license. More like it: [Skydive alternatives](/blog/openai-skydive-alternatives/). [Source](https://github.com/anycua/kalino)

## Top 3 skills and plugins

1. **better-microcopy.** Your coding agent rewrites the words on buttons, dialogs and error messages, after checking in the code what a button really does. Its own example: "Export" becomes "Export all 280 customers" when that is what gets exported. You can also paste the instructions into a chat. Created 29 Dec. 272 stars, 0BSD license. [Source](https://github.com/rileycx/better-microcopy)
2. **Ethical Genealogy Agent Kit.** For family research with Claude Code, Codex and other agents. You choose where your family lived, and it adds the skills for those places. It treats people as living unless a record shows the death or they were born more than 110 years ago. A check scans text files for names on a private list. Review everything yourself before sharing, including photos. Created 28 Dec. 82 stars, MIT license. [Source](https://github.com/starl3xx/ethical-genealogy-agent-kit)
3. **Pitch a project.** Your agent reads a project, a product or an idea and makes a short film, slides, a script and a document in one style. Check the script for the source of each number. It flags missing sources. It needs `Node.js`, version 22 or later, and Chrome, Chromium or Edge. Films also need ffmpeg, plus npm for the first one. Created 27 Dec. 14 stars, MIT license. [Source](https://github.com/jeevapravin/pitch-a-project)

## Top 3 moves from agent tools

1. **OpenCode 2.7.0, 29 Dec.** Check your rules after this update if you limit what OpenCode may do. The separate `webfetch` tool is gone, and web pages are now fetched inside Code Mode, still under the `webfetch` permission. Custom agents also need permission to run code to fetch pages directly. Code Mode scripts can call specific parts of OpenCode, under a new permission named `opencode_api`. The built in Plan agent denies that one by default. [Source](https://github.com/anomalyco/opencode/releases/tag/v2.7.0)
2. **Hermes Agent 1.1.2, published 28 Dec.** After a task worth repeating, Hermes can offer to run it on a schedule. Nothing is saved without your yes. It's a trial: only new installs that share usage metrics take part, and half of them see the offer. It does not appear in messaging apps. [Source](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2)
3. **OpenAI agents on Amazon Bedrock, 28 Dec.** Companies on Amazon's cloud can try managed agents that run on OpenAI's Codex harness, as a preview in four regions: Mumbai, N. Virginia, Ohio and Oregon. Amazon lists no separate charge for the agents during the preview. Model use and other AWS services still cost money. [Source](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)

## Top 2 rising repos

1. **Garage.** Repair guides for cars on a 3D model: pick a job, and it shows which part, which tool and how tight. AI agents build and review the guides. The most jobs so far are for the 2023 Ram 1500 Big Horn with the 5.7 liter engine (28) and the 2005 Mazda Miata in Mazdaspeed trim (24). The Ram model was built from published sizes. Parts and tightening instructions can differ on other versions of a car. Compare every step with your car's repair manual. If you're unsure, leave brakes, airbags and work under a lifted car to a mechanic. Created 27 Dec. 189 stars. MIT license for the code, CC BY-SA 4.0 for the 3D models, repair jobs, parts data and pictures. [Source](https://github.com/iprotsiuk/garage)
2. **MiniCPM-o 5.5.** An open model for developers. It keeps listening and watching while it speaks and works, so you can interrupt it. OpenBMB released it for download on 29 Dec and says it runs in real time on an M4 iPad. A separate app, [CPM-o Desktop](https://github.com/OpenBMB/CPM-o-Desktop), can pass spoken requests to Codex or Claude Code. You connect the models yourself, and your audio goes to the voice server you choose. 27,547 stars, collected since January 2024. Apache 2.0 license. [Source](https://github.com/OpenBMB/MiniCPM-o)

## Top 2 things people are talking about

1. **The copied Gemini code.** Google says an attacker got into a separate test system on 24 and 25 Dec and copied code from versions of Gemini 4 Hydrogen and Gemini 4 Carbon. It reports no signs of access to customer, user or training data. Google says it blocked the attacker's access to that system. We explain it in [was Gemini hacked?](/blog/was-gemini-hacked/) [Source](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
2. **A prompt that learns from old bugs.** Boris Cherny, who created Claude Code, asks an agent to read every past bug in a project and add the checks that would have stopped it. The news site Sulat tried it on a budgeting app. When Sulat put back 60 old bugs, the original checks flagged 32 cases. Claude Code flagged 34, but its two extra alerts were about unrelated issues. Codex flagged 36 and all four extra alerts were right. Of 60 bugs fixed later, the agents had already spotted two. The new checks caught none of the rest. [Source](https://news.sulat.com/2026/12/28/cherny-past-bugs-prompt/)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 30 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
