---
title: "Agent Tools Today: A Free Design Tool, 31 Dec 2026"
seoTitle: "Agent Tools Today: Bleed, Hardwire, Flywheel, 31 Dec 2026"
description: "A free design tool that people and agents share, gadgets built from one sentence, and what changes for AI tools that read your Gmail, for 31 Dec 2026."
date: 2026-12-18
updated: 2026-12-31
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Bleed design tool", "Hardwire", "Hindsight Flywheel", "Google Workspace MCP requirement"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 31 Dec 2026.** A new design tool runs in your browser, costs nothing and lets an AI agent work in the same file. Also: from 1 February, outside AI agents need Google's own door to reach your Gmail. Coverage runs from 29 Dec, 20:00 UTC, plus older finds. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Bleed, Hardwire and Flywheel. Tap the rollers to print again."><figcaption>Three launches, checked on 31 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Bleed, 29 Dec.** Layout, photo editing and code on one canvas, in your browser, free and without an account. It opens Figma, Photoshop and SVG files. Your agent can join the file over MCP: you give it a code that lets it read, comment or edit for 15 minutes to 24 hours, and you can undo a whole turn of its work in one click. Designs stay on your computer. If the agent uses Bleed's hosted address, though, their server can read its requests as they pass through. The desktop versions are alpha. 443 stars, MIT license. [Source](https://github.com/R44VC0RP/bleed)
2. **Hardwire, 29 Dec.** Say what gadget you want, such as a plant that tells you when it's thirsty. The agent you already use, for example Codex or Claude, picks the parts, plans the wires in 3D and writes the program. You can try it on a virtual Arduino, Pico or ESP32 board first. Hardwire is in alpha. Codex and Claude need an adapter and Node 22 or later. Building and flashing don't ask for a yes each time, so unplug the boards you care about. 256 stars, MIT license. [Source](https://github.com/Keven-Crick/hardwire)
3. **Flywheel, from the makers of Hindsight.** A team of agents owns a result, such as sales meetings per week, instead of a list of tasks. It remembers what it tried and changes the plan. You choose which decisions need you. Flywheel puts those and drafts for review in your inbox. It uses Claude Code and Codex, with a subscription or an API key, and runs on your computer. You need `Node.js` 22.19 or later, and the first local Hindsight startup downloads a few gigabytes. More on its memory: [what is Hindsight?](/blog/what-is-hindsight/) 112 stars, MIT license. [Source](https://github.com/hindsightai/flywheel)

## Top 3 skills and plugins

1. **Data broker opt out.** Claude looks for sites that show your name and address, writes a removal request for each and can send them through Chrome and your email. You approve the email text and recipient list once. Claude may also ask you to approve each email, depending on your settings. It starts with your full name, city and state, and each company you write to gets details that match your record. It can't promise that a company removes you, and data can come back. Checking sites in Chrome needs a paid Claude plan. 270 stars, MIT license. [Source](https://github.com/ghostayame/data-broker-opt-out-skill)
2. **unslop-ui.** For everybody who builds pages with an agent: 50 checks for what makes a screen look AI made, such as decoration without a purpose, vague error messages or too many buttons that compete. Each check says when to leave a thing alone. It reports what it changed. 200 stars, MIT license. [Source](https://github.com/una/unslop-ui)
3. **Elemental agent skills.** Three skills for longer projects with Claude Code or Codex. One writes down your rules for hard choices, one sets goals with numbers, and one tests a new idea cheaply and ends with a verdict: adopt, adapt, reject or ask. You approve the rules and the goals. 253 stars, MIT license. [Source](https://github.com/frankchu91/elemental-agent-skills)

## Top 3 moves from agent tools

1. **Google Workspace, from 1 Feb 2027.** Outside AI agents that read Gmail, Calendar, Drive and other Workspace data must then use Google's own MCP servers or its command line tool. A Workspace super administrator must certify that a project qualifies for the internal use exception. From 1 April, Google also enforces its usage limits. The free level includes up to 5,000 requests a day per project and product for these MCP servers. If you use an AI tool with your work mail, ask its maker how it connects. [Source](https://developers.google.com/workspace/guides/quota-usage-tiers)
2. **Antigravity CLI 1.6.6, 30 Dec.** Terminal alerts are off by default. The ready alert now waits for background tasks to finish, except for services that keep running. Steps the app approves for a subagent no longer trigger alerts. When you open a local project through a symbolic link or Windows junction, the app now treats files inside it as part of the project. In some modes it can approve edits there automatically. [Source](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.6.6)
3. **OpenClaw 2026.12.24, 30 Dec.** Ask it for a plugin or a skill and you get an install card, so you can review it before anything is installed. A plugin's website, privacy policy and terms are now easy to check first. If an update fails, going back keeps your chats. One thing to watch: a newly installed plugin becomes the default for the tools it brings. [Source](https://github.com/openclaw/openclaw/blob/v2026.12.24/CHANGELOG/2026.12.24.md)

## Top 2 rising repos

1. **Marlin.** The compressed Marlin 4B model takes 2.6 GB. A Hacker News headline said it beats Gemma 12B. The maker measured speed on the compressed model. The six accuracy scores in its table come from a version with higher precision. Gemma 4 12B leads on all six tests, averaging 78.0% against Marlin's 66.0%. The table puts Devstral 2 24B at 65.1% and lists its compressed size as 14.3 GB. 412 stars, Apache 2.0 license. [Source](https://github.com/simeronAI/marlin)
2. **Agent Sprite Forge.** Codex, Grok or Antigravity can use these skills to make characters, moves, maps and small browser games. Claude Code can direct the work but needs one of those tools to draw. The license covers the code. Pictures you make fall under the terms of the AI that drew them. 14,944 stars, collected since April. MIT license. [Source](https://github.com/0x0funky/agent-sprite-forge)

## Top 2 things people are talking about

1. **Would you let an agent invest £100?** Britain's financial regulator published answers from 667 adults on 29 Dec 2026. Of them, 8% would let an AI agent invest within limits they had set, without approving each trade, and 4% would let it invest without limits or approval. About half would not be comfortable with an agent moving money between their accounts. The regulator's advice: start with research, never share bank passwords, and know how to stop the agent. [Source](https://www.fca.org.uk/news/press-releases/fca-urges-consumers-stay-control-ai-agents-invest-their-behalf)
2. **"Google Is Banning Gmail API Scripts with Claude Code and Codex"** was a Hacker News headline on 29 Dec. From 1 February, Google requires outside agents to use its MCP servers or command line tool to read Gmail, whoever wrote the script. A Workspace super administrator must certify eligible internal projects for the exception. [Source](https://developers.google.com/workspace/guides/quota-usage-tiers)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 31 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
