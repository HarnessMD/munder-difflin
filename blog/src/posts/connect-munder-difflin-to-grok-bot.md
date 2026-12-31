---
title: "How Do You Connect Munder Difflin to Grok Bot?"
seoTitle: "Connect Munder Difflin to Grok Bot: Two Ways, Step by Step"
description: "Connect Munder Difflin to Grok Bot: add one address in the desktop app or ask a Bot to do it, then run your first search and your first hand off."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to grok bot"
secondaryKeywords: ["grok bot mcp", "grok mcp", "grok bot custom connector", "add mcp server to grok bot", "grok bot connect apps"]
tags: ["Guides", "MCP", "Grok Bot", "Integrations"]
faq:
  - q: "Is Grok Bot the same as Grok on grok.com?"
    a: "No. The Grok Bot FAQ, read 30 Dec 2026, calls them two different apps. In Grok on the web you add a custom connector at grok.com/connectors. In Grok Bot you use Connect apps in the desktop app, or ask a Bot."
  - q: "Can I use the connection on my phone?"
    a: "Yes. The Grok Bot docs say apps belong to your account, not the device, so a connection made on your computer works in the phone app too. The form for a custom connector is described for the desktop app."
  - q: "Which Munder Difflin plan do I need?"
    a: "Pro, on trial or paid. Max and a Teams seat include Pro. The free monthly allowance doesn't cover connecting an AI app. Max adds hand offs to your Cloud Office."
  - q: "Can Grok Bot start work without asking me?"
    a: "Yes. Grok Bot can work on its own. In Munder Difflin, Search and read is the default. With Read and hand off work, a task can go straight to your agent. To approve each hand off yourself, turn on Ask me before each hand off. It is off at the start, and the yes is given in our app on your computer."
  - q: "How do I disconnect Grok Bot from my office?"
    a: "Open the app under Connect apps in Grok Bot and choose Remove. To stop every AI tool at once, open Integrations, AI tools in Munder Difflin and set What AI tools may do to Nothing."
---

To connect Munder Difflin to Grok Bot, open **Connect apps** in the Grok Bot desktop app, choose **Add a custom connector**, paste our address and sign in with your Munder Difflin account. Or ask a Bot to add it. Your Bots can then search your office and, if you allow it, hand work to your agents. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=connect-munder-difflin-to-grok-bot&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Grok Bot isn't Grok on grok.com: its [FAQ](https://docs.grok.com/grok-bot/faq) calls them two different apps. If your screen says New Connector, you're in Grok, and you need [this guide](/blog/connect-munder-difflin-to-grok/).

## What do you need before you connect Munder Difflin to Grok Bot?

You need three things.

* **Munder Difflin with Pro**, on trial or paid, open and signed in. Max and a Teams seat include Pro. The free monthly allowance doesn't cover this connection.
* **The Grok Bot desktop app**, signed in to an account that includes Grok Bot.
* **On a team:** a policy that allows the address. If your admin's MCP policy blocks a server, Grok Bot can't save it.

It's a custom connector (MCP) you add yourself. The maker of Grok Bot doesn't offer, check or endorse it.

```text
https://mcp.harnessmd.com/mcp
```

## How do you add the address to Grok Bot?

