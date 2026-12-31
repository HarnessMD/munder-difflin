---
title: "Agent Tools Today, 2 Dec 2026: Amazon Ergo and Claude Managed Agents"
seoTitle: "Agent Tools Today (2 Dec 2026): Launches, Skills and MCP"
description: "The top launches, skills, multi agent moves, rising repos and talking points in AI agents from 1 to 2 Dec 2026, each with its source and date."
date: 2026-12-02
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today 2 dec 2026"
secondaryKeywords: ["amazon ergo open weights", "claude managed agents amazon bedrock", "cursor is now grok build", "claude code v2.1.334", "codex rust-v0.173.0", "ty 1.0 language server"]
tags: ["Daily Brief", "Skills", "MCP", "Security"]
---

Agent tools today, 2 Dec 2026: Amazon released Ergo, an open weights coding model, Claude Managed Agents reached Amazon Bedrock in preview, and Cursor became Grok Build in a post of 30 Nov that the 1 Dec brief missed. It covers 1 Dec 04:00 UTC to 2 Dec 04:00 UTC. Checked 2 Dec 2026. Previous edition: [1 Dec](/blog/agent-tools-today-2026-12-01/).

<figure class="mg" data-scene="pinwheel"><img src="/blog/assets/media/agent-tools-today-2026-12-02/pinwheel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a pinwheel with three lilac blades turns on a blue stick with a yellow pin, and the blades read Ergo, Bedrock and Grok Build. As each blade passes the top, a sky trail follows it and the blade turns mint. Tapping a blade stops the spin and shows a soft white tag: open weights for Ergo, preview for Bedrock and 30 Nov for Grok Build."><figcaption>The three lead items, from their own pages, read 2 Dec 2026.</figcaption></figure>

## Top 5 launches

