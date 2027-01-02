---
title: "Claude Code vs Copilot CLI: How the Two Terminal Agents Compare"
description: "Copilot CLI vs Claude Code, checked 28 Dec 2026: who asks before it acts, hooks, MCP servers, parallel work, spending caps, and how to run both on one repo."
date: 2026-07-03
updated: 2027-01-02
category: comparisons
categoryLabel: Comparisons
type: Technical
primaryKeyword: "copilot cli vs claude code"
secondaryKeywords: ["github copilot cli vs claude code", "claude code vs copilot cli", "copilot harness vs claude code", "is claude code better than copilot"]
tags: ["Comparisons", "Claude Code", "GitHub Copilot", "Engines"]
faq:
  - q: "Is Copilot CLI the same as Copilot in VS Code?"
    a: "No. They are two ways into the same Copilot plan. Copilot CLI is an agent in your terminal that you start with `copilot`. Copilot in VS Code adds completions, chat and agent mode inside the editor. Chat, agent and CLI use all spend the same AI credits. Checked 28 Dec 2026."
  - q: "Is Copilot CLI free?"
    a: "You can start for free. GitHub's docs, read 28 Dec 2026, say all plans include Copilot CLI, Copilot Free included. Free comes with an allowance of AI credits, picks the model for you, and can't buy extra credits. If your company provides Copilot, an administrator can switch the CLI off."
  - q: "Does Copilot CLI read CLAUDE.md?"
    a: "Yes. GitHub's docs, read 28 Dec 2026, list `CLAUDE.md`, `.claude/CLAUDE.md`, `AGENTS.md` and `GEMINI.md` next to Copilot's own instruction files. It combines the files it finds and sets no general order between them, so avoid rules that contradict each other."
  - q: "What is the Copilot harness in VS Code?"
    a: "It is the program that runs a Copilot agent session in the editor. VS Code's docs, read 28 Dec 2026, say it shares its core with Copilot CLI and the Copilot app. VS Code offers a Claude harness and a Codex harness too. Choosing a Claude model in Copilot doesn't switch you to the Claude harness."
  - q: "Does Copilot CLI still use premium requests?"
    a: "For most people, no. GitHub moved all Copilot plans to AI credits on 1 June 2026. Its docs, read 28 Dec 2026, keep premium requests only for Copilot Pro and Pro+ subscribers on an existing annual plan who stayed on the old billing."
---

Copilot CLI vs Claude Code: pick Copilot CLI if your work lives in GitHub issues and pull requests, or if you want models from several labs. Pick Claude Code if you hand over whole tasks, want local sessions that outlive the terminal, or need more hooks for scripts. For developers who work in the terminal. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=github-copilot-cli-vs-claude-code-for-hive-work&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Copilot CLI vs Claude Code: how do the terminal agents compare?

Closely: both have a plan mode, run from a script with `-p`, pick up old sessions with `--resume`, and take MCP servers, skills, custom agents and hooks. Each is a harness, the program around the model that gives it tools, permissions and memory. Copilot CLI runs Claude models too, so what you choose here is the harness.

The differences, from both makers' docs, read 28 Dec 2026:

