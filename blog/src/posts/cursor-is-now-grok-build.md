---
title: "Cursor Is Now Grok Build: What Changes and What Stays the Same"
seoTitle: "Cursor Is Now Grok Build: What Changes for Users"
description: "Grok Build now includes Cursor: on 30 Nov 2026 grok.com said Cursor became the Grok Build desktop app, with the IDE, sessions and models as before."
date: 2026-12-02
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "grok build"
secondaryKeywords: ["cursor is now grok build", "what is grok build", "grok build tui", "cursor grok", "grok build vs cursor"]
tags: ["Concepts", "Cursor", "IDE", "CLI Agents", "Launch"]
faq:
  - q: "Is Cursor now Grok Build?"
    a: "Yes. grok.com's announcement, dated 30 Nov 2026, says \"Cursor becomes the Grok Build desktop app\" and the Grok Build TUI becomes its companion terminal product. On 2 Dec 2026 cursor.com still loaded, with a banner reading \"Cursor is now Grok Build.\""
  - q: "Does Cursor still work the same after the rename?"
    a: "The announcement says \"The core app experience is unchanged: the IDE, your agent sessions, and third-party models all work as they did before.\" What is new is a rewritten Agents Window, \"available in open beta today\" on 30 Nov 2026."
  - q: "What happens to my Cursor plan?"
    a: "The announcement does not say. grok.com's help page on The X Subscription, read 2 Dec 2026, says switching to it is optional and \"Your current plan, price, and features continue unless you change or cancel.\" It says existing Grok Build customers can change between \"their current Grok Build plans without switching\", and that the switch is permanent."
  - q: "What is the Grok Build TUI?"
    a: "It is Grok Build's terminal app. The announcement says it keeps the Grok Build TUI interface and runs a new version of Cursor's agent harness underneath. grok.com's changelog says Grok Build 2.0.5, dated Nov 30, 2026, unifies the Grok Build terminal interface with Cursor's upgraded agent harness."
  - q: "Is Grok Build the same as Grok Bot?"
    a: "No. The 30 Nov 2026 announcement calls Grok Build the \"coding app, built for developers and enterprise teams\" and Grok Bot \"AI teammates for general knowledge work\". They are two of five names under the Grok brand."
---

Grok Build is now the name for Cursor and SpaceXSI's coding tools. On 30 Nov 2026 [grok.com announced](https://grok.com/news/cursor-is-now-grok-build) that Cursor becomes the Grok Build desktop app, and that the IDE, your agent sessions and third party models "all work as they did before." The Grok Build TUI is its terminal companion. Checked 2 Dec 2026.

For plans before the rename, read [Cursor pricing](/blog/cursor-pricing/); to compare tools, read [Claude Code vs Cursor](/blog/claude-code-vs-cursor/).

## What is Grok Build?

Grok Build is the coding product of the Grok brand, made from Cursor and SpaceXSI's own coding tools. The [announcement](https://grok.com/news/cursor-is-now-grok-build), dated 30 Nov 2026, says: "Today, we're bringing SpaceXSI's and Cursor's AI coding products together under one name: Grok Build." It describes Grok Build as a "coding app, built for developers and enterprise teams".

<figure class="mg" data-scene="labelmaker"><img src="/blog/assets/media/cursor-is-now-grok-build/labelmaker.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a lilac label maker prints a soft white label reading Grok Build, and the label slides up and sticks over an older yellow label reading Cursor on the lid of a blue laptop. Tap the label maker to print the new label again."><figcaption>grok.com's announcement, dated 30 Nov 2026: Cursor becomes the Grok Build desktop app.</figcaption></figure>

