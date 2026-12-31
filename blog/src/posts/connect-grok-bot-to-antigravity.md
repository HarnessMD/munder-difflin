---
title: "How to Connect Grok Bot to Antigravity"
description: "Ask Grok Bot to send a page review to a Google Antigravity agent on your computer. Choose the right connector, approve the job and check quota."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect grok bot to antigravity"
secondaryKeywords: ["google antigravity grok bot", "grok bot custom connector", "antigravity cli quota"]
tags: ["Guides", "MCP", "Antigravity", "Integrations"]
faq:
  - q: "Should I put the office address in Antigravity’s MCP settings?"
    a: "For a request that starts in Grok Bot, add the address there. Antigravity runs the agent that receives the review."
  - q: "Can I close my Antigravity editor during a review?"
    a: "The agent uses the command line tool and the files you saved. Keep the computer and your office running."
  - q: "Will switching models give me a fresh Antigravity allowance?"
    a: "Models in one quota group draw on the same limits. Check the group in `/usage` before switching."
---

Connect Grok Bot to Antigravity by adding the [Munder Difflin](https://harnessmd.com/download?src=connect-grok-bot-to-antigravity&cta=intro) office address as a remote connector in Grok Bot. Pick Antigravity for an agent on your computer. Once you allow hand offs, ask the Bot to send that agent a review and bring the findings back to chat.

Munder Difflin is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting an AI app takes a Pro licence on trial or paid. The free monthly allowance does not include this connection.

## Where does the server address go?

Paste it into Grok Bot on desktop. Leave the server list in Antigravity alone.

1. Open **Connect apps** and select **Add a custom connector** at the bottom.
2. Use **Munder Difflin** for **Name**, **Remote HTTPS** for **Type** and `https://mcp.harnessmd.com/mcp` for **Server URL**. Skip the optional headers and Client ID.
3. Press **Add plugin**. Sign in to the account you use for your [desktop office](/blog/how-to-install-and-use-munder-difflin/). Ask Grok Bot for office status in the next message.

If the connector won’t save, [xAI’s guide](https://docs.x.ai/grok-bot/computer-and-apps.md) points to team policy as one possible cause. Ask the admin if your team allows that server. If your screen says New Connector, check whether you opened [Grok on the web](/blog/connect-munder-difflin-to-grok/) instead.

<figure class="mg" data-scene="plug"><img src="/blog/assets/media/connect-grok-bot-to-antigravity/plug.png" width="1600" height="900" loading="lazy" decoding="async" alt="A yellow plug moves toward the Remote HTTPS socket in Grok Bot."><figcaption>Grok Bot calls the office. Iris runs Antigravity.</figcaption></figure>

## Which part of Antigravity runs the review?

The agent uses Google’s command line tool, `agy`. Install it from [Google’s setup guide](https://antigravity.google/docs/cli), check `agy --version` in a terminal and run `agy`. The [command line guide](https://github.com/google-antigravity/antigravity-cli) says the tool checks your system keyring first. If there is no active session, sign in with your Google account. Review the folder before you trust it.

Make a folder called `launch` with two files. Save the approved offer in `brief.md` and a copy of the proposed page in `index.html`. Save your editor changes too. An unsaved tab makes a remarkably effective hiding place for a typo.

In **Agents**, choose **Add an agent**. Name the reviewer **Iris**. Set **Folder** to `launch` and **Provider** to **Antigravity**. Give Iris the role of checking published claims against approved copy. Set the goal to a list of discrepancies with evidence. Choose a model and press **Add agent**.

The review lands on your office board. Grok Bot cannot take over an open Antigravity session through this connector. To keep working in that exact terminal from a phone, run `/remote-control` there and follow [Google’s Remote Control instructions](https://antigravity.google/docs/remote-control/). The interactive connection ends when the session exits. Use Iris when a second opinion would help.

## How do I see the job before Iris starts?

Turn on **Ask me before each hand off** in the office. You’ll find it under **Integrations**, **AI tools**, **What AI tools may do** once you change **Search and read** to **Read and hand off work**. Search is the starting permission and the switch starts off. With it on, check the Inbox for the request.

Grok Bot’s [Auto-review](https://docs.x.ai/grok-bot/security/approvals-and-auto-review.md) checks risky calls by default. It can pass a request without asking. Set personal rules under **Settings**, **General**, **Auto-review**. If all you need is a local file listing, the Bot can request a command directly under **Settings**, **Computer**, with **Ask every time** selected.

<figure class="mg" data-scene="review"><img src="/blog/assets/media/connect-grok-bot-to-antigravity/review.png" width="1600" height="900" loading="lazy" decoding="async" alt="A request card tilts between Grok Bot review and the optional Inbox check."><figcaption>The Inbox gives you a separate decision on the hand off.</figcaption></figure>

## What does a useful review request look like?

Ask for the source of each correction so you can check it before changing copy. Send this in Grok Bot.

> Ask Iris in my Munder Difflin office to compare `index.html` with `brief.md`. Check the offer deadline, eligible regions and button text. For each conflict give me the HTML line number, the exact words on the page and the approved wording. Mark missing details as unknown. Leave both files untouched and publish nothing.

If the brief says “through Friday” and the banner says “ends Thursday”, expect both quotes. If neither gives a time zone, leave that question for the person who approved the offer.

<figure class="mg" data-scene="dates"><img src="/blog/assets/media/connect-grok-bot-to-antigravity/dates.png" width="1600" height="900" loading="lazy" decoding="async" alt="Two calendar pages show different days as a pointer moves between them."><figcaption>Quote each deadline before deciding which line to edit.</figcaption></figure>

## Why did the review stop after sign in?

Check the agent’s allowance with `/usage` in Antigravity. [Google’s quota guide](https://antigravity.google/docs/cli/commands/usage/), checked on 19 Dec 2026, says models in a group share limits over five hours and a week. A successful office search tells you nothing about the quota left for a review.

If you still have quota, check the folder path in the request. Ask Iris for the names of the two files before sending the review again. A missing file calls for a new copy, even if your allowance is full.

Keep your computer on. When it is off, hand offs wait up to seven days. Max can send work to the Cloud Office if you have the files there.

The relay can read searches and their results in passing. See [how office search works](/blog/connect-munder-difflin-to-ai-with-mcp/) before asking about an unpublished offer. The [MCP connectors guide](../mcp-connectors/) explains which side of a connection gets the address.

<link rel="stylesheet" href="/blog/assets/media/connect-grok-bot-to-antigravity/motion.css"><script defer src="/blog/assets/media/connect-grok-bot-to-antigravity/motion.js"></script>
