---
title: "Agent Tools Today: TinyASR Turns Speech Into Text, 28 Dec 2026"
seoTitle: "Agent Tools Today: TinyASR, Gemini, 28 Dec 2026"
description: "TinyASR writes down speech on your own device, Gemini gets a limit on code breaking, and OpenAI claims a famous proof, plus new skills for 28 Dec 2026."
date: 2026-12-18
updated: 2026-12-28
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["TinyASR", "Gemini cryptanalysis safeguards", "Parrot test linter", "SkydiveLight"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 28 Dec 2026.** Turn a voice note into text without uploading it, catch tests that check nothing, or get a 7 second launch video from your logo. Checked 28 Dec, 04:12 UTC. Coverage runs from 27 Dec 04:05 UTC, plus items from 17 to 26 Dec that our last brief left out. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark TinyASR, Gemini safeguards and OpenAI preprints. Tap the rollers to print again."><figcaption>Three launches, checked on 28 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **TinyASR.** Telegram's small speech to text model runs on your own phone or computer, from language packs of about 34 MB, in 75 languages. The makers' demo page runs it inside your browser and says that no audio leaves the device. Read the result against the recording before you use it, names and numbers above all. On Hugging Face since 17 Dec. Our guide explains [what TinyASR is](/blog/what-is-tinyasr/) and where it is weak. The code is under the GPL 3.0 license. [Source](https://huggingface.co/TelegramMessenger/TinyASR)
2. **Gemini safeguards on code breaking, 27 Dec.** Google DeepMind has started to roll out limits on Gemini Carbon and Neon that are meant to stop people from using them to break widely used encryption. It says that study, mathematical proofs, security reviews and moving your software to newer encryption still work, and that some harmless requests may be refused by mistake. [Source](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)
3. **OpenAI preprints on a famous problem, 27 Dec.** OpenAI's math folder on GitHub now holds papers by one of its AI models, dated 25 Dec, that claim a proof of the Birch and Swinnerton-Dyer conjecture, one of the seven Millennium Prize Problems. A preprint is a paper that no journal has checked yet, so treat it as a claim until other mathematicians confirm it. [Source](https://github.com/openai/math/blob/main/history.md)

## Top 3 skills and MCP servers

1. **launch video.** Give Claude Code your site and your logo, answer a few questions, and get a 7 second film with sound. The logo stays still in the middle and everything around it cuts. It shows you two or three versions before it renders the one you pick. It needs Node 20, Google Chrome and ffmpeg. Created 26 Dec. 159 stars, MIT license. [Source](https://github.com/SiddDevZ/launch-video-skill)
2. **nvidia-simready-3d.** A Claude skill that searches NVIDIA's free library of 3,285 3D props, makes the files much lighter and saves them for web games, Blender, Unity or Godot. There are no people, animals or whole buildings in the library, and the instructions are in Chinese. Created 27 Dec. The props need a credit (CC BY 4.0). 125 stars, MIT license. [Source](https://github.com/typeu910722-gife/nvidia-simready-3d)
3. **organic-mechanism-draw.** For chemists: your agent draws a reaction mechanism or a catalytic cycle as a picture you can still edit in ChemDraw, and you don't need ChemDraw to make it. It is one day old, so check every arrow yourself. Created 27 Dec. 3 stars, Apache 2.0 license. [Source](https://github.com/m1racle-DgY/organic-mechanism-draw)

## Top 3 moves from agent tools

1. **Orca 1.4.324, 27 Dec.** Choose **Send to bot…** on a GitHub issue or pull request, add a note, and a bot starts work on it in a new chat. Browser tabs that an agent controls now glow violet, so you can see which ones are not yours. Cells pasted from a spreadsheet into its Markdown editor become a table you can edit. [Source](https://github.com/stablyai/orca/releases/tag/v1.4.324)
2. **Hermes Agent 1.1.2, 28 Dec.** The desktop app keeps older versions of your files, so you can compare them and go back. Changes to the agent's memory that wait for your answer get their own window. Some new installs also see a trial: after a task worth repeating, Hermes offers to run it on a schedule, and saves nothing unless you allow it. [Source](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2)
3. **Codex, a change merged on 27 Dec.** A Python program can lend its own functions to one Codex thread. Codex can then ask your program for something only it knows, such as which team owns a part of the code. The newest stable version, 0.180.0, is from 23 Dec and does not have it yet. [Source](https://github.com/openai/codex/pull/71139)

## Top 2 rising repos

1. **Parrot 1.2.1, 27 Dec.** It reads the tests in your latest change and points out the ones that pass without checking anything. Then it breaks your code on purpose and shows which mistakes your tests miss. Works with TypeScript, JavaScript, Python and Rust. Don't use 1.2.0 or older: the maker warns that those versions could change files in your project. 70 stars, MIT license. [Source](https://github.com/ghassan-gaidi/parrot)
2. **SkydiveLight.** An open source agent that watches the screen, listens to you and controls a Windows or Mac computer while you talk. The model runs on a server with large graphics cards, your own or somebody else's, so for most people this is one to watch. See [other Skydive alternatives](/blog/openai-skydive-alternatives/). Created 26 Dec. 122 stars, Apache 2.0 license. [Source](https://github.com/skydivelight/SkydiveLight)

## Top 2 things people are talking about

1. **A device check in Claude Desktop.** Startup Fortune reports that Claude Desktop looked at details of users' computers, and that it isn't clear how many. A user's post lists 136 pieces of data in the Windows version; the site notes that Anthropic has not confirmed the list. It gives the reply of Addy Osmani of Anthropic: the check was a test against people who resell accounts, it read no chats, and it is off. The article adds that it could return. For the training switch, a separate matter, see [does Claude train on your data](/blog/does-claude-train-on-your-data/). [Source](https://startupfortune.com/anthropic-admits-running-a-device-check-inside-claude-desktop/)
2. **California's rules on AI content reach platforms on 1 Jan 2027.** The state's AI Transparency Act is about how people can tell that a picture, video or sound was made with AI. From Friday, its duties also cover large online platforms and platforms that host generative AI systems. Makers of cameras and other capture devices follow a year later. If you run such a platform, ask your lawyer now. [Source](https://www.mofo.com/resources/insights/261001-california-revamps-ai-transparency-requirements)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars are snapshots from 28 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
