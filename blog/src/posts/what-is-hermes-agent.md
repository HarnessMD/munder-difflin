---
title: "Hermes Agent: what it is, how to install it and what it costs"
description: "Hermes Agent 1.0 explained: Nous Research's MIT licensed agent with memory, skills and chat channels. What changed, how to install it and what it costs."
date: 2026-10-03
updated: 2026-12-14
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "hermes agent"
secondaryKeywords: ["what is hermes agent", "hermes agent nous research", "hermes agent vs openclaw", "hermes agent install", "is hermes agent free"]
tags: ["Concepts", "Open Source", "CLI Agents"]
faq:
  - q: "Is Hermes Agent free?"
    a: "Yes. The code is MIT licensed and costs nothing to install. You pay for the model you connect: your own API key, a supported subscription, or a Nous Portal plan. Since 1.0, setup offers a free model with no account and no API key."
  - q: "What is new in Hermes Agent 1.0?"
    a: "Version 1.0.0, \"The Olympus Release\", came out on 8 Dec 2026. It redesigns the Desktop app and Webapp, starts Hermes at login, connects new chat channels without a restart, lets subagents resume after a crash and cuts setup to one question. The latest patch on 14 Dec 2026 was v1.0.4."
  - q: "Does Hermes Agent support MCP?"
    a: "Yes. Since 1.0 (8 Dec 2026), typing `/mcp` or `hermes mcp` shows every MCP server, and the release notes say you can \"turn individual tools on and off live\". The [MCP docs](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) show `hermes mcp add deepwiki --url https://mcp.deepwiki.com/mcp` to add one."
  - q: "Can I move from OpenClaw to Hermes Agent?"
    a: "Yes. The README, checked 14 Dec 2026, says to run `hermes plugins install agent-importers` once, then `hermes import-agent openclaw`, with `--dry-run` to preview. It brings over your persona file, memories, skills and messaging settings, and API keys only with `--migrate-secrets`. `hermes claw migrate` \"still works as the older spelling\"."
  - q: "Does Hermes Agent run on Windows?"
    a: "Yes. The README says \"Native Windows is fully supported\" through a PowerShell installer, with no WSL needed. The v1.0.4 notes also list Windows installers and a Microsoft Store app."
---

Hermes Agent is a free, MIT licensed AI agent from Nous Research. It runs on your computer or a server, remembers between sessions, writes its own skills and answers in your chat apps. Version 1.0 shipped on 8 Dec 2026 (checked 14 Dec 2026). Pick it for an always on personal agent, not as a coding CLI.