1. **Amazon Ergo.** Amazon's post of 1 Dec calls Ergo "an agentic reasoning model built for real-world work" and releases it "as a fully open-weights model" under the Amazon Ergo Open-Weights License. It "Works with Claude Code, Codex, OpenCode, and Kiro". On Amazon Bedrock it costs "$1 per million input tokens and $3 per million output tokens" as of 1 Dec. On DeepSWE it scores 74.2 against Kimi K3.1 Pro's 77.9, in Amazon's own figures. AWS added Ergo to the [AgentCore harness](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-harness-amazon-ergo/) the same day. 1,116 points on [Hacker News](https://news.ycombinator.com/item?id=50718402), posted 1 Dec at 17:52 UTC. See [what is Amazon Ergo?](/blog/what-is-amazon-ergo/) [Source](https://www.aboutamazon.com/amazon-ergo)
2. **Claude Managed Agents for Amazon Bedrock.** In preview since 1 Dec. AWS calls it "a fully managed service that AWS operates, so you run Claude agents inside the AWS environment you already trust". It is in 14 AWS Regions, and "There's no additional charge for Claude Managed Agents: you pay only for the Claude models and AWS resources your agents use." See [our re:Invent 2026 guide](/blog/aws-reinvent-2026-agent-team/). [Source](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/)
3. **Cursor is now Grok Build.** Dated 30 Nov, before this window; the 1 Dec brief missed it. "Cursor becomes the Grok Build desktop app", and the Grok Build TUI gets "Cursor's agent harness and third-party models built in". [Hacker News](https://news.ycombinator.com/item?id=50703930) item posted 30 Nov at 18:38 UTC. See [Cursor is now Grok Build](/blog/cursor-is-now-grok-build/). [Source](https://grok.com/news/cursor-is-now-grok-build)
4. **Claude Code v2.1.334.** Published 1 Dec at 22:12 UTC. `/model` gets a search box "when the list has more than 25 models", and `/code-review` now follows `REVIEW.md` files "in folders above a committed change", not only the root one. `modelPricing` gains `cacheWrite5m` and `cacheWrite1h` keys. [Source](https://github.com/anthropics/claude-code/releases/tag/v2.1.334)
5. **Codex rust-v0.173.0.** Published 2 Dec at 02:16 UTC. Supported synchronous command and MCP tool hooks "can set `onFailure` to `block`", so "A failed `PreToolUse` check then prevents the tool from running." Codex also "shares MCP connections by default". See [what Codex is](/blog/what-is-codex/). [Source](https://github.com/openai/codex/releases/tag/rust-v0.173.0)

## Top 2 skills, MCP servers and plugins

1. **Draftmux.** "Polish the text your coding agent writes before it goes out", its README says. Hand a PR description off from Claude Code or pi, and it opens "next to a live preview of how it will look on GitHub, in Slack or wherever it's going". `draftmux skill install` adds the skill. A commit landed 1 Dec at 20:48 UTC; 142 stars; MIT. 199 points on [Hacker News](https://news.ycombinator.com/item?id=50713581), posted 1 Dec at 11:29 UTC. [Source](https://github.com/raine/draftmux)
2. **Diagram Design.** It was in the 25 and 26 Nov briefs. "An agent skill that draws diagrams as one self-contained HTML + SVG file, in your brand", says its README. 14 commits landed in the window, with plugin manifests at 2.6.192 by 23:45 UTC. 897 stars in a day on GitHub trending, 77,263 in total; MIT. [Source](https://github.com/cathrynlavery/diagram-design)

## Top 2 moves from multi agent tools

1. **Orca v1.4.285 and v1.4.286.** Published 1 Dec at 11:43 and 22:33 UTC. You can now "Add MCP servers directly in Orca" and "keep shared Codex servers across restarts". In [v1.4.286](https://github.com/stablyai/orca/releases/tag/v1.4.286), agent automations "accept lowercase RRULE keywords such as `FREQ=weekly`". See [Orca alternatives](/blog/orca-alternatives/). [Source](https://github.com/stablyai/orca/releases/tag/v1.4.285)
2. **OpenAI Agents SDK v0.26.2.** Published 1 Dec at 18:40 UTC. It fixes "the risk of running a previously rejected tool call after a change to the tool's approval default", by preserving "per-call decisions when changing tool approval defaults". [Source](https://github.com/openai/openai-agents-python/releases/tag/v0.26.2)

## Top rising repo

1. **Cubebot.** "Persistent AI agents on infrastructure you control", its README says: "Each agent has its own name, memory, workspace and computer", and an orchestrator splits tasks across agents. Idle agents sleep, then "dream" to tidy their memory. Our view: that is more housekeeping than most of us manage. A "Release v0.7.3" commit landed 1 Dec at 19:08 UTC. 135 stars; Apache 2.0. [Source](https://github.com/vicotrbb/cubebot)

Stars can rise for reasons other than use: names to watch, not picks.

## Top 5 things people are talking about

1. **Is ty ready for production?** Yes, says Astral's post of 1 Dec: "We're ready to recommend it for production use, for all users." Ty 1.0 is a Python type checker and language server written in Rust, and in Astral's own editor benchmarks it was the fastest language server on 14 of 17 ecosystem projects. 489 points on [Hacker News](https://news.ycombinator.com/item?id=50717444), posted 1 Dec at 16:55 UTC. [Source](https://astral.sh/blog/ty-1.0)
2. **What does Claude's 5 minute cache cost?** About 23% of a coding bill, says Requesty's post of 1 Dec. In its own figures for 24 Oct to 22 Nov 2026, "23.1% of the total Claude bill" went to rebuilding expired caches, against 9.3% on GPT models, whose default lasts 30 minutes. 350 points on [Hacker News](https://news.ycombinator.com/item?id=50717029), posted 1 Dec at 16:27 UTC. See [prompt caching for AI agents](/blog/prompt-caching-for-ai-agents/). [Source](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)
3. **Did an AI lab break encryption?** No, argues Ben Recht's post of 1 Dec. He writes that Anthropic's lattice result is pure theory that would have to run on a quantum computer: "This is a total nothing result." 515 points on [Hacker News](https://news.ycombinator.com/item?id=50716305), posted 1 Dec at 15:37 UTC. See [is ML-KEM still safe?](/blog/anthropic-lattice-cryptography-ml-kem/) [Source](https://www.argmin.net/p/cryptopocalypse)
4. **Should every AI found bug make headlines?** No, writes shubs, an Assetnote cofounder, in a post of 2 Dec: "These stunts are causing a real level of fatigue across an industry of defenders." 82 points on [Hacker News](https://news.ycombinator.com/item?id=50723511), posted 2 Dec at 00:52 UTC. [Source](https://shubs.io/can-we-stop-with-the-vulnerability-fear-uncertainty-and-doubt-please/)
5. **Why draw images with code?** Because "everything is editable", writes Simon Willison in his post of 28 Nov, which reached [Hacker News](https://news.ycombinator.com/item?id=50724017) on 2 Dec at 01:56 UTC. He writes that a model with a coding agent can make any image that a file on disk or a script's output can represent. [Source](https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/)

## How this list is built

We checked GitHub releases, the Hacker News front page and GitHub trending ourselves, used a scout's Google, Hacker News and GitHub notes as leads, and rechecked every item on its own page on 2 Dec 2026. Hacker News points were read on 2 Dec at 03:46 UTC and GitHub stars at 03:47 UTC. Cloudflare's Clairic post is dated 18 Nov. Caveling 2 Mini and Google's CellGemma are left out for space. Kiro Crew is left out: its only release in the window, v0.15.0-rc.1, is a prerelease. OpenWork v0.18.75 changes artifact names and updater manifests; LangGraph 1.2.25 is small fixes. Dario Amodei's essay was in the 1 Dec brief; see [why Anthropic delayed its next model](/blog/why-anthropic-delayed-its-next-model/). For daily Claude Code use, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today-2026-12-02/motion.css"><script defer src="/blog/assets/media/agent-tools-today-2026-12-02/motion.js"></script>
