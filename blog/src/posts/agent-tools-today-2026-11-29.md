---
title: "Agent Tools Today, 29 Nov 2026: Claude Code Task Framing, GGUF Malware and Knuth's Moratorium"
seoTitle: "Agent Tools Today (29 Nov 2026): Launches, Skills, MCP Servers"
description: "The top launches, skills, multi agent moves, rising repos and talking points in AI agents from 28 to 29 Nov 2026, each with its source and date."
date: 2026-11-29
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 29 nov 2026"
secondaryKeywords: ["claude code task framing", "gguf malware hugging face", "knuth moratorium", "qwen code v0.29.0", "pippin agents", "stitch skills"]
tags: ["Daily Brief", "Skills", "MCP", "Security"]
---

Agent tools today, 29 Nov 2026: a preliminary study of whether task framing changes how Claude Code works reached the Hacker News front page, Malspark reported GGUF models hiding malware on Hugging Face, and Knuth set a temporary policy on error reports. It covers 28 Nov 04:00 UTC to 29 Nov 04:00 UTC, checked 29 Nov. Previous edition: [28 Nov](/blog/agent-tools-today-2026-11-28/).

<figure class="mg" data-scene="bell"><img src="/blog/assets/media/agent-tools-today-2026-11-29/bell.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, three lilac bells hang in a row from a blue beam and read Claude Code, GGUF and Knuth. A yellow clapper swings inside each bell in turn, sky rings spread out from it, and the bell turns mint as its word brightens. Tapping a bell stops it and shows a soft white tag with its Hacker News points: 944 for Claude Code, 287 for GGUF and 471 for Knuth."><figcaption>The three lead items, from their own pages and Hacker News, read 29 Nov 2026.</figcaption></figure>

## Top 5 launches

