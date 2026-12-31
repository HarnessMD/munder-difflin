---
title: "How to Connect Claude Duet With Grok Bot"
seoTitle: "Connect Claude Duet With Grok Bot Through One Office"
description: "Claude Duet and Grok Bot don't talk to each other. Add one Munder Difflin office to both, and work one starts the other can find."
date: 2026-12-22
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect claude duet with grok bot"
secondaryKeywords: ["claude duet grok bot", "claude duet custom connector", "grok bot custom connector", "claude duet mcp", "grok bot mcp"]
tags: ["Guides", "MCP", "Integrations", "Claude Duet", "Grok Bot"]
faq:
  - q: "Can Claude Duet and Grok Bot message each other?"
    a: "No. Each one connects to your Munder Difflin office. One hands a task to an office agent, and the other searches the office for the result."
  - q: "Where do I add the office for Claude Duet?"
    a: "In Claude, as a custom connector. Anthropic says the connectors you set up in Claude are there in Duet from your first message."
  - q: "Can I add the Grok Bot connector on my phone?"
    a: "xAI documents custom connectors in the Grok Bot desktop app. Add it there with Add a custom connector."
  - q: "What do I need on the Munder Difflin side?"
    a: "As of 22 Dec 2026, a Pro licence, on trial or paid. Both apps add the same office address and sign in once with the same Munder Difflin account."
  - q: "How do I know which app started a task?"
    a: "Open Integrations, then AI tools, and read the Requests list. Each row names the AI tool and the agent it sent the task to."
---

Claude Duet and Grok Bot don't connect to each other directly. Add your Munder Difflin office address as a custom connector in Claude and in Grok Bot, sign in to the same office from both, and they share its agents, memory and board. Work one app starts, the other can find. Checked 22 Dec 2026.

