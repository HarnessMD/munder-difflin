---
title: "How to Connect Grok Bot with Meta Muse"
seoTitle: "Connect Grok Bot with Meta Muse Through One Office"
description: "Grok Bot and Meta Muse don't talk directly. Add one Munder Difflin office to both, hand off work in Grok Bot, and find it in Muse if Muse accepts the address."
date: 2026-12-22
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect grok bot with meta muse"
secondaryKeywords: ["grok bot meta muse", "grok bot custom connector", "meta muse custom connector", "grok bot mcp", "meta muse mcp"]
tags: ["Guides", "MCP", "Grok Bot", "Meta Muse", "Integrations"]
faq:
  - q: "Can Grok Bot send a task straight to Meta Muse?"
    a: "No. The two apps don't talk to each other directly. Each one connects to the same Munder Difflin office, Muse only if it accepts the address, and the office board and memory carry the work from one to the other."
  - q: "Does Muse need permission to start work in the office?"
    a: "Only if you want Muse to start tasks too. Finding a result is a search, and Search only allows that. The setting covers the whole office, so Search and hand off work lets every connected AI tool hand off."
  - q: "What if Muse won't take the office address?"
    a: "Meta doesn't document a field for an MCP address. Use Grok Bot for both halves, or open the office on your computer and read the card on the board."
  - q: "Do I need a paid Munder Difflin plan?"
    a: "As of 22 Dec 2026, connecting an AI app needs a Pro licence, on trial or paid. The free monthly allowance doesn't cover it. Max adds a Cloud Office that keeps agents working while your computer is off."
  - q: "Where can I see which app sent a task?"
    a: "In Munder Difflin, open Integrations, then AI tools, then Requests. Each row shows which AI tool sent it to which agent. Rows stay on your computer for 7 days after a request ends."
---

Grok Bot and Meta Muse don't connect to each other. Add your Munder Difflin office address to Grok Bot as a custom connector, and ask Muse to create a custom connector for the same address. Grok Bot hands a task to an office agent; Muse, if it accepts the address, finds the result later. Checked 22 Dec 2026.

