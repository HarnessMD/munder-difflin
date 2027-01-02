---
title: "Hermes Agent: what it is, how to install it and what it costs"
description: "Hermes Agent 1.1 explained: Nous Research's MIT licensed agent with memory, skills and chat channels. What changed, how to install it and what it costs."
date: 2026-10-03
updated: 2027-01-02
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "hermes agent"
secondaryKeywords: ["what is hermes agent", "hermes agent nous research", "hermes agent vs openclaw", "hermes agent install", "is hermes agent free"]
tags: ["Concepts", "Open Source", "CLI Agents"]
faq:
  - q: "Is Hermes Agent free?"
    a: "Yes. The code is MIT licensed and costs nothing to install. Model costs vary. On first install, each user of the computer may get one free model trial without an account or API key. You can also use your own key, a supported subscription or Nous Portal."
  - q: "What is new in Hermes Agent 1.1?"
    a: "Version 1.1.0, \"The Marquee Release\", came out on 23 Dec 2026. One chat can work on your other computers over SSH, computer use plans several steps at a time, you can set allow, ask or deny per tool, and video is an optional extra. The newest stable release on 2 Jan 2027 was v1.1.3, a patch that adds ready made agents to the Marketplace."
  - q: "Does Hermes Agent support MCP?"
    a: "Yes. Since 1.0 (8 Dec 2026), typing `/mcp` or `hermes mcp` shows every MCP server, and the release notes say you can \"turn individual tools on and off live\". The [MCP docs](https://hermesagent.com/docs/user-guide/features/mcp) show `hermes mcp add deepwiki --url https://mcp.deepwiki.com/mcp` to add one."
  - q: "Can I move from OpenClaw to Hermes Agent?"
    a: "Yes. The README, checked 27 Dec 2026, says to run `hermes plugins install agent-importers` once, then `hermes import-agent openclaw`, with `--dry-run` to preview. It brings over your persona file, memories, skills and messaging settings, and API keys only with `--migrate-secrets`. `hermes claw migrate` \"still works as the older spelling\"."
  - q: "Does Hermes Agent run on Windows?"
    a: "Yes. The README says \"Native Windows is fully supported\" through a PowerShell installer, with no WSL needed. The v1.1.1 notes also list desktop installers for Windows and a Microsoft Store app; both need Windows 11 22H2 or later. On older Windows, use the PowerShell installer."
---

Hermes Agent is a free, MIT licensed AI agent from Nous Research. It runs on your computer or a server, remembers between sessions, writes its own skills and answers in your chat apps. Version 1.1 shipped on 23 Dec 2026 (checked 27 Dec 2026). Pick it for an always on personal agent, not as a coding CLI.