[Munder Difflin](https://harnessmd.com/download?src=connect-claude-duet-with-grok-bot&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting an AI app needs a Pro licence, on trial or paid, and the free monthly allowance doesn't cover it.

## How do Claude Duet and Grok Bot share work?

They share an office, not a line between them. Grok Bot hands a task to an office agent, the task becomes a card on your board, and Claude Duet later searches the office and reads the result. It works the other way round too. Both apps use the same address:

```text
https://mcp.harnessmd.com/mcp
```

Each app signs in once with your Munder Difflin account. No key or token is pasted. The email on your Claude or xAI account doesn't need to match it.

## How do you add the office to Claude Duet?

You add it to Claude, and Duet picks it up from there.

1. In a browser, open your Claude connectors page, click **+ Add**, then **Add custom connector**.
2. Paste the address and click **Continue**. Check the name, sign in with your Munder Difflin account and click **Add**.
3. On Team, an Owner adds it under **Organization settings**, **Connectors**, **Add**, **Custom**, **Web**.

[Anthropic's Duet guide](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), read 22 Dec 2026, says "the memory, skills, and connectors you've set up in Claude are there from your first message." It doesn't name custom connectors. Duet is on Pro, Max, Ultra and Team in supported countries, not Free, and on Team it also has to be on for your organization, which an owner controls. Our [Claude guide](/blog/connect-munder-difflin-to-claude/) has every screen.

## How do you add the office to Grok Bot?

Use [the Grok Bot desktop app](/blog/connect-munder-difflin-to-grok-bot/), where xAI documents custom connectors.

1. Open **Connect apps** and choose **Add a custom connector** at the bottom.
2. Enter **Munder Difflin** as **Name**, pick **Remote HTTPS** as **Type** and paste the address into **Server URL**. The **HTTP headers** and **Client ID** fields are optional.
3. Choose **Add plugin**, then sign in with the same Munder Difflin account.

[xAI's guide](https://docs.grok.com/grok-bot/computer-and-apps.md), read 22 Dec 2026, says that if your team admin's MCP policy blocks the server, it can't be saved. For plans, see [Grok Bot pricing](/blog/grok-bot-pricing/). Grok on the web is a different screen with its own [Grok guide](/blog/connect-munder-difflin-to-grok/).

In each app, ask "What is my Munder Difflin office status?" to check it worked.

<figure class="mg" data-scene="converge"><img src="/blog/assets/media/connect-claude-duet-with-grok-bot/converge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A Claude card and a Grok Bot card each send a line to one office labelled mcp.harnessmd.com/mcp, and both lines light up together."><figcaption>Two apps, one address. Neither app connects to the other.</figcaption></figure>

## What does a real handover look like?

It looks like one app starting a job in the evening and the other picking it up the next morning. Amara writes funding applications for a small charity. In the office, an agent named Ines runs Claude Code on Amara's own Claude plan. Ines's folder holds the funder's guidance and the current draft.

At their desk on Monday evening, Amara asks Grok Bot:

> Use Munder Difflin to hand this to Ines. Compare the draft application with the funder's guidance. List every question the draft doesn't answer, quote the guidance line, and flag any section over its word limit. Don't contact the funder.

The hand off becomes a card on Amara's board and Ines works on it. On Tuesday morning, on the train, Amara opens Duet on their phone:

> Search my Munder Difflin office for Ines's gap list on the funding application. Which three gaps will take longest to fix?

Duet reads the answer from the office. Every answer says whether Amara's computer or the cloud copy answered, and when it was synced. If Amara wants Ines to rewrite the budget section next, they can ask Duet to hand that off too. Anthropic's [Duet launch post](https://claude.com/resources/articles/claude-duet) says it "checks with you before it acts on your behalf."

<figure class="mg" data-scene="overnight"><img src="/blog/assets/media/connect-claude-duet-with-grok-bot/overnight.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A Monday card from Grok Bot drops onto the board for Ines, the sky outside turns to morning, and a Tuesday search from Claude Duet pulls the gap list back out."><figcaption>Grok Bot starts the job. Duet finds the result the next morning.</figcaption></figure>

## Who approves what each app sends?

You do, with one office setting that covers both apps. In Munder Difflin, open **Integrations**, then **AI tools**, then **What AI tools may do**. **Search and read** is the default: "They cannot start work." Pick **Read and hand off work** so either app can send a task.

**Ask me before each hand off** starts off. Turn it on and each hand off waits in your Inbox until you approve it. Each app also has its own check. Grok Bot's [Auto-review](https://docs.grok.com/grok-bot/security/approvals-and-auto-review.md) is on by default and covers connector calls, and members can turn it off. Members add their own rules under **Settings**, **General**, **Auto-review**. That check runs inside Grok Bot. The Inbox is yours, in the office.

<figure class="mg" data-scene="approve"><img src="/blog/assets/media/connect-claude-duet-with-grok-bot/approve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A switch labelled Ask me before each hand off flips on, and a task card stops in the Inbox until a tick sends it to Ines."><figcaption>One switch in the office holds hand offs from both apps.</figcaption></figure>

## How do you see which app sent what?

The **Requests** list on the same AI tools tab shows it. It holds the questions and tasks AI tools sent in the last 7 days, and what went back. Each row names the AI tool that sent it and the agent it went to. Tasks are also cards on the board.

If Amara's computer is off, searches still work from the cloud copy, if Amara turned it on. Hand offs wait up to 7 days, then expire. On Max an AI tool can send them to the [Cloud Office](/blog/munder-difflin-cloud-office/) instead. The relay reads a search and its results in passing, so keep donor names out of the questions you send.

The office agents in [Munder Difflin](https://harnessmd.com/download?src=connect-claude-duet-with-grok-bot&cta=end) run engines such as Claude Code, Codex or Grok on your own sign ins and subscriptions, so each app you connect reaches a whole team. The [MCP guide](/blog/connect-munder-difflin-to-ai-with-mcp/) covers the office side, [installing Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) takes a few minutes, and [connecting all three apps](/blog/connect-claude-duet-grok-bot-and-meta-muse/) adds Meta Muse.

## Sources

- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), Anthropic, read 22 Dec 2026
- [Claude custom connectors](https://support.claude.com/en/articles/11175166), Anthropic, read 22 Dec 2026
- [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet), Anthropic, read 22 Dec 2026
- [Grok Bot computer and apps](https://docs.grok.com/grok-bot/computer-and-apps.md), xAI, read 22 Dec 2026
- [Grok Bot approvals and Auto-review](https://docs.grok.com/grok-bot/security/approvals-and-auto-review.md), xAI, read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/connect-claude-duet-with-grok-bot/motion.css"><script defer src="/blog/assets/media/connect-claude-duet-with-grok-bot/motion.js"></script>
