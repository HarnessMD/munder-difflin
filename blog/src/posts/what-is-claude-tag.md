---
title: "What is Claude Tag? Claude in Slack, explained"
description: "Claude Tag is Claude in Slack: tag @Claude in a channel and hand it work. Plans, setup steps, billing and limits, from Anthropic's own pages."
date: 2026-12-14
category: concepts
categoryLabel: Concepts
type: Explainer
primaryKeyword: "claude tag"
secondaryKeywords: ["claude in slack", "claude tag slack", "set up claude tag", "claude slack app", "install-slack-app"]
tags: ["Concepts", "Slack", "Claude"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is Claude Tag?"
    a: "Claude Tag is Claude working in your team's Slack channels. Anthropic's changelog says people \"can tag Claude in a channel it's been added to and hand it work\", and Claude posts a checklist in the thread, keeps it updated and shares the result there. It became generally available on 8 Dec 2026. Checked 14 Dec 2026."
  - q: "Is Claude Tag the same as Claude in Slack?"
    a: "It replaced it. Anthropic's help center says \"Claude in Slack switched over to the new Claude Tag experience on August 3, 2026.\" Checked 14 Dec 2026."
  - q: "Which plans include Claude Tag?"
    a: "Team and Enterprise. Anthropic's docs say it isn't available on individual plans (Free, Pro, Max, or Ultra), or for third party deployments. Checked 14 Dec 2026."
  - q: "Does everyone in Slack need a Claude seat to use Claude Tag?"
    a: "No. Anthropic's docs say \"Slack users don't each need a Claude seat to work with Claude in channels.\" Channel work bills by usage to the organization, under a spend limit an Owner sets. Checked 14 Dec 2026."
  - q: "Where does Claude Tag run its work?"
    a: "In Anthropic's cloud. The docs say it runs in an ephemeral sandbox, not on your computer, and the sandbox is discarded when the conversation goes idle. Checked 14 Dec 2026."
---

Claude Tag is Anthropic's Claude inside Slack. You tag @Claude in a channel, hand it a task, and it posts a checklist in the thread and the result when it is done. It became generally available on Team and Enterprise plans on 8 Dec 2026, per [Anthropic's changelog](https://claude.com/changelog/claude-tag-in-slack-is-generally-available). Checked 14 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-claude-tag&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New here? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Claude Tag?

It is Claude working as a member of your Slack channels. The [changelog entry of 8 Dec 2026](https://claude.com/changelog/claude-tag-in-slack-is-generally-available) puts it plainly: "Tag @Claude on a request in a thread, and Claude posts a checklist there, keeps it updated, and shares the result in the thread."

Anthropic's [Claude Tag docs](https://claude.com/docs/claude-tag/overview) list the kind of work to hand it: "reproduce a bug and open a pull request, turn a decision thread into a doc, assemble the state of a project." The whole exchange stays visible to the channel, so anyone there can pick it up.

<figure class="mg" data-scene="checklist"><img src="/blog/assets/media/what-is-claude-tag/checklist.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white notepad with a yellow clip receives three lines in turn: tag @Claude, checklist in the thread, result in the thread. A mint tick lands beside each line, then a blue speech bubble reading done pops up. Tapping the notepad replays it."><figcaption>Tag @Claude, get a checklist in the thread, then the result in the thread. From Anthropic's changelog, 8 Dec 2026.</figcaption></figure>

## Is Claude Tag the same as Claude in Slack?

It is the replacement. Anthropic's [help center article](https://support.claude.com/en/articles/15594475) says "Claude in Slack switched over to the new Claude Tag experience on August 3, 2026." The same page lists three ways to reach it in Slack: tag @Claude in a channel, send it a direct message, or open the Claude icon in Slack's AI assistant header for a side panel.

Two details matter if you used the old app:

* In direct messages and the assistant panel, Claude uses the capabilities you enabled in your own Claude account. In a channel, it acts under your organization's identity, with the tools an admin set up for that channel.
* Your Slack conversations stay apart from your Claude history. The help article says conversations started in Slack are not visible in Claude on the web, and the other way round.

The [product page](https://claude.com/product/tag) also offers a "Join Teams waitlist" button next to "Add to Slack". Today, the help center says, "Claude Tag works in Slack today."

## Which plans include Claude Tag?

Team and Enterprise only. The [docs](https://claude.com/docs/claude-tag/overview) say "It isn't available on individual plans (Free, Pro, Max, or Ultra), or for third-party deployments."

Seats work differently from the rest of Claude. Per the docs, "Slack users don't each need a Claude seat to work with Claude in channels." Channel, thread and group DM work draws from a usage balance that an Owner funds, and "Adding Claude to Slack doesn't add a per-seat charge." A one to one DM from someone who connected a Claude account runs on that person's own seat instead.

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/what-is-claude-tag/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, six small doors stand in a row. The blue door labelled Team and the lilac door labelled Enterprise swing open with a yellow glow; the soft white doors labelled Free, Pro, Max and Ultra stay shut. Tapping a door replays the scene."><figcaption>Team and Enterprise only; not Free, Pro, Max or Ultra. From Anthropic's Claude Tag docs, read 14 Dec 2026.</figcaption></figure>

Spend has guard rails. The help article says Claude posts a heads up in Slack at 75% and 90% of the organization limit and of any channel limit, and "Work that would go over a limit is declined, never silently cut short."

## How do you set up Claude Tag?

An Owner of the Claude organization runs setup at claude.ai/admin-settings/claude-tag, per the [setup overview](https://claude.com/docs/claude-tag/admins/setup-overview). The page walks through four steps in order:

1. **Pair your Slack workspace**: install the Slack app and redeem a pairing code.
2. **Connect GitHub**: shown only when the organization has not installed the Claude GitHub App, and you can skip it.
3. **Buy usage credits**: shown only when the organization pays by card in US dollars and has no credits.
4. **Launch Claude Tag**: add Claude to channels and turn it on.

To pair, a Slack workspace admin adds the app, runs `/invite @Claude` in a channel, then sends `@Claude connect` as a message on its own. Claude replies with a pairing code that only that admin can see. Pairing codes expire 15 minutes after they are issued, so plan to be online together if the Owner and the Slack admin are two people.

<figure class="mg" data-scene="marblerun"><img src="/blog/assets/media/what-is-claude-tag/marblerun.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow marble rolls down four ledges labelled pair workspace, connect GitHub, buy usage credits and launch. The ledges are sky, lilac, mint and blue. A soft white timer beside the first ledge reads 15 minutes. Tapping the marble rolls it again."><figcaption>Pair, connect GitHub, buy usage credits, launch. Pairing codes expire after 15 minutes. From Anthropic's setup overview, read 14 Dec 2026.</figcaption></figure>

Claude Code users will also spot `/install-slack-app` in its [command list](https://code.claude.com/docs/en/commands), described there as: "Install the Claude Slack app. Opens a browser to complete the OAuth flow"

## What are the limits of Claude Tag?

The setup overview lists the blockers before you start:

* Organizations with Zero Data Retention, customer managed encryption (CMEK), or the HIPAA configuration for Claude Code and Cowork local mode cannot use it. The docs explain: "Claude Tag stores channel memory and session transcripts, which ZDR doesn't permit."
* Routines must be on for the organization. Until then, Claude answers every mention with a reply that it is unavailable.
* Only an Owner can run setup. On Team plans, nothing runs until usage credits are loaded.
* The launch step needs at least one public channel.

Where the work runs matters too. The [docs](https://claude.com/docs/claude-tag/overview) say Claude works "in an ephemeral sandbox, not on your computer", created when a conversation starts and discarded when it goes idle. It reaches your repositories and data through connectors, plugins and skills that an Owner or a Claude Tag admin sets for all of Slack, for one workspace, or for one channel.

## Can you reach other AI agents from Slack?

Yes, two options:

1. **Claude Tag**, for teams on Claude Team or Enterprise who want Claude itself in shared channels, billed by usage.
2. **Munder Difflin**, if you want Slack messages to reach a team of agents on your own computer. [How to Connect Slack to Munder Difflin 0.5.2](/blog/connect-slack-to-munder-difflin/) walks through the bot token and the three connection modes, and [Trigger Your AI Agent Hive from Slack](/blog/trigger-ai-agents-from-slack/) explains how a message becomes a task for the orchestrator.

Our view: they answer different questions. Claude Tag is one shared Claude for a whole Slack workspace, run in Anthropic's cloud. Munder Difflin is your own office of agents that you can also reach from a Slack channel. The Slack connection runs on your machine, so it needs the app open and the laptop awake.

Want to try the second one? [Download Munder Difflin](https://harnessmd.com/download?src=what-is-claude-tag&cta=end) and connect your first channel.

## Sources

* [Claude Tag in Slack is now generally available](https://claude.com/changelog/claude-tag-in-slack-is-generally-available), Anthropic changelog, 8 Dec 2026, read 14 Dec 2026
* [Work with Claude Tag](https://claude.com/docs/claude-tag/overview), Anthropic docs, read 14 Dec 2026
* [Set up Claude Tag](https://claude.com/docs/claude-tag/admins/setup-overview), Anthropic docs, read 14 Dec 2026
* [What is Claude Tag?](https://support.claude.com/en/articles/15594475), Claude help center, read 14 Dec 2026
* [Claude Tag product page](https://claude.com/product/tag), read 14 Dec 2026
* [Claude Code commands](https://code.claude.com/docs/en/commands), read 14 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-claude-tag/motion.css"><script defer src="/blog/assets/media/what-is-claude-tag/motion.js"></script>
