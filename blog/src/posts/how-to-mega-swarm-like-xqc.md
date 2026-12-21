---
title: 'How to "Mega Swarm" like XQC?'
seoTitle: 'How to "Mega Swarm" Like xQc: 9 Ways to Run an AI Agent Swarm'
description: "Every way to mega swarm like xQc: Munder Difflin, Claude Code and Codex subagents, agent teams, Git worktrees and the big agent SDKs. Checked 21 Dec 2026."
date: 2026-12-21
checked: 2026-12-21
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "mega swarm like xqc"
secondaryKeywords: ["how to swarm like xqc", "xqc mega swarm", "xqc swarm", "agent swarm tools", "how to run an ai agent swarm", "claude code subagents", "codex subagents"]
tags: ["Guides", "Vibe Coding", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, ryan, jim, dwight, kevin, michael]
feature: team
takeaways:
  - title: "Many agents, one goal"
    text: "A mega swarm points a crowd of agents at one job, like the 23 subagents xQc put on a single car."
    source: "Decrypt, 15 Dec 2026"
  - title: "Nine ways in"
    text: "Desktop apps, Claude Code, Codex, Git worktrees and agent SDKs can all run a swarm. They differ in who holds the plan."
    source: "Provider docs"
  - title: "Cap it before you scale"
    text: "Big swarms burn tokens fast. Set a spend cap for each agent before you add more of them."
    source: "Codex docs, CryptoSlate"
faq:
  - q: "What does mega swarm mean?"
    a: "Here it means xQc's biggest pushes, where he points as many AI agents as he can at one goal at the same time. Decrypt reported 23 subagents working on one car and, later, about 53 agents running at once."
  - q: "How did xQc swarm his agents?"
    a: "He told Claude that when he says swarm, it should open a bunch of subagents and split the work. He started with Claude Code in Roblox Studio, later put Codex in charge, then built in Unreal Engine 5, TalkEsport and DataCamp report."
  - q: "What is the easiest way to mega swarm without writing code?"
    a: "A desktop app like Munder Difflin, where you tell the orchestrator what you want and it hands the work to a team of agents. The other easy way is to ask Claude Code or Codex to use subagents."
  - q: "How many agents can Claude Code and Codex run at once?"
    a: "Claude Code's docs say at least 20 subagents can run at once by default, and you can raise that. Codex lets you cap how many agent threads are open. Codex lead Thibault Sottiaux showed xQc how to let Codex call up to 128."
  - q: "Is mega swarming expensive?"
    a: "It can be. Codex's docs say subagent runs use more tokens than a single agent doing the same job. Reports put one of xQc's streams above $8,000 of extra Claude use, so set caps first and add agents only for work that does not overlap."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>To mega swarm like xQc, give one lead agent a goal and let it open many helper agents on parts that can run side by side.</strong> The easiest ways in are Munder Difflin, Claude Code subagents and Codex subagents. The agent kits from OpenAI, Google and LangChain do the same thing in code. Set a spend cap before you go big.</p></div>

To mega swarm like xQc, put one agent in charge, tell it to open as many helpers as the job can use, and let them build parts at the same time. Decrypt reported on 15 December 2026 that he had "23 subagents working on a single sedan," and later about 53 agents at once. Here is every way we know.

<a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to the streamer? Start with [who xQc is and what he is building](/blog/who-is-xqc/).

## What does "mega swarm" mean?

A normal swarm spreads agents across several jobs. A mega swarm points a crowd of them at one goal at once. xQc set the rule: when he says swarm, open a bunch of subagents and split the work. Then he kept turning the number up.

Every way below does the same three things. One lead holds the plan. Workers take pieces that do not overlap. Someone checks the result. The ways differ in where that happens and how much you set up.

<figure class="mg" data-scene="fan"><img src="/blog/assets/media/how-to-mega-swarm-like-xqc/fan.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line One lead, many workers. A yellow box marked lead draws a line down to each of eight boxes marked piece 1 to piece 8, and each piece turns mint in turn. A pill at the bottom reads Someone checks the result. A tap plays it again."><figcaption>Every way on this list is this shape. They differ in who holds the plan.</figcaption></figure>

## 1. Munder Difflin: an office that swarms for you

Munder Difflin turns a mega swarm into an office you can watch. You tell Michael, the orchestrator, what you want. He splits it into tasks and hands each one to the right agent. Each agent runs the real command line tool, like Claude Code, Codex or Gemini CLI, signed in with your own plan, so you can mix them the way xQc mixed Claude and Codex.

A board shows who is on what. A circuit breaker watches every agent for loops and runaway spend, and you can set a token cap for each agent.

## 2. Claude Code subagents: where xQc started

His first Roblox build ran this way. Ask Claude Code to use subagents and it fans the work out. To make a worker you can reuse, put a Markdown file in `.claude/agents/` with a `name` and a `description`. The docs say at least 20 subagents can run at once by default, and you can raise the limit.

## 3. Codex subagents: where xQc went next

Partway through the Roblox build he put OpenAI's Codex in charge, and he kept using OpenAI's tools for his Unreal Engine 5 games. Codex starts agents in parallel and waits for all of them before it answers. Custom agents are TOML files in `.codex/agents/`, and a setting caps how many can be open at once. Codex lead Thibault Sottiaux showed xQc how to let it call up to 128 agents, then warned him: "This will destroy your usage."

