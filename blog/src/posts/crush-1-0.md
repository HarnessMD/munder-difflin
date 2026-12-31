---
title: "Crush 1.0: Real Terminals, New Compaction and Upgrade Notes"
seoTitle: "Crush 1.0 (Dec 2026): What Is New, Install and Upgrade Notes"
description: "Crush 1.0 from Charm adds a real terminal the agent and you share, smarter compaction, a mode picker and saved plans. Install and upgrade, checked 12 Dec 2026."
date: 2026-12-12
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "crush 1.0"
secondaryKeywords: ["crush v1.0.0", "charm crush", "crush coding agent", "crush compaction", "crush install", "crush changelog"]
tags: ["Concepts", "CLI Agents", "Engines"]
faq:
  - q: "What is new in Crush 1.0?"
    a: "Crush v1.0.0, released 10 Dec 2026, adds a real interactive terminal that the agent and you can share, compaction that keeps recent conversation word for word, a clickable mode picker, Turtle coreutils on all platforms, saved plans and a docs website at crush.charm.land."
  - q: "What is Crush?"
    a: "Crush is Charm's terminal based coding agent. Its release notes call it a \"small, statically-linked binary\" that \"works with pretty much any model\", and its README lists Anthropic, OpenAI, Gemini, OpenRouter and Bedrock among its providers."
  - q: "How do I install Crush 1.0?"
    a: "Per the Crush README read 12 Dec 2026: brew install charmbracelet/tap/crush on Homebrew, npm install -g @charmland/crush with npm, winget install charmbracelet.crush on Windows, or go install github.com/charmbracelet/crush@latest with Go."
  - q: "Is Crush open source?"
    a: "Its code is public on GitHub under the FSL-1.1-MIT license, per its README read 12 Dec 2026. Check that license's terms before you call it open source or ship it inside a product."
  - q: "How does Crush 1.0 compaction work?"
    a: "When Crush compacts a session it now keeps the most recent part of the conversation word for word and only summarizes what came before, per the v1.0.0 notes. You can tune it in crushrc, for example option auto-summarize-threshold 90."
---

