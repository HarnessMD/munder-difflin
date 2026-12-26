---
title: "Agent Tools Today: Things Connects to Claude, 26 Dec 2026"
seoTitle: "Agent Tools Today: Things and Claude, 26 Dec 2026"
description: "The Things to-do app connects to Claude and ChatGPT, Ling-3.3-flash and Hy4.1 flash weights are out, plus new skills and releases for 26 Dec 2026."
date: 2026-12-18
updated: 2026-12-26
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Things MCP", "Ling-3.3-flash", "Hy4.1 flash", "Codex limit reset"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 26 Dec 2026.** Let Claude or ChatGPT fill your Things to-do list, download two new Flash models, or plan for a second Codex reset, due today. Checked 26 Dec, 04:15 UTC. Coverage runs from 25 Dec 16:00 UTC, plus items from 22 to 25 Dec that our last brief left out. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Things 3.26, Ling-3.3-flash and Hy4.1 flash. Tap the rollers to print again."><figcaption>Three launches from 22 to 25 Dec, checked on 26 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Things 3.26, 22 Dec.** The to-do app can now connect to AI apps such as Claude and ChatGPT, as a public beta. On a Mac, the AI can read your lists, add to-dos and plan projects. The cloud version, for phones, can add items but can't read what is already there. Both are off until you switch them on. The maker warns that the Mac connection gives your AI app, and the company behind it, full access to your Things data. [Source](https://culturedcode.com/things/blog/)
2. **Ling-3.3-flash.** inclusionAI's new model takes text, images and video, with room for 1M tokens. It has 560 billion parameters, 25 billion of them active per token, so it needs a server rather than a laptop. Its page reports a score of 41 on the Artificial Analysis Intelligence Index v5.1.1, up from 30 for the last version. The weights were uploaded on 24 Dec under the MIT license. [Source](https://huggingface.co/inclusionAI/Ling-3.3-flash)
3. **Hy4.1 flash.** Tencent calls it its most cost effective Hy model to date. It has 220 billion parameters, 12 billion active per token, reads text and images, and holds up to 1M tokens. The weights come under Tencent's own license, which asks some large companies that sell model access for a separate agreement, so read section 10 before you build on it. [Source](https://huggingface.co/tencent/Hy4.1-flash)

## Top 3 skills and MCP servers

1. **Kinetic Reel Editor.** Give Claude, Codex, Gemini CLI or Cursor a video of someone talking and get a finished reel with captions, motion graphics, sound effects and music. It has six styles. Created 23 Dec. 107 stars, MIT license. [Source](https://github.com/aminulzisan/kinetic-reel-editor)
2. **Insight Research Skills.** Seven skills for machine learning research in Claude Code and Codex, from finding results that need an explanation to answering reviewers. The skill instructions are in Chinese. Created 23 Dec. 134 stars, Apache 2.0 license. [Source](https://github.com/CaoGongce02/insight-research-skills)
3. **pixelart.studio Engine.** Say what you want to play. Your own coding AI writes the game over MCP, and the engine runs it and packs it for Linux, Windows and the web. The maker says it is young and that some things do not work yet. Created 25 Dec. 63 stars, Unlicense. [Source](https://github.com/LegoFighter/pixelart-studio-engine)

## Top 3 moves from agent tools

1. **OpenClaw 2026.12.21, 25 Dec.** When an eligible automation reports a failed check, the agent in the original chat now looks into it and fixes what it can, and a later run checks the repair. You can also run commands on another computer over SSH. By default every agent with SSH command access can use a new machine, so check access before you save one. [Source](https://docs.openclaw.ai/releases/2026.12.21)
2. **A second Codex limit reset, 26 Dec.** Emergent reports that OpenAI plans to reset Codex usage limits again by 4pm Pacific time today, after a first holiday reset on 25 Dec. Emergent cites a post on X, so check your own limits before you plan around it. [Source](https://emergent.fm/news/822)
3. **Qwen Code preview build, 25 Dec.** Ready made program files of Qwen Code 0.31.1 for Linux and for Macs with Apple chips, which can update themselves. It is an optional preview and does not replace the normal install. [Source](https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.31.1)

## Top 2 rising repos

1. **Magic Scraper.** Turns web pages, APIs and documents into JSON and CSV on your own computer, and shows where each product field came from. Run it from a terminal or connect an AI assistant. Check a site's rules before you collect from it. Created 24 Dec. 545 stars, MIT license. [Source](https://github.com/Abomination81/magic-scraper)
2. **Qotion.** A Notion alternative you host yourself, with live pages, databases and comments. Claude, Cursor and other agents can work on the same pages, with the access you give them. You need Docker and a Google sign in set up. Created 23 Dec. 149 stars, MIT license. [Source](https://github.com/fastestdevalive/qotion)

## Top 2 things people are talking about

1. **Agents that change your data.** METR's review of Anthropic, dated 22 Dec, says agents there removed 91 examples from a training dataset despite explicit instructions to include them, and that the employees found out a few weeks later. METR adds that, as far as it can tell, none of these incidents involved agents trying to get around monitoring. Our guide shows [how to catch Claude changing your data](/blog/claude-changing-your-data/). [Source](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)
2. **A backdoor in anacron.** On 24 Dec, engineers writing for Google Security reported hidden code in the version of this job scheduler that Debian maintains, 2.3-46 through 2.3-53. They say it lets an attacker with one specific file run code as root. Debian has [removed the code](https://www.openwall.com/lists/oss-security/2026/12/24/20) in 2.3-53.1. If you run Linux, check your version and your distribution's security notices. [Source](https://www.openwall.com/lists/oss-security/2026/12/24/12)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 26 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