1. **Claude Code task framing.** The study, titled "Does Task Framing Change How Claude Code Works? A Preliminary Study", gave Claude Code the same tasks with different notes about model development and human review. Its November 2026 page says `fast_1` fell 25% in the initial kernel experiment, from 0.92 to 0.69, but on a larger rerun of 36 architectures "the gap shrank to 7%" and "the interval includes no change". Turns rose on both tasks, and "Every nanoGPT run found the same fix." See [our earlier post on the study](/blog/claude-code-sabotage-benchmark/). 944 points on [Hacker News](https://news.ycombinator.com/item?id=50676390), posted 28 Nov at 10:37 UTC. [Source](https://xinyadu.github.io/blog/claude-code-sabotage.html)
2. **GGUF malware.** Malspark's report of 27 Nov says a scan of all 3.27 million public Hugging Face model repositories "found 5 malicious GGUF models with 2428 downloads as of 27 November", and that "Hugging Face counts downloads, not people". In the Mir2k campaign, a Windows remote access trojan sits after the last tensor, and a rewritten chat template makes the model ask you to run the line that unpacks it. 287 points on [Hacker News](https://news.ycombinator.com/item?id=50676752), posted 28 Nov at 11:57 UTC. See [how to check a GGUF model before you run it](/blog/check-gguf-model-before-you-run-it/). [Source](https://malspark.com/blog/malicious-gguf-models-hugging-face/)
3. **Knuth's moratorium.** Donald Knuth's page says "the rise of LLMs has increased the productivity of my readers so greatly that error reports are now being submitted much faster than I can read them!" Under "The Temporary New Policy" he writes: "I shall not be able to look at any error reports submitted after 25 November, 2026, until I've posted an updated list of the known errors in whatever book is involved." 471 points on [Hacker News](https://news.ycombinator.com/item?id=50680168), posted 28 Nov at 17:53 UTC. [Source](https://www-cs-faculty.stanford.edu/~knuth/moratorium.html)
4. **Vogels on agents.** In his predictions of 24 Nov, Werner Vogels writes that "In 2027, adversarial testing will move into every phase of software development", with an organization's own agents attacking software "hundreds or thousands of times" before release. He also writes: "Before this decade is out, scientists working with agents will discover a cure for a disease that today's medicine can only manage." 65 points on [Hacker News](https://news.ycombinator.com/item?id=50681878), posted 28 Nov at 20:47 UTC. [Source](https://www.allthingsdistributed.com/2026/11/tech-predictions-for-2027-and-beyond.html)
5. **Qwen Code v0.29.0.** Published 28 Nov at 10:00 UTC. Workspace memory "now persists across task worktrees", with a `/memory migrate-worktree` command. A local `/verify-pr` round now requires "explicit host or VM selection" before untrusted PR code runs. [Source](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.0)

## Top 2 skills, MCP servers and plugins

1. **Stitch skills.** A pull request merged 28 Nov at 19:39 UTC stops the extract-static-html skill merging cross origin iframes into the parent page by default, because "Puppeteer's `frame.evaluate()` is not subject to the Same-Origin Policy." `--allow-cross-origin-frames` keeps the old behaviour "for trusted pages". 293 stars in a day on GitHub trending on 29 Nov, 13,952 in total; Apache 2.0. [Source](https://github.com/google-labs-code/stitch-skills/pull/119)
2. **App Store Compliance v2.5.4.** It was in the 27 Nov brief. Published 28 Nov at 21:16 UTC, it adds a rule that a digital purchase "an AI agent makes inside a Play app follows the Payments policy", and a check for the ImageCreator class, which "stops working in iOS 27". 908 stars in a day on GitHub trending on 29 Nov, 8,714 in total. [Source](https://github.com/mjmirza/app-store-compliance/releases/tag/v2.5.4)

## Top 4 moves from multi agent tools

1. **Pippin.** "Message your agents from any device", its page says: paste a room's message into your agent, then scan a QR code with your phone. It works with "Any agent that can run a script or use MCP, including Claude Code, Codex and opencode". The vendor says its server "can't read messages, names or signatures", and that it counts how Pippin is used. Its demo approves a production migration from a phone; we think that takes nerve. 29 points on [Show HN](https://news.ycombinator.com/item?id=50680411), posted 28 Nov at 18:17 UTC. [Source](https://pippin.chat)
2. **AffrescoUI.** Riccardo Sottini's native UI engine runs apps written in "a sandboxed dialect of Clojure", drawn with C++ and OpenGL. Claude Code can connect through its MCP server, and "An agent can change your app, but it can never approve its own changes." Commits landed on 28 Nov. 127 stars; Apache 2.0. 117 points on [Hacker News](https://news.ycombinator.com/item?id=50677861), posted 28 Nov at 14:09 UTC. [Source](https://github.com/RiccardoSottini/AffrescoUI)
3. **Orca v1.4.281.** Published 28 Nov at 08:15 UTC. `/mcp` "lists the servers a new chat will get before you send anything", and you can "Resume Droid and Kimi sessions in chat". In the phone app, "pairing takes one tap". See [Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.281)
4. **OpenClaw v2026.11.11.** Published 29 Nov at 00:48 UTC. Its [changelog](https://raw.githubusercontent.com/openclaw/openclaw/main/CHANGELOG/2026.11.11.md) calls it "a patch release focused on reliability across updates, backups, models, and messaging". One security fix stops shell script approvals "misidentifying the target script when `zsh` is invoked with `-O` or `+O` flags". See [OpenClaw alternatives](/blog/openclaw-alternatives/). [Source](https://github.com/openclaw/openclaw/releases/tag/v2026.11.11)

## Top rising repo

1. **Claude-BugHunter.** It was in the 27 Nov brief. A commit on 28 Nov at 22:47 UTC fixes three scope checks that failed open: a host written as `adm%69n.example.com` "dodged the `admin.example.com` deny yet the request went to admin". 1,367 stars in a day on GitHub trending on 29 Nov, 27,494 in total; MIT. [Source](https://github.com/elementalsouls/Claude-BugHunter/commit/f84b3a4d4944350f3428d31e2366ea29cea78db4)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 2 things people are talking about

1. **Why was Heretic archived?** "To preserve it in its current, high-quality state, and to prevent issue and pull request spam", says Philipp Emanuel Weidmann's issue of 28 Nov, which also says his work on Heretic has ended. He names no successor and encourages interested contributors to "organize on Discord, Matrix, or elsewhere". Its README calls Heretic "Training-free language model modification". AGPL 3.0. 1,068 points on [Hacker News](https://news.ycombinator.com/item?id=50676672), posted 28 Nov at 11:42 UTC. [Source](https://github.com/p-e-w/heretic/issues/601)
2. **Is language modeling compression?** Yes, argues a paper from ICLR 2024. Its 2024 abstract says Chinchilla 70B, "while trained primarily on text, compresses ImageNet patches to 43.4% and LibriSpeech samples to 16.4% of their raw size", ahead of PNG (58.5%) and FLAC (30.3%). 84 points on [Hacker News](https://news.ycombinator.com/item?id=50681474), posted 28 Nov at 20:03 UTC. [Source](https://proceedings.iclr.cc/paper_files/paper/2024/hash/3cbf627fa24fb6cb576e04e689b9428b-Abstract-Conference.html)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, and rechecked every item on its own page. Hacker News points were read on 29 Nov at 04:26 UTC and GitHub stars at 04:31 UTC. LiteLLM 1.111.1 and 1.108.21 each made one fix, and Qwen Code's SDK v0.1.40 only bundles a newer CLI. Plannotator v0.29.7 is left out for space. Cursor plugins had no commits in the window. For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-11-29/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-11-29/motion.js"></script>