Fill in the form yourself, or ask a Bot. The [Grok Bot docs](https://docs.grok.com/grok-bot/computer-and-apps#connect-an-app) describe both.

**Way 1: you fill it in**, in the desktop app.

1. Open **Connect apps** from the sidebar and choose **Add a custom connector** at the bottom.
2. Enter Munder Difflin as **Name** and pick **Remote HTTPS** as **Type**.
3. Paste the address into **Server URL**. Leave **HTTP headers** and **Client ID** empty.
4. Choose **Add plugin**.
5. When Grok Bot asks you to **Authorize** or **Authenticate**, your browser opens. Sign in with the Munder Difflin account your office uses. You have about 10 minutes.
6. Check that Munder Difflin is under **Installed**. **Added** alone doesn't mean you're signed in.

**Way 2: you ask a Bot.** A Bot can add a server by its URL. Send this, then open **Connect apps** and select Munder Difflin. If it needs a sign in, choose **Authenticate** (**Authorize** on the phone).

```text
Add a remote MCP server to my account.
Name: Munder Difflin
URL: https://mcp.harnessmd.com/mcp
It uses OAuth. Tell me when you add it. I'll sign in myself.
Don't use it for anything yet.
```

Never paste a password or key into the chat. If the sign in doesn't finish on a phone, do it on your computer. The connection then works on the phone too, because apps belong to your account, not the device.

<figure class="mg" data-scene="housenumber"><img src="/blog/assets/media/connect-munder-difflin-to-grok-bot/housenumber.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two equal mint doors in a sunny wall. At the left one, labelled you fill it in, a person on a ladder screws on a sign. At the right one, labelled you ask a Bot, a Bot with a spirit level hangs the same sign while a person points from a deck chair. Both signs read mcp.harnessmd.com/mcp, and both doors open on the same office. Tapping the scene plays it again."><figcaption>Two ways, one address, the same office behind it.</figcaption></figure>

## How do you run the first search and the first hand off?

Start with a question that shows it works. In a new message, type **@**, attach Munder Difflin and ask: "What is my Munder Difflin office status?" The answer says whether your computer is online and [what this connection may do](https://munderdiffl.in/connect). Then search:

```text
Search my Munder Difflin office for ___.
Tell me what we decided, when, and where it's written.
If you find nothing, say so. Don't start any work.
```

A hand off needs one change in our app. Open **Integrations**, then the **AI tools** tab. Under **What AI tools may do**, the start is **Search and read**. Pick **Read and hand off work**. It covers every AI tool you connect. Then send:

```text
Hand this to ___ (agent) in my Munder Difflin office.
Read the files in ___ and write a one page summary with sources.
Mark anything missing as unknown.
Contact nobody. Don't change or delete anything.
```

Grok Bot works on its own cloud computer, your agents with the files on yours. The hand off becomes a task on your board. Ask the Bot for the result later: its [MCP page](https://docs.grok.com/grok-bot/mcp) lists events from a server as not yet supported. For a coding task, see [Grok Bot with Claude Code](/blog/connect-grok-bot-to-claude-code/).

## Whose approval counts, Grok Bot's or ours?

Both: they are two separate switches. One decides whether the Bot may make the call, the other whether work may start in your office.

| | **Auto-review** | **Ask me before each hand off** |
| --- | --- | --- |
| Where | Grok Bot | Munder Difflin |
| At the start | On | Off |
| What it does | A model checks risky actions and lets them run, asks you or blocks them | Every hand off, message and temp waits in the **Inbox** |
| Where you say yes | In the Grok Bot chat, on computer or phone | In our app on your computer |

So a yes on your phone doesn't open our Inbox. Grok Bot also has **Ask first** rules. One [docs page](https://docs.grok.com/grok-bot/approvals-security-and-privacy) says they always stop a matching action, the [admin page](https://docs.grok.com/grok-bot/security/approvals-and-auto-review) says they "aren't a hard block". For a firm stop, turn on ours.

<figure class="mg" data-scene="bernard"><img src="/blog/assets/media/connect-munder-difflin-to-grok-bot/bernard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Parcels with legs walk to an office door past two friendly dogs. A small terrier, labelled Auto-review, sniffs at each one, lets two go on and stops the third until a person lifts a thumb. A huge St Bernard asleep on the doormat, labelled Ask me before each hand off, stops them all until the person says yes in its ear. Tapping the scene plays it again."><figcaption>Auto-review lets some calls through by itself. Turn on Ask me before each hand off to approve each task yourself.</figcaption></figure>

## Which of your Bots can reach your office?

All of them: you connect one app, and every Bot can use it, say the docs. A teammate's Team Bot asks before it uses your accounts.

<figure class="mg" data-scene="afteryou"><img src="/blog/assets/media/connect-munder-difflin-to-grok-bot/afteryou.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person politely holds the glass door of an office open for one Bot, labelled you connect one app. A second Bot follows, then one with a ladder, one with a potted palm and one on roller skates, in a row labelled every Bot can use it. The arm of the person grows longer, and a bird sits down on it. Tapping the scene plays it again."><figcaption>You connect once, and the whole row walks in.</figcaption></figure>

## What if it doesn't work?

Find what you see:

| What you see | Why | What to do |
| --- | --- | --- |
| **Needs auth** or **Disconnected** | Added, not signed in | Open the app, choose **Authenticate** (**Authorize** on the phone) |
| **Disabled by team admin** | Team policy | Ask your admin |
| The sign in page is gone | Closed or too late | Use **Reconnect** if shown, **Reopen** on a waiting card or **Retry** if sign in failed |
| It searches but can't hand off | **Search and read** is set | Change it in our app |
| No result yet | It may be running, waiting for you or waiting for your computer | Look under **Requests** in the **AI tools** tab. Don't send it twice |

With your computer off, a search goes to your private cloud copy, if you turned it on. A hand off waits up to 7 days, then expires. On Max it can go to your Cloud Office instead.

## What stays private?

Questions, answers and results do leave your computer.

* **Our server** passes searches and answers on as plain text and doesn't store them. A hand off is sealed while it waits. Its result is kept until 7 days after it ends.
* **Grok Bot** keeps chats on its maker's servers until they are deleted, says its [data page](https://docs.grok.com/grok-bot/security/data-and-privacy).

Next: [Grok Bot with Meta Muse](/blog/connect-grok-bot-with-meta-muse/), [every AI app we connect to](/blog/connect-munder-difflin-to-ai-with-mcp/) or [all guides](/blog/topics/guides/). [Munder Difflin](https://harnessmd.com/download?src=connect-munder-difflin-to-grok-bot&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

Read 30 Dec 2026:

* Grok Bot docs: [computer and apps](https://docs.grok.com/grok-bot/computer-and-apps), [approvals](https://docs.grok.com/grok-bot/security/approvals-and-auto-review), [FAQ](https://docs.grok.com/grok-bot/faq), [data and privacy](https://docs.grok.com/grok-bot/security/data-and-privacy)
* Munder Difflin: [Office Connect](https://munderdiffl.in/connect)

<link rel="stylesheet" href="/blog/assets/media/connect-munder-difflin-to-grok-bot/motion.css"><script defer src="/blog/assets/media/connect-munder-difflin-to-grok-bot/motion.js"></script>
