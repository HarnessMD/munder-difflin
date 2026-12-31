---
title: "Codex vs Claude Code: Plans, Limits and Computer Use (Dec 2026)"
description: "Codex vs Claude Code, checked 27 Dec 2026: $20 a month plans (billed monthly) or an API key, usage limits, computer use and AGENTS.md compared."
date: 2026-09-10
updated: 2026-12-27
category: comparisons
categoryLabel: Comparisons
type: Technical
primaryKeyword: "codex vs claude code"
secondaryKeywords: ["claude code vs codex", "codex cli vs claude code", "codex vs claude code usage limits", "codex vs claude code computer use", "is codex cli free", "does claude code read agents md"]
tags: ["Comparisons", "Claude Code", "Codex", "Multi-Agent", "Engines"]
faq:
  - q: "Is Codex better than Claude Code?"
    a: "Neither wins outright as of 27 Dec 2026. Codex is the better fit if you want to try it free in the desktop app, limits published per model, and a CLI with open source code. Claude Code is the better fit if you want Opus 5.6 by default (5.5 on Enterprise) and computer use from inside the CLI on a Mac."
  - q: "Is Codex CLI free?"
    a: "Not by OpenAI's pricing cards. The Free ($0) and Go ($8 a month) cards list GPT-6 Luna in the desktop app, subject to rollout. Plus ($20 a month) is the first card that lists the CLI, or you can use an API key billed at API rates. Checked 27 Dec 2026. Claude Code is not on Claude's Free plan either; it starts at Pro."
  - q: "Which has higher usage limits, Codex or Claude Code?"
    a: "Only Codex can be compared on paper, because OpenAI publishes estimated messages per five hours for each model on Plus, while Anthropic's pricing page says there is no fixed message count. The heavy plans are built differently: OpenAI sells Pro at $100, $200 or $500 a month with no five hour limit for now, and Anthropic sells Max at $100, with five times Pro's usage, and Ultra at $200, with 10 times Pro's weekly usage (checked 27 Dec 2026)."
  - q: "Does Claude Code read AGENTS.md?"
    a: "Yes, with a catch. Claude Code's memory docs, checked 30 Dec 2026, say it reads AGENTS.md by default only when there is no CLAUDE.md, .claude/CLAUDE.md or CLAUDE.local.md in the working directory or above it. Your personal ~/.claude/CLAUDE.md does not count. If one of the three exists, it reads the CLAUDE.md files only, unless that file imports AGENTS.md or you change the Project instructions setting. Direct reading requires v2.1.277 or later. Some sessions need v2.1.281."
  - q: "Does Codex CLI have computer use?"
    a: "OpenAI documents it in the ChatGPT desktop app, on macOS and Windows in supported regions. Claude Code has it inside the CLI, but only on macOS, on Pro, Max and Ultra, and in public beta on Team and Enterprise (checked 27 Dec 2026)."
  - q: "Can I run Codex and Claude Code together?"
    a: "Yes. Munder Difflin is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You choose the engine per agent, so Codex and Claude Code agents can work side by side."
---

In December 2026, plans that list the Codex CLI or Claude Code start at $20 a month, billed monthly, and both take an API key. Pick Codex for a free desktop tier, limits published per model and an open source CLI; pick Claude Code for Opus 5.6 by default (5.5 on Enterprise) and Mac computer use in the terminal.

You can also skip the choice. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer, with Codex and Claude Code among its engines. For business in the EEA, Switzerland or the UK, choose Claude Team or Enterprise.

## Codex vs Claude Code at a glance (checked 27 Dec 2026)

| | Codex (OpenAI) | Claude Code (Anthropic) |
|:--|:--|:--|
| Source | CLI is Apache 2.0 on GitHub | Closed; the repo says use is subject to Anthropic's Commercial Terms |
| Models | GPT-6.3 Astra, GPT-6.2 Sol, GPT-6 Luna and others | Opus 5.6 by default (Opus 5.5 on Enterprise), plus Sonnet 5.6, Haiku 5.5 and Fable 5.2 (usage credits on Pro) |
| First plan that lists the CLI | Plus, $20 a month (the Free and Go cards list the desktop app only) | Pro, $20 a month |
| Heavy plans | Pro at $100, $200 or $500 a month; Ultrafast mode on Pro $200 (GPT-6.2 Sol only) and Pro $500 (more models) | Max at $100, Ultra at $200 |
| Limits | Published ranges per model per five hours on Plus, weekly limits may apply, credits after | Five hour limit (not on verified Ultra accounts) plus a weekly limit; no fixed message count |
| Computer use | ChatGPT desktop app on macOS and Windows, in supported regions; background on macOS | CLI on macOS, Claude Desktop on macOS and Windows: Pro, Max and Ultra; public beta on Team and Enterprise |
| Project instructions | `AGENTS.md` | By default, `AGENTS.md` only if no project `CLAUDE.md` variant is in the working directory or above (see below) |