* **GitHub is built in on the Copilot side.** [Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) sets up GitHub's MCP server by itself when you are signed in. `--disable-builtin-mcps` turns it off. In Claude Code you [add a GitHub server](https://code.claude.com/docs/en/mcp) yourself.
* **One asks, the other mostly doesn't.** In [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/allowing-tools) the default is manual: you say yes to what isn't approved yet, such as a file edit. You can let a model judge instead. Claude Code has started in [auto mode](https://code.claude.com/docs/en/permission-modes) since version 2.1.283, in the terminal and in VS Code, unless a setting says otherwise. A model then checks the actions instead of you. Anthropic says this doesn't guarantee safety. From a script it starts in manual mode, and what you haven't allowed is denied.
* **Shift+Tab does different things.** In Claude Code it changes the permission mode, so you can go back to being asked. In Copilot CLI it moves between standard, plan and autopilot mode. Autopilot keeps working without a new prompt from you. What it may do is a separate setting.
* **Parallel work is built differently.** Copilot CLI runs several sessions side by side, with a [sidebar](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/work-with-multiple-sessions) to switch, until you quit it. `/fleet` splits one prompt among subagents, which Claude Code has too. `claude --bg` starts sessions that keep running after you close the terminal, and [`claude agents`](https://code.claude.com/docs/en/agent-view) shows them on one screen (a research preview).

## The two command line tools at a glance

| | Copilot CLI | Claude Code |
| --- | --- | --- |
| Install | [npm, WinGet, Homebrew or a script](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) | [A script, Homebrew, WinGet, npm, apt, dnf or apk](https://code.claude.com/docs/en/setup) |
| Instruction files | `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md` | `CLAUDE.md`, or `AGENTS.md` if there is no `CLAUDE.md` |
| By default | Asks you | Auto mode, a model checks |
| From a script | `copilot -p` | `claude -p` |
| Parallel work | Sessions sidebar, `/fleet`, `--worktree` | `--bg`, `claude agents`, `--worktree` |
| Hook events | [14](https://docs.github.com/en/copilot/reference/hooks-reference) | [35](https://code.claude.com/docs/en/hooks) |
| MCP servers | GitHub's is built in, more with `/mcp` | You add them with `claude mcp add` |
| Models | OpenAI, Anthropic, Google, Microsoft, Moonshot AI, xAI | Claude. Opus 5.6 is the default on Pro, Max, Ultra and Team |
| Your own spending cap | `/limits set max-ai-credits`, or `--max-ai-credits` with `-p` | `--max-budget-usd`, only with `-p` |
| At the plan's limit | Wait for the 1st of the month, upgrade, or set a budget (paid plans) | Wait for the five hour or weekly reset, upgrade, or turn on usage credits |

Copilot's own cap is soft: the answer that is running gets finished first. It is in public preview, and 30 credits is the minimum. GitHub's pages disagree on how far it reaches. The [guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit) says it counts for the whole session, the command reference says for each response. So look at your usage after the first day. For Claude's two clocks, see our [Claude Code limits page](/blog/codex-vs-claude-code-usage-limits/).

## Is Claude Code better than Copilot?

For tasks you hand over, we think so. For help while you type, get Copilot: in the editor it **completes as you type**. Claude Code **takes the whole task**, and **you review** the result. Copilot CLI is closer to Claude Code here: it is an agent for tasks, not for completions.

<figure class="mg" data-scene="piano"><img src="/blog/assets/media/github-copilot-cli-vs-claude-code-for-hive-work/piano.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two pianos in a bright room. At the left one a person plays and a small agent presses the next key just before the finger lands, labelled completes as you type. At the right one an agent plays the whole piece with four arms while the person sits in an armchair, labelled takes the whole task. Then the person points at one bar, labelled you review, and the agent plays it again. Tapping the scene plays it again."><figcaption>Copilot completes as you type. Claude Code takes the whole task, and you review.</figcaption></figure>

**Pick Copilot CLI if:**

* issues and pull requests on GitHub are where your work starts;
* you want GPT, Gemini and Claude in one tool;
* you already pay for Copilot, or want to start for $0.

**Pick Claude Code if:**

* you describe a task, let it work across many files and review the result;
* you want sessions on your machine that keep running after you close the terminal;
* your own scripts should step in at many points: it has 35 hook events, Copilot CLI 14.

## What do Copilot CLI and Claude Code cost?

Copilot CLI is in every Copilot plan, Copilot Free included, while Claude Code needs a paid Claude plan or pay as you go. **Copilot Pro, $10** a month, has **Sonnet 5.6**. On personal plans, **Opus 5.6** starts at **Pro+, $39**. **Claude Pro, $20**, has Opus 5.6 **up to your limit**. US prices before tax, from [GitHub's plans docs](https://docs.github.com/en/copilot/get-started/plans) and [claude.com/pricing](https://claude.com/pricing), read 28 Dec 2026.

<figure class="mg" data-scene="lift"><img src="/blog/assets/media/github-copilot-cli-vs-claude-code-for-hive-work/lift.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two lifts side by side. In the left one a person with a ticket reading Copilot Pro, $10 rides up to a floor labelled Sonnet 5.6. The top button only blinks, and a sign folds out: Opus 5.6: Pro+, $39. In the right lift a ticket reading Claude Pro, $20 goes straight to the top, where an egg timer ticks, labelled up to your limit. Tapping the scene plays it again."><figcaption>Copilot Pro, $10: Sonnet 5.6. Opus 5.6: Pro+, $39. Claude Pro, $20: Opus, up to your limit. Read 28 Dec 2026.</figcaption></figure>

For work in the EEA, Switzerland or the UK, take Claude Team or Enterprise. Anthropic's consumer terms ([EEA, Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf), [UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf)) rule out business use of the personal plans.

## Can Copilot use Claude models?

Yes, but that isn't Claude Code. In Copilot CLI you choose one with `/model`, and it spends your Copilot credits. If you choose Opus 5.6 inside Copilot, [GitHub's docs](https://docs.github.com/en/copilot/reference/ai-models/supported-models) say, Anthropic keeps your prompts and outputs by default for its safety checks. The same goes for Fable.

GitHub also has a [Claude agent](https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents), in public preview, that takes an issue and can open a pull request. Its model list, read 28 Dec 2026, has Opus 4.8 and Fable 5.2, not Opus 5.6.

## Can you use Claude Code and Copilot CLI together?

Yes. Start each one in its own git worktree, so they don't edit the same files. If Claude Code is new to the repo, run `claude` once first and accept the trust prompt:

```bash
claude -w auth
copilot --worktree=docs
```

[Copilot CLI reads](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions) `CLAUDE.md`, so one file is enough: **same rules, two agents**.

<figure class="mg" data-scene="doormat"><img src="/blog/assets/media/github-copilot-cli-vs-claude-code-for-hive-work/doormat.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A hallway with two front doors and one notice on the wall, labelled with the name of Claude's rules file. A small agent with muddy boots comes in through each door. Both read the notice, look at their boots, wipe their feet in step and walk to two desks, labelled same rules, two agents. Tapping the scene plays it again."><figcaption>One rules file: same rules, two agents.</figcaption></figure>

[Munder Difflin](https://harnessmd.com/download?src=github-copilot-cli-vs-claude-code-for-hive-work&cta=end) can run both in one office, on subscriptions you already pay for. Two limits: Copilot doesn't start on our Free plan (Pro, Max or a Teams seat has it), and it reports no live status to the app, so give it tasks that stand alone. Here is [how to add a Copilot agent](/blog/how-to-add-a-github-copilot-cli-agent/).

Other terminal agents are in our [Copilot CLI alternatives](/blog/github-copilot-cli-alternatives/) and the [Comparisons hub](/blog/topics/comparisons/).

## Sources

The pages of GitHub and Anthropic linked above, and VS Code's page on [agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses), all read 28 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/github-copilot-cli-vs-claude-code-for-hive-work/motion.css"><script defer src="/blog/assets/media/github-copilot-cli-vs-claude-code-for-hive-work/motion.js"></script>
