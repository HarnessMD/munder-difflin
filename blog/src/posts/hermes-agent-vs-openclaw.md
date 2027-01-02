---
title: "Hermes Agent vs OpenClaw: which self-hosted AI assistant to pick"
seoTitle: "Hermes Agent vs OpenClaw: Memory, Channels, Install"
description: "Hermes Agent vs OpenClaw, including the latest releases, license, install, channels, models, memory, skills, security notes and who should pick which."
date: 2026-10-07
updated: 2027-01-02
category: comparisons
categoryLabel: Comparisons
type: Non-technical
primaryKeyword: "hermes agent vs openclaw"
secondaryKeywords: ["openclaw vs hermes", "hermes vs openclaw", "is hermes agent better than openclaw", "hermes agent or openclaw", "openclaw vs hermes agent memory"]
tags: ["Comparisons", "Open Source", "CLI Agents"]
faq:
  - q: "Is Hermes Agent better than OpenClaw?"
    a: "Not across the board. We think Hermes Agent is the better pick if you want a small, capped memory or serverless backends. OpenClaw is the larger project: the GitHub API showed 396,911 stars against 276,567 on 27 Dec 2026, and it has ClawHub, a public skills registry. Both have desktop and phone apps."
  - q: "What is the difference between Hermes Agent and OpenClaw memory?"
    a: "Hermes Agent keeps two small files, `MEMORY.md` (2,200 characters) and `USER.md` (1,375 characters), and searches past sessions in a SQLite database. OpenClaw writes Markdown files in its workspace, including `MEMORY.md` and dated daily notes. Its release 2026.12.21 retired dreaming, the background process that promoted items into long-term memory. Read in each project's docs and release notes on 27 Dec 2026."
  - q: "Are Hermes Agent and OpenClaw free?"
    a: "Yes. Both READMEs link an MIT licence, read 27 Dec 2026, and OpenClaw's says it has no paid tier, hosted service, or token. Both offer free models. Hermes added a free option in 1.0 (8 Dec 2026). On first install, each user of the computer may get one trial without an account or API key. In OpenClaw setup, choose `No, start free` and sign in with OpenRouter. Daily limits apply. Some free models can train on your messages, so send nothing private. Fallback models you already set up can still cost money."
  - q: "Can I move from OpenClaw to Hermes Agent?"
    a: "Yes. The Hermes docs, read 27 Dec 2026, say to run `hermes plugins install agent-importers` once, then `hermes import-agent openclaw`. It imports your persona file, memory files, skills and messaging settings. Add `--dry-run` to preview. API keys need `--migrate-secrets`. The older `hermes claw migrate` still works once the plugin is installed."
  - q: "Who makes Hermes Agent and OpenClaw?"
    a: "Hermes Agent is built by Nous Research. OpenClaw's README says it is stewarded by the OpenClaw Foundation, an independent 501(c)(3)."
---

Our view: pick OpenClaw if you want the larger project and ClawHub, its public skills registry, and Hermes Agent if you want a small, capped memory or serverless backends. Both are free, MIT licensed AI assistants you host yourself. Checked 27 Dec 2026.

This sits in our [Comparisons hub](/blog/topics/comparisons/). For each tool alone, read [what is Hermes Agent](/blog/what-is-hermes-agent/) and [OpenClaw alternatives](/blog/openclaw-alternatives/).

## What are Hermes Agent and OpenClaw?