The same post says: "In August, SpaceX completed its acquisition of Cursor, bringing the SpaceXSI and Cursor teams under one roof." The [cursor.com](https://cursor.com/) homepage, read 2 Dec 2026, lists a post titled "Cursor is now a part of SpaceX", dated Aug 14, 2026.

## What changes for Cursor users, and what stays the same?

The name changes and a rewritten Agents Window arrives in open beta; the announcement names three things that stay the same. Its words: "The core app experience is unchanged: the IDE, your agent sessions, and third-party models all work as they did before." The desktop app gets "improved performance and new features to help teams collaborate."

<figure class="mg" data-scene="keyring"><img src="/blog/assets/media/cursor-is-now-grok-build/keyring.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a sky keyring holds three keys, blue, lilac and mint, with soft white tags reading IDE, sessions and models, and each key turns in the same yellow door, which swings open every time. Tap the keyring to try the three keys again."><figcaption>grok.com's announcement of 30 Nov 2026: the IDE, your agent sessions and third party models work as they did before.</figcaption></figure>

One change has a date. The post says: "If you currently tag @Cursor in Slack, GitHub, Linear, Jira, or other apps, switch to @Build starting December 7." Command line and API automations calling `agent` "will keep working as written."

The announcement says nothing about plans or prices. grok.com's [help page on The X Subscription](https://grok.com/help/the-x-subscription/overview), "one subscription that brings Grok, Grok Build, and X together", read 2 Dec 2026, says: "Switching to The X Subscription is optional. Your current plan, price, and features continue unless you change or cancel." It adds that "Existing Grok Build customers can still upgrade or downgrade between their current Grok Build plans without switching" and that "The switch is permanent."

On 2 Dec 2026, cursor.com/pricing redirected to [grok.com/pricing](https://grok.com/pricing), which offers "Grok Chat, Grok Build, Grok Bot and your X benefits on one plan." Its Personal plans were Free at $0, Plus at $8, Premium at $30, Super at $100 and Ultra at $200 a month, with "Third-party models in Grok Build are billed separately" on the top three. Those are grok.com's own prices as of 2 Dec 2026, before taxes or fees. The cursor.com homepage still loads, with a banner: "Cursor is now Grok Build."

## What is the Grok Build TUI?

The Grok Build TUI is Grok Build's terminal app, the companion to the desktop app. The announcement says it "keeps the original Grok Build TUI interface that developers love, and runs a new, improved version of Cursor's agent harness underneath."

The post lists third party models ("the latest models from Anthropic, Google, and open models"), code mode and workflows, dynamic memory, agent to agent messaging and remote control from the Grok Build mobile app. Run `/import-claude` to bring over Claude Code settings, or `/resume-claude` and `/resume-codex` to pick up earlier Claude Code or Codex sessions.

The [Grok Build changelog](https://grok.com/product/build/changelog) lists Grok Build 2.0.5 on Nov 30, 2026: "Grok Build 2.0 unifies the Grok Build terminal interface with Cursor's upgraded agent harness". Cursor CLI users switch with `cursor-agent update --channel grok`, "keeping your settings, MCP servers, skills, hooks, and sessions". On 2 Dec 2026 the latest was 2.0.6, dated Dec 1, 2026. The [Grok Build 2.0 guide](https://docs.grok.com/build/whats-new) adds: "for organization-managed teams, an admin has to unify your plans first." To go back, run `cursor-agent update --channel cursor`.

## What are the other Grok names?

The announcement lists five names under the Grok brand, and it calls only Grok Build a coding app:

| Name | What grok.com says it is (30 Nov 2026) |
| --- | --- |
| Grok | "general chat assistant" |
| Grok Build | "coding app, built for developers and enterprise teams" |
| Grok Bot | "AI teammates for general knowledge work" |
| Grok API | "products for voice, image, and more" |
| Grok Origin | "agent-first code repository" |

<figure class="mg" data-scene="signpost"><img src="/blog/assets/media/cursor-is-now-grok-build/signpost.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a blue signpost swings out five sky arms one by one, reading Grok, Grok Build, Grok Bot, Grok API and Grok Origin, then a yellow arrow points at the Grok Build arm. Tap the signpost to swing the arms out again."><figcaption>grok.com's announcement, 30 Nov 2026: five names under the Grok brand, with Grok Build as the coding app.</figcaption></figure>

Grok Bot and Grok Build are different products: one for general knowledge work, one for code. For the next model under the Grok name, see [what is known about Grok 4.8](/blog/grok-4-8/) as of 26 Dec 2026.

## What is new in this Grok Build release?

The release brings a rewritten Agents Window, now in open beta. The post says "we completely rewrote the Agents Window," and the new one is "available in open beta today and will be rolled out more broadly in the coming weeks." It calls the Agents Window "the primary interface for coding with agents in Grok Build" and says the new one "loads faster, uses less memory, and is 3x more responsive", the vendor's own figures. It is "no longer built on top of the IDE's VS Code internals."

Also new in recent weeks, in the post's words:

* **Projects**, "rebuilt for multiplayer": team members work with agents "in a shared space, with shared context".
* **Apps**: "Deploy what you build as a hosted app, and share it with a URL."
* **Agents SDK**: "Build your own agents and apps on the same harness that powers Grok Build."
* **Computer use**, "local and in the cloud": agents "can drive desktop apps and check UI work, on your machine or on cloud VMs."
* **Agents over SSH** "now keep working, even with your laptop closed."

## What are the key dates?

The rename was announced on 30 Nov 2026, and the @Cursor tag gives way to @Build from December 7.

| What | Who | When | Source |
| --- | --- | --- | --- |
| Cursor acquisition completed | SpaceX | "In August" | [Announcement](https://grok.com/news/cursor-is-now-grok-build) |
| "Cursor is now Grok Build" | grok.com | 30 Nov 2026 | [Announcement](https://grok.com/news/cursor-is-now-grok-build) |
| Grok Build 2.0.5, the unified CLI | grok.com | Nov 30, 2026 | [Changelog](https://grok.com/product/build/changelog) |
| Hacker News thread | Hacker News | 30 Nov 2026 | [HN](https://news.ycombinator.com/item?id=50703930) |
| Grok Build 2.0.6 | grok.com | Dec 1, 2026 | [Changelog](https://grok.com/product/build/changelog) |
| Use @Build in place of @Cursor | grok.com | From December 7 | [Announcement](https://grok.com/news/cursor-is-now-grok-build) |

## What if your work is more than code?

Then look past Grok Build: grok.com pitches Grok Bot as "AI teammates for general knowledge work", and our [Grok Bot alternatives](/blog/grok-bot-alternatives/) page compares it with other options.

A team of agents on your own computer is another way. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 2 Dec 2026, lists "Claude Code", "Codex" and "Gemini CLI" among its engines, with "Grok" and "Cursor" on the same list, and says "Each agent picks its own, so one office can mix them." Our [install guide](/blog/how-to-install-and-use-munder-difflin/) walks through setup.

<link rel="stylesheet" href="/blog/assets/media/cursor-is-now-grok-build/motion.css"><script defer src="/blog/assets/media/cursor-is-now-grok-build/motion.js"></script>