Hermes is one agent you keep running: you sleep, it works. If you want a team of agents instead, that is [Munder Difflin](https://harnessmd.com/download), free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup. Our [open source AI agents](/blog/open-source-ai-agents/) list covers the wider field.

## What is Hermes Agent?

Hermes Agent is a general purpose agent with a learning loop built in. The [README](https://github.com/NousResearch/hermes-agent) says it "creates skills from experience, improves them during use, nudges itself to persist knowledge, searches its own past conversations". In practice that is three pieces: a memory it edits itself, a skills folder it writes to, and a search index over old sessions.

It has two entry points. `hermes` opens a terminal UI. `hermes gateway` starts one background process that connects your chat apps. There is also a desktop app: the [v1.0.4 notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.4) list "macOS .dmg/.zip, Windows installers, Linux AppImages" and a Microsoft Store app.

## What's new in Hermes Agent 1.0?

Hermes Agent 1.0 turns it into an agent you leave running: it starts at login, adds chat channels without a restart and ships a redesigned Desktop app and Webapp. Nous Research published [v1.0.0, "The Olympus Release"](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0) on 8 Dec 2026. The notes say "Hermes takes its seat as an agent you can leave running". Highlights:

* **Always on.** "New installs run Hermes in the background at login". You can opt out in setup.
* **Setup.** `hermes setup` "used to walk you through five screens. Now it asks one".
* **Cloud machines.** Sign in to Nous and "every Hermes Cloud machine on your account appears on the Machines page".
* **Your own computer.** A cloud or remote agent can run commands on the computer where the desktop app is open. It is "Off by default".
* **Subagents.** They "no longer stop at a fixed step count" and can be continued after a crash.
* **Guard rails.** A turn Hermes starts on its own "now refuses merges, releases and pushes to `main`".
* **Plugins.** The catalog "grew from 1,051 to 2,918 entries". Six messaging platforms, Feishu/Lark, Weixin, QQ Bot, DingTalk, WeCom and Yuanbao, moved out of core into plugins.

The newest tag when we checked on 14 Dec 2026 was [v1.0.4](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.4), published that day, a patch that "rolls up the ~146 PRs merged since v1.0.3". Sharbel A. covered the launch in the video [Hermes Agent 1.0 Is Insane (Biggest Update Ever)](https://www.youtube.com/watch?v=7DrNxldUmZc), published on 9 Dec 2026.

## How do I install Hermes Agent?

Run one line, reload your shell, then type `hermes`. The commands did not change in 1.0; these are from the README, checked 14 Dec 2026:

| Platform | Command |
| --- | --- |
| Linux, macOS, WSL2 | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh \| bash` |
| Windows (PowerShell) | `iex (irm https://hermes-agent.nousresearch.com/install.ps1)` |

After that, `hermes setup` asks one question, how you want to power Hermes, and `hermes doctor` diagnoses a broken install. `hermes model` switches provider later. If you installed the command line version and want the app, the [install docs](https://hermes-agent.nousresearch.com/docs/getting-started/installation) say to run `hermes desktop`.

{% img "note-1" %}

## Which models does Hermes Agent support?

Almost any, hosted or local. The [providers page](https://hermes-agent.nousresearch.com/docs/integrations/providers) lists Nous Portal, OpenRouter, Anthropic, OpenAI, Google Gemini, xAI, DeepSeek, LM Studio and a custom endpoint, among many others. Switch with `hermes model` in the shell or `/model` inside a chat.

One trap, from the same page on 14 Dec 2026: signing in with a Claude subscription only works on a Max plan with extra usage credits bought on top, and Hermes spends those credits, not your included allowance. Use an `ANTHROPIC_API_KEY` instead.

## What does Hermes Agent do that a coding CLI does not?

It stays running and it remembers. Going by the docs, Hermes adds:

* **Memory.** Two files in `~/.hermes/memories/`: `MEMORY.md` for the agent's notes (2,200 characters) and `USER.md` for your profile (1,375 characters). Your whole profile gets less room than most conference bios.
* **Skills.** The agent writes new skills to `~/.hermes/skills/` after complex tasks and patches them as it uses them.
* **Channels.** The gateway docs list Telegram, Discord, Slack, WhatsApp, Signal, SMS, email, Matrix, Microsoft Teams and more.
* **Schedules.** A cron scheduler runs jobs unattended. Since 1.0, results of jobs you schedule from the desktop app or Webapp land in a new Inbox.
* **Places to run.** The README lists six terminal backends (local, Docker, SSH, Modal, Daytona and Vercel Sandbox) plus plugin backends such as Singularity/Apptainer.

{% img "note-2" %}

## Is Hermes Agent free?

Yes, the software is free and MIT licensed. What you pay for is the model. Since 1.0, setup offers a free model: the notes say "you are chatting with no account and no API key". Bring your own key and you pay that provider. Or use Nous Portal, which puts 300+ models and hosted tools under one login. On 14 Dec 2026, [Portal](https://portal.nousresearch.com/) listed a Free plan limited to free models, then Plus at $20, Super at $100 and Ultra at $200 per month, with tools charged separately. Each paid plan includes one Cloud agent up to a set size; bigger sizes and extra agents use credits. None of it is required.

## Hermes Agent vs Munder Difflin, OpenClaw, Claude Code and Pi: which should you use?

Hermes for an always on assistant in your chat apps, Munder Difflin for a team of agents, OpenClaw for the bigger chat assistant project, Claude Code or Pi for one coding agent in a terminal. Our [OpenClaw alternatives](/blog/openclaw-alternatives/) and [Hermes Agent alternatives](/blog/hermes-agent-alternatives/) lists have more picks. Head to head: [Hermes Agent vs OpenClaw](/blog/hermes-agent-vs-openclaw/). Releases read from each repo through `gh api` on 14 Dec 2026, dates in UTC:

| | Licence | Where it runs | What it is for | Latest release |
| --- | --- | --- | --- | --- |
| Hermes Agent | MIT | Your computer, a VPS or Hermes Cloud | An always on agent that learns | v1.0.4, 14 Dec 2026 |
| Munder Difflin | MIT, free and open source | Your desktop | A team of AI agents for all knowledge work | Free download |
| OpenClaw | MIT | Your own devices | A personal assistant in your chats | 2026.12.11, 14 Dec 2026 |
| Claude Code | Proprietary | Your terminal | Anthropic's coding agent | 2.1.346, 11 Dec 2026 |
| Pi | MIT | Your terminal | A minimal coding agent you extend | 1.10.0, 11 Dec 2026 |

**Pick Hermes Agent if** you want memory and skills that grow, and a machine to keep it on.

**Pick Munder Difflin if** you want several agents with different roles on one job, for research, writing, ops or code.

**Pick OpenClaw if** you want the larger project. Its README lists native apps for macOS, iOS, Android, Windows and Linux. Switching later is cheap, since `hermes import-agent openclaw` imports an OpenClaw setup.

**Pick Claude Code or Pi if** you want one coding agent in one terminal. Our [what is Pi agent](/blog/what-is-pi-agent/) explainer covers the second.
