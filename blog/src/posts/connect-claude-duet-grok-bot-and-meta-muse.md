---
title: "How to Connect Claude Duet, Grok Bot and Meta Muse Together"
seoTitle: "Connect Claude Duet, Grok Bot and Meta Muse Together"
description: "Claude Duet, Grok Bot and Meta Muse can share one Munder Difflin office if Muse accepts it. Setup for all three, one permission setting, who sent what."
date: 2026-12-22
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect claude duet grok bot meta muse"
secondaryKeywords: ["claude duet grok bot meta muse", "one mcp server for three ai apps", "meta muse custom connector", "grok bot custom connector", "claude duet connectors"]
tags: ["Guides", "MCP", "Integrations", "Claude Duet", "Grok Bot", "Meta Muse"]
faq:
  - q: "Do Claude Duet, Grok Bot and Meta Muse talk to each other?"
    a: "No. Each adds the same Munder Difflin office address, Muse only if it accepts it. The office agents, memory and board are what they share."
  - q: "Does Meta Muse definitely work with the office?"
    a: "Meta doesn't document a field for an MCP address. Ask Muse to create a custom connector. If it can't, use Duet, Grok Bot or the office directly."
  - q: "Can I give each app different permissions in the office?"
    a: "The office has one setting, What AI tools may do, and it covers every connected AI tool. Each app also has its own approval settings."
  - q: "How long does the office keep the Requests list?"
    a: "Each request stays on your computer for 7 days after it ends, then it is deleted. Tasks are also cards on your board."
---

Claude Duet, Grok Bot and Meta Muse don't connect to each other. Each one adds the same Munder Difflin office address as a custom connector, and the office's agents, memory and board become the shared ground. One app hands off work and another finds the result. Muse is the uncertain one of the three. Checked 22 Dec 2026.

