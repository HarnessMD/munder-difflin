---
title: "Agent Tools Today, 30 Nov 2026: Antigravity Quota and Vibe Kanban"
seoTitle: "Agent Tools Today (30 Nov 2026): Launches, Skills and MCP"
description: "The top launches, skills, multi agent moves, rising repos and talking points in AI agents from 29 to 30 Nov 2026, each with its source and date."
date: 2026-11-30
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 30 nov 2026"
secondaryKeywords: ["antigravity custom agent quota", "vibe kanban v0.1.47", "claude dwarf planet candidate", "opencode v2.4.3", "orca v1.4.282", "trojanmaxxing"]
tags: ["Daily Brief", "Skills", "MCP", "Security"]
---

Agent tools today, 30 Nov 2026: an Antigravity user reports custom agents drawing four times the quota per token, Vibe Kanban v0.1.47 fixes two security issues, and a dwarf planet candidate found with Claude reached Hacker News. It covers 29 Nov 04:00 UTC to 30 Nov 04:00 UTC. Checked 30 Nov 2026. Previous edition: [29 Nov](/blog/agent-tools-today-2026-11-29/).

<figure class="mg" data-scene="starchart"><img src="/blog/assets/media/agent-tools-today-2026-11-30/starchart.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a blue star chart holds three lilac stars joined by a sky line, and they read Antigravity, Vibe Kanban and Dwarf planet. A yellow dot travels along the line, and as it reaches each star, the star turns mint and its words brighten. Tapping a star stops the dot and shows a soft white tag with the date on its own page: 26 Nov for Antigravity, 29 Nov for Vibe Kanban and 11 Nov for Dwarf planet."><figcaption>The three lead items, from their own pages dated 11, 26 and 29 Nov 2026, read 30 Nov 2026.</figcaption></figure>

## Top 3 launches