Crush 1.0 is the first stable major release of Charm's terminal coding agent, and its headline is a real terminal that the agent and you can both use. It also ships smarter compaction, a mode picker and saved plans. Charm released v1.0.0 on 10 Dec 2026. Checked 12 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=crush-1-0&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 12 Dec 2026 |
| --- | --- | --- |
| Version | v1.0.0 | [Crush v1.0.0 release](https://github.com/charmbracelet/crush/releases/tag/v1.0.0) |
| Released | 10 Dec 2026, 15:43 UTC | Crush v1.0.0 release |
| Previous release | v0.105.0, 3 Dec 2026 | [Crush releases](https://github.com/charmbracelet/crush/releases) |
| License | FSL-1.1-MIT | [Crush README](https://github.com/charmbracelet/crush) |
| GitHub stars | 29,599 on 12 Dec 2026 | Crush repository |
| Docs | crush.charm.land | [Crush docs](https://crush.charm.land) |

Charm calls the release "somewhat of a symbolic release", so most of what follows is new features, not a break with 0.x.

## What is new in Crush 1.0?

Six things lead the v1.0.0 notes: real terminals, compaction, a mode picker, Turtle coreutils everywhere, saved plans and a docs site. Here is each one, from the [release notes](https://github.com/charmbracelet/crush/releases/tag/v1.0.0):

- **Real terminals.** "Crush can now run an interactive terminal. It can use it, you can use it". Before, "anything that wanted a keyboard would just hang".
- **Compaction.** It "keeps the most recent part of the conversation word for word and only summarizes what came before".
- **Mode picker.** "The mode badge under the editor is now a menu". Press `alt+m` to open it.
- **Turtle coreutils.** Charm's Go coreutils are now "enabled by default on all platforms", so `cp`, `mv`, `grep` and `sed` behave the same everywhere.
- **Saved plans.** A finished plan in Plan mode is saved as Markdown in `.crush/plans/`.
- **Docs.** "At last, Crush has it's own docs website", at crush.charm.land.

<figure class="mg" data-scene="toolbox"><img src="/blog/assets/media/crush-1-0/toolbox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow toolbox opens its lid and three trays fan out one by one: a blue tray reading Real terminals, a lilac tray reading Compaction, a mint tray reading Saved plans. A sky blue tag on the lid reads v1.0.0. Tapping the toolbox closes and opens it again."><figcaption>Three of the headline features in Crush v1.0.0, from Charm's release notes, read 12 Dec 2026.</figcaption></figure>

## How do real terminals work in Crush 1.0?

Crush can now run interactive programs in a real terminal panel, docked above the editor. The notes give examples: "`git commit` with your own editor, a Python REPL, `gh auth login`, or any full-screen TUI".

The agent can drive the terminal while you watch, and "The panel is read-only for you, so you can't trip over each other." Or it hands you the keyboard for things like "typing a password or answering a 2FA prompt". Press `ctrl+t` to pass the keyboard back. The changelog also adds "private terminals hidden from the agent".

<figure class="mg" data-scene="baton"><img src="/blog/assets/media/crush-1-0/baton.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow relay baton slides between two rounded panels, a blue panel reading Agent and a mint panel reading You. Under them a lilac key cap reads ctrl+t and presses down each time the baton moves. Tapping the key cap passes the baton to the other panel."><figcaption>ctrl+t passes the terminal keyboard between the agent and you, per Crush's v1.0.0 notes, read 12 Dec 2026.</figcaption></figure>

## How does compaction change in Crush 1.0?

Long sessions now forget less of what matters. Crush keeps the recent tail word for word, trims older tool output once the context fills, and shows a summary card with "how many messages it replaced", saving the full transcript to a file. The notes say a single tool result over 256 KiB is trimmed, with the full output saved to a file.

You tune it in `crushrc`. These lines are from the release notes:

```bash
option auto-summarize-threshold 90
option compaction tail-tokens 40000
option compaction observe-memory true
option compaction prune-tool-results false
```

The first line makes Crush compact on its own "once 90% of the context is used". The notes say the tail default is "15% of the context window", and that `observe-memory` "Costs one small-model call per turn".

<figure class="mg" data-scene="suitcase"><img src="/blog/assets/media/crush-1-0/suitcase.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky blue suitcase is packed: a long lilac scarf for the recent conversation goes in folded flat, while a stack of yellow papers is squeezed into one small mint summary card. A yellow tag on the handle reads 90%. Tapping the suitcase unpacks and packs it again."><figcaption>Compaction keeps the recent part word for word and summarizes the rest, per Crush's v1.0.0 notes, read 12 Dec 2026.</figcaption></figure>

## What smaller changes are in Crush 1.0?

The notes list a long tail of fixes under "Lotsa mini changes too". The ones most people will notice:

- Links in replies and tool output are clickable "without using `cmd`, `shift` or `ctrl`".
- Every reply shows when it finished, like "in 12s • 14:05"; set `option ui timestamps` to `12h`, `24h` or `off`.
- `alt+enter` adds a new line "for terminals where `shift+enter` doesn't work".
- Providers behind gateways like LiteLLM can set `--session-affinity-header` for sticky routing.
- "Multi-turn chats with reasoning models no longer fail on replay."

## How do you install or upgrade to Crush 1.0?

Use the package manager you installed it with. The [README](https://github.com/charmbracelet/crush) lists:

```bash
brew install charmbracelet/tap/crush
npm install -g @charmland/crush
winget install charmbracelet.crush
go install github.com/charmbracelet/crush@latest
```

Then run `crush` and pick a provider. The README says you can use "Anthropic, OpenAI, Gemini, OpenRouter, Bedrock" and others, or add your own "via OpenAI- or Anthropic-compatible APIs".

Two upgrade notes. Turtle coreutils are now on by default everywhere; the notes say you can turn that off with the `coreutils` setting. Plans now save to `.crush/plans/`; add `option save-plans false` if you do not want that.

Our view: the shared terminal is the change to try first, because it fixes the old hang on any command that waits for a keyboard.

For another terminal agent's recent release, see [OpenCode 2.4: built in browser, automations and upgrade notes](/blog/opencode-2-4/). For a wider comparison, see [Best AI Coding Agents (Sep 2026): 10 Coding Agents Compared](/blog/best-ai-coding-agents/). To run several engines side by side, [download Munder Difflin](https://harnessmd.com/download?src=crush-1-0&cta=end).

## Sources

- [Crush v1.0.0 release notes](https://github.com/charmbracelet/crush/releases/tag/v1.0.0), 10 Dec 2026, read 12 Dec 2026
- [Crush releases](https://github.com/charmbracelet/crush/releases) and [README](https://github.com/charmbracelet/crush), read 12 Dec 2026
- [Crush docs](https://crush.charm.land), read 12 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/crush-1-0/motion.css"><script defer src="/blog/assets/media/crush-1-0/motion.js"></script>