Both are open source AI assistants that you run yourself and message from your chat apps. The [Hermes Agent README](https://github.com/NousResearch/hermes-agent) calls it "The self-improving AI agent from Nous Research". The [OpenClaw README](https://github.com/openclaw/openclaw) says OpenClaw is "stewarded by the OpenClaw Foundation, an independent 501(c)(3), and has no paid tier, hosted service, or token".

Both READMEs link an MIT licence. On 7 Oct 2026 the GitHub API showed 391,524 stars for OpenClaw and 251,736 for Hermes Agent. On 27 Dec 2026 it was 396,911 and 276,567, so the gap has narrowed.

<figure class="mg" data-scene="jugs"><img src="/blog/assets/media/hermes-agent-vs-openclaw/jugs.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two measuring jugs fill at the same speed. The Hermes Agent jug stops at 251,736 stars and the OpenClaw jug keeps filling to 391,524 stars. A dotted line marks the gap between the two levels, and each jug carries an MIT label."><figcaption>OpenClaw is the larger project by stars. Both are MIT. GitHub API, 7 Oct 2026.</figcaption></figure>

## What is the latest release of each?

Hermes Agent's latest release is v1.1.3 and OpenClaw's is 2026.12.27, both published on 1 Jan 2027. We read both on 2 Jan 2027, dates in UTC: Hermes Agent from the GitHub API (`gh api repos/NousResearch/hermes-agent/releases/latest`), OpenClaw from npm (`npm view openclaw dist-tags time`). Hermes reached 1.0 on 8 Dec 2026.

Both projects also publish prereleases: OpenClaw calls them betas, Hermes Agent canary builds.

## Hermes Agent vs OpenClaw at a glance, checked 27 Dec 2026 with releases and prices updated 2 Jan 2027

Sources include both projects' READMEs and docs, the GitHub API and npm.

| | Hermes Agent | OpenClaw |
| --- | --- | --- |
| Maker | Nous Research | OpenClaw Foundation |
| Licence | MIT | MIT |
| Latest release | v1.1.3, 1 Jan 2027 (read 2 Jan) | 2026.12.27, 1 Jan 2027 (read 2 Jan) |
| Prereleases | Canary builds | Betas |
| GitHub stars | 276,567 | 396,911 |
| Needs | Git, curl, tar and a SHA256 utility (Linux, macOS) | Node 24.16+ or 26.1+ |
| Native apps | Desktop and phone | Desktop and phone |
| Memory | Two capped files, plus session search | Markdown files in the workspace |
| Skills | Written by the agent, or from a hub | Self-learning, or ClawHub |
| Price | Free software. Trial without an account on eligible first installs. | Free software. Sign in to OpenRouter for free models with daily limits. |

## How do you install each, and where does it run?

Each installs with one script. These come from the two READMEs:

```
curl -fsSL https://hermesagent.com/install.sh | bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

Both also publish a PowerShell installer for Windows. The Hermes README lists Linux, macOS, WSL2, native Windows and Android through Termux. Its terminal backends are local, Docker, SSH, Modal, Daytona and Vercel Sandbox, plus plugins such as Singularity.

[OpenClaw's install page](https://docs.openclaw.ai/install) asks for Node 24.16+ or 26.1+, and strongly recommends 24.24+ or 26.15.1+ for security. The script adds Node if it is missing, then starts onboarding. For cloud machines, OpenClaw has a [Crabbox plugin](https://docs.openclaw.ai/gateway/sandboxing/crabbox-backend).

Both have native apps for macOS, Windows, Linux, iPhone and Android, going by the READMEs. On a Mac, the Hermes app needs Apple silicon and macOS 13 or later.

## Which chat apps does each connect to?

Both connect to Telegram, Discord, Slack, WhatsApp, Signal and Microsoft Teams, going by their docs. OpenClaw's README names "Discord, iMessage, Slack, Teams, Telegram, WhatsApp, and 20+ more". Its [channels page](https://docs.openclaw.ai/channels) says to start with Telegram, because it "needs a bot token and no plugin install".

The Hermes [messaging page](https://hermesagent.com/docs/user-guide/messaging) also covers SMS, email, Matrix, Mattermost, LINE and iMessage through BlueBubbles, among others. One command, `hermes gateway`, runs them.

<figure class="mg" data-scene="cubbies"><img src="/blog/assets/media/hermes-agent-vs-openclaw/cubbies.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two racks of pigeonholes stand side by side, one headed Hermes Agent and one headed OpenClaw. Letters drop into matching cubbies in both racks one at a time, labelled Telegram, Discord, Slack, WhatsApp, Signal and Teams, and each cubby gets a tick. Tapping a cubby highlights that app in both racks."><figcaption>Six chat apps both projects' docs name. Checked 27 Dec 2026.</figcaption></figure>

## Which models does each support?

Both take hosted and local models. The Hermes README lists "Nous Portal, OpenRouter, OpenAI, your own endpoint, and many others", switched with `hermes model`.

[OpenClaw's models page](https://docs.openclaw.ai/concepts/models) mentions OpenAI, Anthropic, OpenRouter, Ollama and LM Studio, among others, set with `openclaw models set <provider/model>`. Its advice: "Set your primary to the strongest latest-generation model available to you."

## How do memory and skills differ?

Both can write their own skills, going by their docs. The memory differs: Hermes Agent caps its memory files, while OpenClaw keeps a growing set of Markdown files.

The [Hermes memory docs](https://hermesagent.com/docs/user-guide/features/memory) describe two files in `~/.hermes/memories/`: `MEMORY.md` at 2,200 characters and `USER.md` at 1,375. Past sessions sit in SQLite with full-text search. The [skills docs](https://hermesagent.com/docs/user-guide/features/skills) say the agent creates, patches and deletes skills in `~/.hermes/skills/` itself.

[OpenClaw's memory docs](https://docs.openclaw.ai/concepts/memory) describe plain Markdown in `~/.openclaw/workspace`: `MEMORY.md` for long-term facts and `memory/YYYY-MM-DD.md` for daily notes. Yes, your assistant kept a dream diary, but [release 2026.12.21](https://docs.openclaw.ai/releases/2026.12.21) retired dreaming, the process that promoted notes into `MEMORY.md`. Now you ask the agent to move what should last. With an embedding provider configured, search mixes vector and keyword matching.

<figure class="mg" data-scene="drawers"><img src="/blog/assets/media/hermes-agent-vs-openclaw/drawers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On the left, under Hermes Agent, two short drawers slide out of a chest, one for the memory file, 2,200 characters, and one for the user file, 1,375 characters. Each fills with cards and is marked full, and one extra card bounces off. On the right, under OpenClaw, a shelf marked daily notes gains one dated folder after another, and, on a path marked you ask, a card floats up into a binder marked long-term memory. An add a day button puts one more folder on the shelf."><figcaption>Hermes Agent caps two files. OpenClaw adds dated notes. Each project's memory docs, 27 Dec 2026.</figcaption></figure>

[OpenClaw skills](https://docs.openclaw.ai/tools/skills) are folders with a `SKILL.md` file. `openclaw skills install @owner/<slug>` pulls one from ClawHub, its public registry. Hermes stopped installing from ClawHub in 1.1. OpenClaw's [self-learning docs](https://docs.openclaw.ai/tools/self-learning) say it can turn "corrections and hard-won insights" into learned skills, on by default.

## What do their docs say about security?

Both docs describe a pairing code for unknown senders, and each lists its own controls.

The [Hermes security page](https://hermesagent.com/docs/user-guide/security) lists eight layers, including dangerous command approval and container isolation. The default approval mode is `smart`, which uses a second model to judge risk. Hub skills go through a security scanner.

OpenClaw's README says "Tools run on the host for the main session unless you configure sandboxing" and "Treat inbound messages as untrusted input". Its [security page](https://docs.openclaw.ai/gateway/security) offers `openclaw security audit`. The skills docs say to treat third-party skills as "untrusted code".

Both can now run commands on your other computers over SSH. By default, a machine you add is open to agents (in OpenClaw, to those with SSH command access), so check first.

## What do they cost?

Both offer free and paid model options. Keep private information out of free OpenRouter chats. The Hermes README offers Nous Portal as an optional subscription that covers the model and hosted tools.

Our view: both are personal assistants. If you want a team instead, there is [Munder Difflin](https://harnessmd.com/download), free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. It has no WhatsApp channel. See [how to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## Who should pick which?

Pick by what you want the assistant to become over time.

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/hermes-agent-vs-openclaw/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two doors stand side by side. The Hermes Agent door swings open on capped memory and serverless backends. The OpenClaw door swings open on the larger project and ClawHub. A paper plane marked hermes import-agent openclaw flies from the OpenClaw door to the Hermes Agent door."><figcaption>Two doors, one hallway. The Hermes docs describe an import from OpenClaw, 27 Dec 2026.</figcaption></figure>

- **Hermes Agent** if you want a tight, capped memory, or serverless backends (Modal, Daytona) that sleep when idle.
- **OpenClaw** if you want the larger project, or skills from ClawHub.
- **Undecided:** we think either is a low risk start, because each can import from the other. OpenClaw's command is [`openclaw migrate hermes`](https://docs.openclaw.ai/install/migrating-hermes). The [Hermes migration guide](https://hermesagent.com/docs/guides/migrate-from-openclaw) says `hermes import-agent openclaw` (or the older `hermes claw migrate`) imports your persona, memory, skills and messaging settings, and `--dry-run` previews it. Run `hermes plugins install agent-importers` first. API keys need `--migrate-secrets`.

The wider field is in [open source AI agents](/blog/open-source-ai-agents/), and hosted options are in [ChatGPT dots alternatives](/blog/chatgpt-dots-alternatives/).

<link rel="stylesheet" href="/blog/assets/media/hermes-agent-vs-openclaw/motion.css"><script defer src="/blog/assets/media/hermes-agent-vs-openclaw/motion.js"></script>