1. **Qwen Code v0.29.1.** Published 29 Nov at 17:43 UTC. A new `worktree.root` setting "controls where CLI and Web Shell session worktrees are created, restored, and cleaned up". `/verify-pr` gains "automatic runs on pushes to write-permission PRs". [Source](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.1)
2. **OpenClaw v2026.11.12.** Published 29 Nov at 05:53 UTC. Its [changelog](https://raw.githubusercontent.com/openclaw/openclaw/main/CHANGELOG/2026.11.12.md) calls it "a patch release focused on reliability across models, updates, messaging, and memory". One security fix stops Microsoft Teams agent replies "sending another session's sandbox files". See [OpenClaw alternatives](/blog/openclaw-alternatives/). [Source](https://github.com/openclaw/openclaw/releases/tag/v2026.11.12)
3. **Plannotator v0.29.8.** Published 29 Nov at 11:44 UTC. `/plannotator-inbox off` turns its Inbox off for one session, and the Inbox can start its new agents in T3 Code. "Picking a model for a new OpenCode agent now works: with a real OpenCode the list was always empty." [Source](https://github.com/backnotprop/plannotator/releases/tag/v0.29.8)

## Top 2 skills, MCP servers and plugins

1. **App Store Compliance plugin.** It was in the 29 Nov brief. A pull request merged 29 Nov at 09:50 UTC packages it "as an installable agent skills plugin" for Claude Code and Codex: `/plugin marketplace add mjmirza/app-store-compliance` adds the skills, "the `agent-os` commands and the guard hook". 715 stars in a day on GitHub trending on 30 Nov, 9,261 in total. See [the App Store rejection checklist](/blog/app-store-rejection-checklist/). [Source](https://github.com/mjmirza/app-store-compliance/pull/2440)
2. **AutoClip v1.6.4.** It was in the 27 Nov brief. Published 29 Nov at 14:39 UTC, it adds clipping through MCP and CLI so "Claude Code, Codex, and Cursor users can clip directly with their existing subscription", plus plugin marketplace manifests for its skills and MCP server. 557 stars in a day on GitHub trending on 30 Nov, 18,809 in total; MIT. [Source](https://github.com/zhouxiaoka/autoclip/releases/tag/v1.6.4)

## Top 3 moves from multi agent tools

1. **Vibe Kanban v0.1.47.** Published 29 Nov at 09:12 UTC, it "fixes two high-severity issues in the local app". Through DNS rebinding, "A web page could use the local server as you while Vibe Kanban was running", and relayed requests now need "a valid signature on every route". The hosted Vibe Kanban Cloud "has shut down"; local workspaces, agents and diffs "work as before", and if you host the cloud server and relay yourself, `VK_SHARED_API_BASE` and `VK_SHARED_RELAY_API_BASE` bring those features back. See [a Vibe Kanban alternative](/blog/vibe-kanban-alternative/). [Source](https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.47.1795936102)
2. **OpenCode v2.4.3.** Published 29 Nov at 19:38 UTC. Desktop gets an Automations view where you can "pause, resume, or delete" automations, and 11 new themes. A skill loaded from an MCP server now brings "per-version approval prompts", and "Claude Agent subagent processes now stop automatically once the subagent goes idle." See [OpenCode 2.4](/blog/opencode-2-4/). [Source](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)
3. **Orca v1.4.282 and v1.4.283.** Published 29 Nov at 10:14 UTC and 30 Nov at 02:22 UTC. Orca "now runs natively on Windows on Arm", and an experimental Activity inbox lists "unread agent replies, agents waiting on you, and bot items that need your input". In [v1.4.283](https://github.com/stablyai/orca/releases/tag/v1.4.283), bot chats "retain their tools across an Orca restart or update". See [Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.282)

## Top rising repo

1. **Claude-BugHunter.** It was in the 27 and 29 Nov briefs. Three security fixes landed on 29 Nov between 23:43 and 23:46 UTC. A tested site could plant `$(...)` in a curl probe for the `--hunt` agent, "so the planted command executed on the operator's machine". Its dashboard now [blocks DNS rebinding](https://github.com/elementalsouls/Claude-BugHunter/commit/396cf485af6d26986b349d891a9190e87f4147b2), and its skills [no longer tell agents](https://github.com/elementalsouls/Claude-BugHunter/commit/18670ab9dc9c171e2b198a2b7d3dadbc5e1d4af5) to install graphql-cop from PyPI, a name its author "never published". 1,221 stars in a day on GitHub trending on 30 Nov, 28,810 in total; MIT. More in [what Claude-BugHunter is](/blog/what-is-claude-bughunter/). [Source](https://github.com/elementalsouls/Claude-BugHunter/commit/e07ffefc9ff11a33cc7f9da3b434610aeb1cd0fa)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 4 things people are talking about

1. **Do Antigravity custom agents use more quota?** Not any more: later on 30 Nov the same account wrote that the change was reverted (added 27 Dec 2026). When this edition came out the answer was yes, said a reply on the issue from a repository collaborator, though it gives no multiplier. A user reports that in Antigravity CLI 1.5.17, `agy acp --agent` with a custom agent consumes "exactly 4.00× Gemini weekly and 5-hour quota per token" compared with 1.5.16, while the default agent's rate did not change. On 27 Nov the collaborator replied: "This is intentional, not a regression." The reply says custom agents draw quota at a higher rate and points to rules or skills for the standard rate. The issue, opened 26 Nov, is closed as completed, as read on 30 Nov at 04:04 UTC. 618 points on [Hacker News](https://news.ycombinator.com/item?id=50686688), posted 29 Nov at 10:46 UTC. More in [what Google Antigravity is](/blog/what-is-google-antigravity/). [Source](https://github.com/google-antigravity/antigravity-cli/issues/1890)
2. **Did Claude help find a dwarf planet candidate?** Yes, says Joshua Wolk's post of 11 Nov, written before the window. The author writes that Fable 5.2, a Claude model, spotted a bug in the orbit code; with it fixed, one of 50 billion orbits checked against old public telescope images matched. Its size "makes this a borderline candidate for dwarf planet status". It has no name yet. 210 points on [Hacker News](https://news.ycombinator.com/item?id=50693649), posted 29 Nov at 23:39 UTC. [Source](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate)
3. **Can an agent backdoor a vision model by editing its weights?** Yes, says the TrojanMaxxing paper, submitted 20 Nov, before the window. Its abstract says the authors used Claude Opus 5.5 and Mythos 5.2 agents to backdoor vision language models without optimization or training, and reports, in the authors' own figures, attack success rates "of 93%-100% on content moderation and 78%-100% on OCR while maintaining clean accuracy". 203 points on [Hacker News](https://news.ycombinator.com/item?id=50689903), posted 29 Nov at 17:12 UTC. [Source](https://arxiv.org/abs/2611.27425)
4. **What does a self hosted agent factory look like?** For Dmitry Kudryavtsev, one VM per project on a home Proxmox box, says his post of 29 Nov. His harness, tipoca, listens for Forgejo webhooks: label an issue `status/ready` and a Claude Code instance should pick it up. Secrets sit behind a proxy "so agents never have access to them". We think putting the CI runner in its own isolated VLAN is the part worth copying. 65 points on [Hacker News](https://news.ycombinator.com/item?id=50693617), posted 29 Nov at 23:36 UTC. [Source](https://kudmitry.com/articles/self-hosted-software-development-factory/)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, used a scout's Google, Hacker News and GitHub notes as leads, and rechecked every item on its own page. Hacker News points were read on 30 Nov at 04:04 UTC and GitHub stars at 04:06 UTC. The Antigravity issue, Wolk's post and the TrojanMaxxing paper predate the window; each is listed for its Hacker News discussion, posted in it. Posts from Google DeepMind (23 Nov), Simon Willison (28 Nov) and Martin Alderson (27 Nov) predate it too. OpenHands v1.47.0 is left out for space, OpenWork v0.18.74 is mostly build naming, OpenSRE v0.1.2026.11.30 lists no changes, and Qwen Code's SDK v0.1.41 only bundles a newer CLI. For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-11-30/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-11-30/motion.js"></script>