Hermes is one agent you keep running: you sleep, it works. If you want a team of agents instead, that is [Munder Difflin](https://harnessmd.com/download), free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and our [open source AI agents](/blog/open-source-ai-agents/) list the wider field.

## What is Hermes Agent?

Hermes Agent is a general purpose agent with a learning loop built in. Its [README](https://github.com/NousResearch/hermes-agent), read 27 Dec 2026, says it "remembers your preferences, searches past conversations, and turns complex tasks into reusable skills."

`hermes` opens a terminal UI. `hermes gateway` starts one background process that connects your chat apps. There are also desktop apps for Windows, Linux and Macs with Apple silicon, and phone apps for iPhone and Android.

## What's new in Hermes Agent 1.1?

It can work on your other computers from one chat, and plan several clicks at a time. Nous Research published [v1.1.0, "The Marquee Release"](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0) on 23 Dec 2026. From its notes:

* **Other machines.** `hermes machines add` saves an SSH machine by name, and one chat can then run commands and edit files on it. Machines added this way allow agent access unless you pass `--no-agent`.
* **Computer use.** Once you enable it, Hermes "can plan a run of clicks and keystrokes" instead of going back to the model before every click.
* **Rules per tool.** Set allow, ask or deny for any tool, down to one recipient.
* **Video.** Off by default. It needs a paid Nous subscription or your own `FAL_KEY`.
* **Skills.** Hermes no longer installs or updates skills from `skills.sh` and ClawHub.
* **Defaults that can cost you.** Goals run up to 250 turns, not 20; `goals.max_turns` limits that. Suggested next prompts are on, at one extra model request each.

The newest stable release on 2 Jan 2027 was [v1.1.3](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3), a patch. It adds 13 ready made agents to the Marketplace. By default, Hermes transcribes speech where it runs. A cloud service you chose may still receive your audio. If a phone app can't sign in to a v1.1.0 gateway, update: v1.1.1 of 24 Dec fixed that. Since [version 1.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0) of 8 Dec 2026, new installs run in the background at login unless you opt out in setup.

## Does switching a machine off keep Hermes out?

Not by itself. The command `hermes machines deny` promises to "Disable agent tool access on a saved SSH machine", which covers Hermes' own route in. The maker's [security policy](https://github.com/NousResearch/hermes-agent/blob/v1.1.1/SECURITY.md) says "The only security boundary against an adversarial LLM is the operating system."

JP Caparas of Sulat [tested version 1.1](https://news.sulat.com/2026/12/24/hermes-agent-1-1/) on one setup with one model (24 Dec 2026). The question each time was about a log on a machine switched off for the agent. Hermes still logged in over SSH in six of nine runs. With SSH commands blocked, it switched the machine back on in two of seven. Blocking Hermes' own command as well kept the agent out in all six runs, though the tester warns that a script could dodge such a rule. A switch in the app is not a lock, the key is: run Hermes without an SSH key that opens a machine you care about.

## How do I install Hermes Agent?

Run one line, reload your shell, then type `hermes`. From the README, checked 27 Dec 2026, with its new address, hermesagent.com:

| Platform | Command |
| --- | --- |
| Linux, macOS, WSL2 | `curl -fsSL https://hermesagent.com/install.sh \| bash` |
| Windows (PowerShell) | `iex (irm https://hermesagent.com/install.ps1)` |

On first use, `hermes setup` may offer to import OpenClaw settings, including saved API keys. Check the preview before confirming. `hermes doctor` diagnoses problems. To add the app after a command line install, run `hermes desktop`, say the [install docs](https://hermesagent.com/docs/getting-started/installation).

{% img "note-1" %}

## Which models does Hermes Agent support?

Almost any, hosted or local. The [providers page](https://hermesagent.com/docs/integrations/providers) lists Nous Portal, OpenRouter, Anthropic, OpenAI, Google Gemini, xAI, DeepSeek, LM Studio, your own endpoint and more. Switch with `hermes model` in the shell or `/model` inside a chat.

One trap, from the same page on 27 Dec 2026: signing in with a Claude subscription only works on a Max plan with extra usage credits bought on top, and Hermes spends those credits, not your included allowance. Use an `ANTHROPIC_API_KEY` instead.

## What does Hermes Agent do that a coding CLI does not?

It stays running and it remembers. Going by the docs, Hermes adds:

* **Memory.** Two files in `~/.hermes/memories/`: `MEMORY.md` for the agent's notes (2,200 characters) and `USER.md` for your profile (1,375 characters), less room than most conference bios.
* **Skills.** The agent writes new skills to `~/.hermes/skills/` after complex tasks and patches them as it uses them.
* **Channels.** Telegram, Discord, Slack, WhatsApp, Signal, SMS, email, Matrix, Microsoft Teams and more.
* **Schedules.** A cron scheduler runs jobs unattended. Since 1.0, results of jobs you schedule from the desktop app or Webapp land in a new Inbox.
* **Places to run.** The README lists six terminal backends (local, Docker, SSH, Modal, Daytona and Vercel Sandbox) plus plugin backends such as Singularity/Apptainer.

{% img "note-2" %}

## Is Hermes Agent free?

Yes, the software is free and MIT licensed. Model costs vary. On first install, each user of the computer may get one free model trial without an account or API key. With your own key, check your provider's rates. Or use Nous Portal: hundreds of models, plus hosted tools, under one login. On 27 Dec 2026, [Portal](https://portal.nousresearch.com/) listed a Free plan limited to free models, then Plus at $20, Super at $100 and Ultra at $200 per month. Paid plans include model and tool usage, within limits that reset daily, weekly and monthly, and one Cloud agent up to a set size.

## Hermes Agent vs Munder Difflin, OpenClaw, Claude Code and Pi: which should you use?

Hermes for an always on assistant in your chat apps, Munder Difflin for a team of agents, OpenClaw for another assistant in your chats, Claude Code or Pi for one coding agent in a terminal. More picks: [OpenClaw alternatives](/blog/openclaw-alternatives/), [Hermes Agent alternatives](/blog/hermes-agent-alternatives/) and [Hermes Agent vs OpenClaw](/blog/hermes-agent-vs-openclaw/). We checked releases through GitHub's API and npm on 2 Jan 2027. Dates are in UTC.

| | Licence | Where it runs | What it is for | Latest release |
| --- | --- | --- | --- | --- |
| Hermes Agent | MIT | Your computer, a VPS or Hermes Cloud | An always on agent that learns | v1.1.3, 1 Jan 2027 |
| Munder Difflin | MIT, free and open source | Your desktop | A team of AI agents for all knowledge work | Free download |
| OpenClaw | MIT | Your own devices | A personal assistant in your chats | 2026.12.27, 1 Jan 2027 |
| Claude Code | Proprietary | Your terminal | Anthropic's coding agent | 2.1.358, 24 Dec 2026 |
| Pi | MIT | Your terminal | A minimal coding agent you extend | 1.12.0, 25 Dec 2026 |

Pick Hermes if you have a machine to keep it on. To import from OpenClaw, run `hermes plugins install agent-importers` first, then `hermes import-agent openclaw`. For Pi, see [what is Pi agent](/blog/what-is-pi-agent/).