[Munder Difflin](https://harnessmd.com/download?src=connect-grok-bot-with-meta-muse&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting an AI app needs a Pro licence, on trial or paid, and the free monthly allowance does not cover it.

## How do Grok Bot and Meta Muse share work?

They share it through your office, never through each other.

The office sits in the middle with its memory, its board and its agents. Each app that accepts the address signs in once with your Munder Difflin account. No key or token is pasted, and the email on your xAI or Meta account doesn't need to match.

```text
https://mcp.harnessmd.com/mcp
```

The agents in the office run on their own sign ins. One can run Grok on your xAI account, another Claude Code on your Claude plan, another Codex on your ChatGPT plan. Grok Bot hands a task over, the work happens in your office, and the result stays there for Muse to find. If Muse accepts the address, the reverse works too.

<figure class="mg" data-scene="baton"><img src="/blog/assets/media/connect-grok-bot-with-meta-muse/baton.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A card labelled Hand off leaves a window labelled Grok Bot and lands on a board labelled Your office in the middle. The card turns over to read Result. A phone labelled Meta Muse sends a dashed beam labelled Search toward the board, with a sign reading If Muse accepts the address. No line ever joins Grok Bot and Meta Muse."><figcaption>Grok Bot and Muse never meet. Both reach the same office, if Muse accepts the address.</figcaption></figure>

## How do you add the office to Grok Bot?

Use the Grok Bot desktop app, where custom connectors are added.

1. Open **Connect apps** and choose **Add a custom connector** at the bottom.
2. Enter **Munder Difflin** as **Name**, pick **Remote HTTPS** as **Type** and paste the address into **Server URL**. The **HTTP headers** and **Client ID** fields are optional.
3. Choose **Add plugin**, sign in with your Munder Difflin account and ask: "What is my Munder Difflin office status?"

[xAI's connector guide](https://docs.grok.com/grok-bot/computer-and-apps.md), read 22 Dec 2026, says that if your team admin's MCP policy blocks the server, it can't be saved. If your screen says New Connector, you are in [Grok on the web](/blog/connect-munder-difflin-to-grok/), a different product. The guide lists no plans; see [Grok Bot pricing](/blog/grok-bot-pricing/).

## How do you add the office to Meta Muse?

Ask Muse to create a custom connector for the address.

Munder Difflin isn't in the list under **Settings**, then **Connectors**, so write this in a Muse chat and paste the address after it: "Create a custom connector called Munder Difflin for this remote MCP address." [Meta's connector help page](https://www.meta.com/help/artificial-intelligence/1687253048996149/), read 22 Dec 2026, says Muse will guide you through the process. It doesn't document a field for an MCP address, so your steps may differ, and Meta doesn't confirm this connection.

If Muse accepts the address, sign in and ask for office status. If not, let Grok Bot do both halves. Meta also says it "doesn't review custom connectors or how they use your information, so grant access with caution". You can disconnect it at any time in **Settings** under **Connectors**.

## Which office setting lets Grok Bot start work?

**Search and hand off work** does, and it isn't the starting setting.

In Munder Difflin, open **Integrations**, then the **AI tools** tab, then **What AI tools may do**. A new office sits on **Search only**: "They can search what your office knows and see its status. They cannot start work." That is enough for Muse to find a result. For Grok Bot to hand a task over, pick **Search and hand off work**. The setting belongs to the office, so it applies to every AI tool you connect, Muse included.

**Ask me before each hand off** starts off, so a hand off goes straight to the agent named. Turn it on to approve each one in the Inbox first. Grok Bot has its own check too: xAI says [Auto-review](https://docs.grok.com/grok-bot/security/approvals-and-auto-review.md), which covers connector calls, "is on by default, and members can turn it off".

<figure class="mg" data-scene="toggle"><img src="/blog/assets/media/connect-grok-bot-with-meta-muse/toggle.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three stacked options read Nothing, Search only with a Default tag, and Search and hand off work. A pointer moves from Search only down to Search and hand off work. A switch labelled Ask me before each hand off slides on, and an envelope drops into a tray labelled Inbox."><figcaption>One setting covers every AI tool you connect. The Inbox check is optional.</figcaption></figure>

## What does a real hand off look like?

Here Priya is planning a two day team offsite and wants a venue shortlist by Friday.

Priya saves three venue quotes in a folder called `offsite`. In Munder Difflin they press **Add an agent**, name the agent Juno, pick **Grok · xAI** as the engine and give Juno the folder and a role: compare supplier quotes. Juno runs on Priya's own xAI sign in. In Grok Bot, Priya writes:

> Hand this to Juno in my Munder Difflin office. Read the three venue quotes in the offsite folder. Make a shortlist table with price per person, room capacity, what is included and the cancellation terms. Quote the line from each file behind every number. Mark anything missing as unknown. Don't contact any venue.

The task becomes a card on the board. That evening, on a phone, Priya asks Muse: "Search my Munder Difflin office for Juno's offsite venue shortlist." If Muse accepted the address, the office answers. If the computer is on, it answers from everything the agents know right now. If it is off, the cloud copy answers, and every answer says which one answered and when it was synced. If Muse didn't accept it, Priya reads the card on the board.

A hand off sent while the computer is off waits up to 7 days, then expires. On Max it can go to your [Cloud Office](/blog/munder-difflin-cloud-office/) instead, which the [pricing page](https://harnessmd.com/pricing), checked 22 Dec 2026, calls "a computer of your own that keeps your agents working while yours is off".

<figure class="mg" data-scene="pickup"><img src="/blog/assets/media/connect-grok-bot-with-meta-muse/pickup.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A desk computer labelled This computer holds a card reading Juno: venue shortlist. The screen dims. A cloud labelled Your cloud copy lights up, and a phone labelled Meta Muse, marked with a question mark, shows the same card with a stamp reading Synced."><figcaption>With the computer off, the cloud copy answers and says when it was synced.</figcaption></figure>

## How do you see which app sent what?

Open **Requests** in the same **AI tools** tab.

Each row shows which AI tool sent a question or task to which agent, so Grok Bot's task for Juno shows there, and so does Muse's search if Muse is connected. Rows stay on your computer for 7 days after a request ends.

The relay reads a search and its results in passing, as plain text. A hand off is sealed to your computer's key while it waits.

Want Claude too? See [connect Claude Duet with Meta Muse](/blog/connect-claude-duet-with-meta-muse/), or [all three together](/blog/connect-claude-duet-grok-bot-and-meta-muse/). The [MCP guide](/blog/connect-munder-difflin-to-ai-with-mcp/) covers every app, and the [install guide](/blog/how-to-install-and-use-munder-difflin/) gets your office running.

In [Munder Difflin](https://harnessmd.com/download?src=connect-grok-bot-with-meta-muse&cta=end), the office agents run engines such as Claude Code, Codex or Grok on your own sign ins and subscriptions, so each app you connect reaches a whole team.

## Sources

- [Grok Bot: computer and apps](https://docs.grok.com/grok-bot/computer-and-apps.md), xAI, read 22 Dec 2026
- [Grok Bot: approvals and Auto-review](https://docs.grok.com/grok-bot/security/approvals-and-auto-review.md), xAI, read 22 Dec 2026
- [How Muse works with Connectors](https://www.meta.com/help/artificial-intelligence/1687253048996149/), Meta, read 22 Dec 2026
- [Munder Difflin pricing](https://harnessmd.com/pricing), read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/connect-grok-bot-with-meta-muse/motion.css"><script defer src="/blog/assets/media/connect-grok-bot-with-meta-muse/motion.js"></script>