[Munder Difflin](https://harnessmd.com/download?src=connect-claude-duet-grok-bot-and-meta-muse&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting an AI app needs a Pro licence, on trial or paid, and the free monthly allowance doesn't cover it.

## What do the three apps share?

They share one office address and the office behind it.

```text
https://mcp.harnessmd.com/mcp
```

Each app signs in once with your Munder Difflin account, and no key or token is pasted. The office agents run on their own sign ins, for example Claude Code on your Claude plan or Codex on your ChatGPT plan, so whichever app sends a task, the same team does the work.

## How do you set up all three?

Do each app once, in any order.

**Claude Duet**, through Claude:

1. In a browser, open your Claude connectors page, click **+ Add**, then **Add custom connector**.
2. Paste the address, click **Continue**, sign in with your Munder Difflin account and click **Add**.
3. Open Duet. [Anthropic says](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) the connectors you set up in Claude "are there from your first message."

**Grok Bot**, in the desktop app:

1. Open **Connect apps** and choose **Add a custom connector** at the bottom.
2. Enter **Munder Difflin** as **Name**, **Remote HTTPS** as **Type** and the address as **Server URL**.
3. Choose **Add plugin** and sign in. [xAI says](https://docs.grok.com/grok-bot/computer-and-apps.md) a team admin's MCP policy can block the save.

**Meta Muse**:

1. Ask Muse: "Create a custom connector called Munder Difflin for this remote MCP address." Paste the address.
2. If Muse accepts the address, follow its prompts and sign in with your Munder Difflin account.
3. If it can't, leave Muse on its listed connectors and use the other two apps or the office directly.

[Meta's connector help](https://www.meta.com/help/artificial-intelligence/1687253048996149/), read 22 Dec 2026, says you can ask Muse to create a custom connector, but it doesn't document a field for an MCP address. Meta also says it doesn't review custom connectors, "so grant access with caution".

Plans, read 22 Dec 2026: Duet runs on Claude Pro, Max, Ultra and Team in supported countries. For Grok Bot, see [Grok Bot pricing](/blog/grok-bot-pricing/). Ask each app "What is my Munder Difflin office status?" to check it.

<figure class="mg" data-scene="trio"><img src="/blog/assets/media/connect-claude-duet-grok-bot-and-meta-muse/trio.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Claude Duet, Grok Bot and Meta Muse cards each draw a line to one office labelled mcp.harnessmd.com/mcp. The Claude Duet and Grok Bot lines are solid; the Muse line stays dashed with a question mark."><figcaption>Three apps, one address. The Muse line depends on whether Muse accepts it.</figcaption></figure>

## Who does what in a real week?

Each app takes the part that suits where you are. Lena runs a small community theatre and owes the trustees a quarterly update by Friday. Their office has two agents: Pip runs Codex on Lena's ChatGPT plan, and Sol runs Claude Code on Lena's Claude plan.

On Monday, at their desk, Lena asks Grok Bot to hand Pip the box office exports: "Total ticket sales by show for the quarter, compare them with last quarter, and save a table. Don't email anyone."

On Wednesday, between rehearsals, Lena asks Claude Duet to search the office for Pip's table, then hand Sol the draft: two pages for the trustees, using those totals, with a short note on the winter show. Duet "checks with you before it acts on your behalf," as [Anthropic's launch post](https://claude.com/resources/articles/claude-duet) puts it.

On Thursday night, on their phone, Lena asks Muse: "Search my Munder Difflin office for Sol's trustee update. What ticket total did it use?" If Muse accepts the connector, it reads the answer from the office. If not, Lena opens the board.

<figure class="mg" data-scene="week"><img src="/blog/assets/media/connect-claude-duet-grok-bot-and-meta-muse/week.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A card moves across the board from Monday to Thursday: Grok Bot to Pip, then Claude Duet to Sol, then a dashed search marked with a question mark reaches from Meta Muse toward the trustee update."><figcaption>Three apps, two agents, one board. Each app picks up where the last left off.</figcaption></figure>

## Can one setting control all three apps?

Yes, the office has one permission setting, and it covers every connected AI tool. Open **Integrations**, then the **AI tools** tab, then **What AI tools may do**:

- **Nothing**: "Nothing reaches this office from an AI tool."
- **Search and read**, the default: "They cannot start work."
- **Read and hand off work**: "Each hand off becomes a task on your board."
- **Manage settings**: settings changes too. "You approve each settings change in the Inbox."

The third choice is enough for Lena. **Ask me before each hand off** starts off. Turn it on and each hand off waits in the Inbox until Lena approves it, whichever app sent it.

Each app keeps its own checks too. Grok Bot's [Auto-review](https://docs.grok.com/grok-bot/security/approvals-and-auto-review.md) is on by default and covers connector calls. Meta says Muse won't take many important actions without your approval by default, and you can change that in its Settings.

## How do you see which app sent what?

Read the **Requests** list on the same AI tools tab. It shows the questions and tasks AI tools sent in the last 7 days and what went back. Each row names the AI tool that sent it and the agent it went to, so Lena can find the Monday task for Pip and the Wednesday task for Sol. Each request is deleted from Lena's computer 7 days after it ends.

<figure class="mg" data-scene="ledger"><img src="/blog/assets/media/connect-claude-duet-grok-bot-and-meta-muse/ledger.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two rows slide into a Requests list under a note that says last 7 days. Each row starts with the AI tool that sent it and ends with the agent it went to: to Pip, then to Sol."><figcaption>The Requests list names the sender and the agent for every row.</figcaption></figure>

## What does the relay see?

It sees searches and their results as they pass. The app says: "The relay reads a search and its results in passing, because the AI tool needs them as plain text. A hand off is sealed to this computer's key while it waits." So Lena keeps names of ticket buyers out of their Muse question.

If Lena's computer is off, the cloud copy answers searches, if Lena turned it on, and says when it was synced. Hand offs wait up to 7 days, then expire. On Max an AI tool can send them to the [Cloud Office](/blog/munder-difflin-cloud-office/) instead.

The office agents in [Munder Difflin](https://harnessmd.com/download?src=connect-claude-duet-grok-bot-and-meta-muse&cta=end) run engines such as Claude Code, Codex or Grok on your own sign ins and subscriptions, so each app you connect reaches a whole team. For two apps at a time, see [Claude Duet with Grok Bot](/blog/connect-claude-duet-with-grok-bot/), [Grok Bot with Meta Muse](/blog/connect-grok-bot-with-meta-muse/) and [Claude Duet with Meta Muse](/blog/connect-claude-duet-with-meta-muse/). The [MCP guide](/blog/connect-munder-difflin-to-ai-with-mcp/) covers the office, and [installing Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) comes first.

## Sources

- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), Anthropic, read 22 Dec 2026
- [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet), Anthropic, read 22 Dec 2026
- [Grok Bot computer and apps](https://docs.grok.com/grok-bot/computer-and-apps.md), xAI, read 22 Dec 2026
- [Grok Bot approvals and Auto-review](https://docs.grok.com/grok-bot/security/approvals-and-auto-review.md), xAI, read 22 Dec 2026
- [How Muse works with Connectors](https://www.meta.com/help/artificial-intelligence/1687253048996149/), Meta, read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/connect-claude-duet-grok-bot-and-meta-muse/motion.css"><script defer src="/blog/assets/media/connect-claude-duet-grok-bot-and-meta-muse/motion.js"></script>