## 4. Claude Code agent teams: a swarm that talks to itself

Agent teams are still experimental. You switch them on with `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`. A lead starts teammates who share a task list and message each other directly, not only the lead. They suit work where the pieces depend on each other, like a game's map and its spawn points. More in [our guide to Claude Code agent teams](/blog/claude-code-agent-teams/).

## 5. Claude Code dynamic workflows: a swarm written as a script

Here Claude writes a short script with steps like `parallel()` and `pipeline()` and runs it, so the plan lives in code, not in the model's head. It runs up to 16 agents at once by default. Use it for big jobs you repeat, like testing every level of a game the same way.

## 6. Terminals and Git worktrees: the do it yourself mega swarm

Make a separate copy of your project for each agent with `git worktree add`, open a terminal in each, and start an agent in every one. Nothing collides, because every agent has its own folder. You are the orchestrator, so you merge the work and settle the fights.

<figure class="mg" data-scene="worktrees"><img src="/blog/assets/media/how-to-mega-swarm-like-xqc/worktrees.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line One folder for each agent. Four folders in sky blue, lilac, yellow and mint, marked copy 1 to copy 4, each get a small box marked agent. Lines from all four agents join at a box marked you merge, and a pill reads Nothing collides. A tap plays it again."><figcaption>Each agent works in its own copy. You do the merging.</figcaption></figure>

 It is cheap and flexible, and it gets hard to follow past a handful of agents. [Git worktrees against a full office](/blog/claude-code-git-worktrees-vs-hive/) compares the two.

## 7. OpenAI Agents SDK: a swarm in Python

If you would rather code the swarm, the Agents SDK gives you a manager that calls specialists as tools, or hands control to them with `handoffs`. OpenAI's old Swarm repo now points here, so skip it.

## 8. Google ADK: a swarm as a graph

ADK 2.0 has `Workflow`, where nodes listed together run in parallel and a `JoinNode` collects their results. `AgentTool` wraps one agent as a tool for another. Pick it if you build on Gemini.

## 9. LangGraph, CrewAI and Microsoft Agent Framework

* **LangGraph:** `Send` fans work out and a reducer merges it. The `langgraph-swarm` package adds handoffs between peers.
* **CrewAI:** a hierarchical crew gives you a manager agent that hands out tasks.
* **Microsoft Agent Framework:** Microsoft's successor to AutoGen, which is now archived. Version 1.0 shipped in April 2026, with ready made patterns for teams that work in sequence, at the same time or in a group chat.

## Which way should you pick?

Pick by how much you want to set up yourself.

* **You want to talk, not code:** Munder Difflin, or subagents in Claude Code or Codex.
* **You want full control:** Git worktrees, or one of the SDKs.
* **You want the biggest swarm:** whichever lets you cap spend first.

## How much does a mega swarm cost?

More than one agent, and it climbs with every agent you add. As of December 2026, Codex's own docs say subagent runs use more tokens than one agent doing the same job, and DataCamp, citing Stream Centric, reports one of xQc's streams above $8,000 of extra Claude use. Our guide to [building like xQc without unlimited tokens](/blog/vibe-code-like-xqc-on-a-budget/) covers the cheap version, and [how to build like xQc](/blog/how-to-vibe-code-like-xqc/) covers the habits that make a swarm worth it.

<figure class="mg" data-scene="cap"><img src="/blog/assets/media/how-to-mega-swarm-like-xqc/cap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Set the cap before you scale. Five sky blue bars for 1, 2, 4, 8 and 16 agents grow taller in turn under the label tokens used. A dashed line marked your cap runs across; the last bar stops at it and turns lilac. A pill reads The cap stops runaway spend. A tap plays it again."><figcaption>A cap per agent stops the bill before the swarm gets big.</figcaption></figure>

Want to try a mega swarm this week? <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="end">Get Munder Difflin</a>, hire one lead and three workers, and tell Michael to swarm it. New here? Start with [how to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## Sources

All read or checked on 20 and 21 Dec 2026.

* [xQc's rage coding session](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead), Decrypt, 15 Dec 2026
* [OpenAI's Codex chief shows xQc how to put up to 128 AI agents to work on his game](https://cryptoslate.com/openais-codex-chief-shows-xqc-how-to-put-up-to-128-ai-agents-to-work-on-his-game/), CryptoSlate
* [xQc wears mocap suit to vibe code a ping pong game](https://www.talkesport.com/streaming/xqc-mocap-suit-vibe-coding-ping-pong-game/), TalkEsport
* [xQc vibe coding: 7 lessons](https://www.datacamp.com/blog/lessons-from-xqc-vibe-coding-sessions), DataCamp
* Anthropic, [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) docs, and [agent teams](https://code.claude.com/docs/en/agent-teams) and [workflows](https://code.claude.com/docs/en/workflows) docs
* OpenAI, [Codex subagents](https://developers.openai.com/codex/subagents) docs, and the [Agents SDK multi agent guide](https://openai.github.io/openai-agents-python/multi_agent/)
* Google, [ADK 2.0 docs](https://adk.dev/2.0/)
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin)

<link rel="stylesheet" href="/blog/assets/media/how-to-mega-swarm-like-xqc/motion.css"><script defer src="/blog/assets/media/how-to-mega-swarm-like-xqc/motion.js"></script>