Sources: OpenAI's [Codex pricing page](https://learn.chatgpt.com/docs/pricing), Anthropic's [Max plan article](https://support.claude.com/en/articles/11049741-what-is-the-max-plan) and Claude Code's [model configuration docs](https://code.claude.com/docs/en/model-config), all read 27 Dec 2026.

## Which one has higher usage limits, Codex or Claude Code?

Only Codex lets you compare on paper, because OpenAI publishes estimated local messages per five hours for each model, while Anthropic's [pricing page](https://claude.com/pricing) says there is no fixed message count. OpenAI's pricing page, read 27 Dec 2026, lists these ranges, among others, for Plus and says Pro plans currently have no five hour limit:

| Model | Plus, local messages per five hours |
|:--|:--|
| GPT-6.3 Astra | 18 to 150 |
| GPT-6.2 Astra | 6 to 50 |
| GPT-6.2 Sol | 17 to 180 |
| GPT-6.1 Terra | 35 to 285 |
| GPT-6 Luna | 350 to 3,000 |

The same page says these are estimates, not fixed limits, that weekly limits may also apply, and that Plus and Pro users who reach their limit can buy credits.

Anthropic describes its limits as multipliers instead. Its plan articles, read 27 Dec 2026, give Max five times Pro's usage every five hours and every week, and [Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan) 10 times each week. Claude Code and the Claude apps share one pool, so a long chat eats into your coding time. Our [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/) cover how to stretch it, and the [Codex Max plan tips](/blog/codex-max-plan-tips/) do the same for OpenAI's side.

On 27 Dec 2026 OpenAI had three Pro prices, $100, $200 and $500 a month. Its [Pro tiers article](https://help.openai.com/en/articles/9793128) lists Ultrafast mode on Pro $200 for GPT-6.2 Sol only, and on Pro $500 for more models. Anthropic had Max at $100 and Ultra at $200. If you burn through either, step up, buy credits, or use an API key.

## Does Codex or Claude Code have better computer use?

That depends on where you work: Anthropic documents it in the Claude Code CLI and in Claude Desktop, OpenAI in the ChatGPT desktop app. Both can work in the background on a Mac while you keep using it.

OpenAI's [Computer Use docs](https://learn.chatgpt.com/docs/computer-use), read 27 Dec 2026, put the feature in the ChatGPT desktop app, on macOS and Windows, in supported regions. On macOS it can run a scoped task in the background. On Windows the target app has to stay visible on the active desktop.

Claude Code's [computer use docs](https://code.claude.com/docs/en/computer-use), read the same day, say the CLI version needs macOS 14 or later and an interactive session, and works in the background on macOS 15 or later with Claude Code v2.1.340 or later. Otherwise it takes full control of your screen. Only one session can use the computer at a time. For Windows there is the [Code tab in Claude Desktop](https://code.claude.com/docs/en/desktop), which can also work in the background on Pro, Max and Ultra. On Team and Enterprise computer use is in public beta and an Owner must turn it on.

If you want the agent that just wrote the Swift to launch the app and click every button in the same terminal session, that is Claude Code.

{% img "note-1" %}

## Does Claude Code read `AGENTS.md`?

Yes. Claude Code's [memory docs](https://code.claude.com/docs/en/memory), read 30 Dec 2026, say it reads `AGENTS.md` by default unless it finds `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` in the working directory or above it. Your personal `~/.claude/CLAUDE.md` doesn't count. To share one file, import `AGENTS.md` from `CLAUDE.md`, or change the Project instructions setting. Direct reading requires v2.1.277 or later. Some sessions need v2.1.281. Codex reads `AGENTS.md` before doing any work, so one `AGENTS.md` can brief both agents.

## Is Codex CLI free?

Not by OpenAI's pricing cards: Plus is the first that lists the CLI. The page, read 27 Dec 2026, lists Free at $0 and Go at $8 a month, both with GPT-6 Luna in the desktop app subject to rollout, and Plus at $20 a month for Codex on the web, in the CLI, in the IDE extension and on iOS. You can also run the CLI on an API key and pay API rates. Claude Code is not on Claude's Free plan; it starts at Pro.

{% img "note-2" %}

## Pick Codex if..., pick Claude Code if...

**Pick Codex if:**
* You want to try Codex free in the desktop app before you pay.
* You like knowing roughly how many messages each model buys you per five hours.
* You want to read the CLI's source (Apache 2.0).

**Pick Claude Code if:**
* You want Opus 5.6 as your default model without touching settings (Opus 5.5 on Enterprise).
* You want the agent to drive Mac apps and simulators from the same terminal session.
* You already pay for Claude and want chat and coding on one plan.

If you are still choosing between whole categories of tools, the [multi agent tools roundup](/blog/best-claude-code-multi-agent-tools/) is the wider map, and [Claude Code vs Antigravity](/blog/claude-code-vs-antigravity/) covers Google's agent.

## Can you run Codex and Claude Code together?

Yes, and for a lot of teams that is the honest answer. In Munder Difflin you pick the engine per agent, Claude Code or Codex among others, and each one runs as a real terminal process on the same floor. A Codex agent can take the UI bug while a Claude Code agent takes the refactor, and other agents can handle research, writing or ops. When one plan hits its weekly limit, the other keeps working.
