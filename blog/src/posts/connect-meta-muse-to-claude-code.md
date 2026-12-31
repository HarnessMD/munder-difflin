---
title: "How to Connect Meta Muse to Claude Code"
description: "Ask Meta Muse for a custom connector to reach a Claude Code agent on your computer. See when to use Remote Control for an open session instead."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect meta muse to claude code"
secondaryKeywords: ["meta muse mcp", "muse custom connector", "claude code remote control"]
tags: ["Guides", "MCP", "Claude Code", "Integrations"]
faq:
  - q: "Can Muse pick up my Claude Code conversation halfway through?"
    a: "The office receives a new task. Use Remote Control from the original session to keep its conversation."
  - q: "Will Claude Pro cover the Muse connection?"
    a: "Claude Pro covers Claude Code access. Connecting an AI app to the office also requires a Munder Difflin Pro licence, on trial or paid."
  - q: "Where can I stop Muse from sending a second review?"
    a: "Switch the office to Search and read under AI tools. To remove the connection in Muse, open Settings and then Connectors."
---

To connect Meta Muse to Claude Code, ask Muse to create a custom connector for your office’s Model Context Protocol (MCP) address. If Muse accepts the address and completes sign in, you can send a task to a Claude Code agent on your computer. Meta doesn’t confirm this particular connection.

Update 22 Dec 2026: Muse can share one office with other apps. See [Claude Duet with Meta Muse](/blog/connect-claude-duet-with-meta-muse/) and [Grok Bot with Meta Muse](/blog/connect-grok-bot-with-meta-muse/).

[Munder Difflin](https://harnessmd.com/download?src=connect-meta-muse-to-claude-code&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting Muse needs a Munder Difflin Pro licence, on trial or paid. The free monthly allowance doesn’t cover it.

## How do you set up the review?

Start with a named reviewer who can read the project you want checked.

1. Sign in to [Claude Code](/blog/how-to-use-claude-code/) on your computer with your own Claude account, for example on Claude Pro. In Munder Difflin, press **Add an agent**, name them Rowan and choose Claude Code as their engine. Give them the project folder.
2. In Muse chat, ask “Create a custom connector called Munder Difflin. Can you use this remote MCP address?” Paste the address below with the question.
3. Follow the prompts. If the office sign in opens, use the Munder Difflin account from your desktop. Check the office name before giving access.

```text
https://mcp.harnessmd.com/mcp
```

[Meta’s connector guide](https://www.meta.com/help/artificial-intelligence/1687253048996149/), read 19 Dec 2026, puts listed services in **Settings**, under **Connectors**. For a missing service, Meta says to ask Muse to create one. It doesn’t document a field for an MCP address. The wording may differ. If Muse can’t use the address, send the review straight to Rowan in the office.

## Do you need the session you left open?

Use [Claude Code Remote Control](https://code.claude.com/docs/en/remote-control) if the conversation in your terminal already contains the failing test, the proposed fix and ten minutes of discussion about it.

Run `/remote-control` in that session and open the link in Claude on your phone or in a browser. Anthropic’s instructions, checked 19 Dec 2026, require a supported subscription. An API key won’t work for Remote Control.

Muse sends Rowan a fresh task through the office. It can’t join that open terminal session. That’s useful when you want a second opinion from someone who hasn’t just spent ten minutes defending the fix.

Before the review, ask Rowan in the [desktop office](/blog/how-to-install-and-use-munder-difflin/) to report the current branch and the latest commit. Compare both with your terminal. If the fix exists only as an unsaved edit, save it and make sure Rowan can see the change. Two copies of the same project can tell very different stories.

<figure class="mg" data-scene="fork"><img src="/blog/assets/media/connect-meta-muse-to-claude-code/fork.png" width="1600" height="800" loading="lazy" decoding="async" alt="An arrow splits between a running session and a new task for Rowan."><figcaption>Keep the discussion in Claude with Remote Control, or give Rowan a fresh brief through Muse.</figcaption></figure>

## What should Muse ask Rowan to check?

Ask for a specific failure case the reviewer can trace through the files. Suppose you’ve changed how a shop handles a second click on the payment button.

> Use Munder Difflin to hand this to Rowan. Read the checkout changes in the current branch. If a buyer clicks Pay twice before the first reply comes back, can both requests create orders? Cite the file and line where the second request stops, or explain what’s missing. Don’t edit files or submit a payment. Bring the answer back here.

Before you send it, open **Integrations**, then **AI tools**. Under **What AI tools may do**, change **Search and read**, the starting setting, to **Read and hand off work**. Turn on **Ask me before each hand off**. It starts off. With it on, read the request in your Inbox before you approve it.

<figure class="mg" data-scene="clicks"><img src="/blog/assets/media/connect-meta-muse-to-claude-code/clicks.png" width="1600" height="800" loading="lazy" decoding="async" alt="Two payment attempts approach a check for the same order ID."><figcaption>Ask Rowan to follow both clicks all the way to the order record. A second request can arrive before the first reply.</figcaption></figure>

Look for a task on your board and the answer in Muse. A disabled button explains what the browser does. It still leaves a question for Rowan. What happens if two requests reach the server anyway? Ask for the test that covers that case.

## Why can Muse find a report but start no review?

A search can succeed while the office still blocks new tasks. Check the [office permissions](/blog/connect-munder-difflin-to-ai-with-mcp/) and the Inbox first. Then check whether Rowan’s computer is on. A local hand off waits up to seven days while it’s off. On Max you can send work to the Cloud Office instead. The [pricing page](https://harnessmd.com/pricing), checked 19 Dec 2026, calls it “a computer of your own that keeps your agents working while yours is off”.

<figure class="mg" data-scene="inbox"><img src="/blog/assets/media/connect-meta-muse-to-claude-code/inbox.png" width="1600" height="800" loading="lazy" decoding="async" alt="A review envelope drops into an Inbox, then moves toward Rowan after approval."><figcaption>With approval on, look in the Inbox before you ask Rowan to start again.</figcaption></figure>

Muse has its own approval choices in Settings. Meta says Muse asks before many important actions by default and that Meta doesn’t review custom connectors. Don’t assume Muse will ask about every task. The office relay can read a search and its results in passing. Keep customer details out of the example.

For a different chat app, compare [MCP connectors](../mcp-connectors/).

<link rel="stylesheet" href="/blog/assets/media/connect-meta-muse-to-claude-code/motion.css"><script defer src="/blog/assets/media/connect-meta-muse-to-claude-code/motion.js"></script>
