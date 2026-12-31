---
title: "How to Connect Meta Muse to Your Munder Difflin Office Over MCP"
seoTitle: "Connect Munder Difflin to Meta Muse Over MCP"
description: "Connect Munder Difflin to Meta Muse with a private custom connector: the address, what you need first, the steps, the 20 tools and how approvals work."
date: 2026-12-27
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to meta muse"
secondaryKeywords: ["meta muse mcp", "meta muse custom connector", "add mcp server to meta muse"]
tags: ["Guides", "MCP", "Meta Muse", "founders"]
faq:
  - q: "Is Munder Difflin an official Muse connector?"
    a: "No. It is a private custom connector that you add yourself with the address on this page. Meta's help page, read 26 Dec 2026, says Meta doesn't review custom connectors."
  - q: "Do I need a paid Munder Difflin plan?"
    a: "You need a Pro licence, on trial or paid, your own or your team's. The free monthly allowance does not cover connecting an AI app."
  - q: "Can Muse start work without asking me?"
    a: "Yes. In Munder Difflin, \"Read and hand off work\" and \"Manage settings\" both allow hand offs. The default choice \"Search and read\" blocks new work. Turn on \"Ask me before each hand off\" to approve each one in the Inbox. It starts off."
  - q: "What happens if my computer is off?"
    a: "A hand off waits for your computer for up to 7 days, then expires. On Max it can go to your Cloud Office instead."
  - q: "Can Muse change my office settings?"
    a: "Only if you choose \"Manage settings\" and approve the change. Six of the 20 tools change the office, such as its schedules, and the connector's instructions say each change waits for your yes in the app's Inbox."
  - q: "How do I disconnect Muse from my office?"
    a: "In Muse, open Settings, then Connectors. Meta's help page, read 26 Dec 2026, says disconnecting stops the exchange of data, but information Muse already used might remain in its memories and your conversation history."
---

If you're a founder or solo operator who already uses Muse, you can connect Munder Difflin to Meta Muse yourself. Ask Muse to create a custom connector for `https://mcp.harnessmd.com/mcp`. If Muse accepts it, sign in with your Munder Difflin account. Once you allow hand offs, Muse can pass work to agents on your own computer. Checked 26 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=connect-munder-difflin-to-meta-muse&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

This is a private custom connector that you add yourself. It isn't a Meta listing. The [MCP](/blog/what-is-an-mcp-server/) address to paste:

```text
https://mcp.harnessmd.com/mcp
```

## What do you need first?

You need a Pro licence from us and a working Muse.

* **Munder Difflin Pro, on trial or paid**, with the app open and signed in. Pro is not open source, and the free allowance doesn't cover connecting an AI app.
* **A Muse account.** [Meta's business post](https://about.fb.com/news/2026/09/introducing-muse-small-business/), dated 29 Sep 2026, says Muse "supports custom connectors" and is "free for most of what people need", with subscription plans for more.
* **Muse where Meta offers it.** Meta names iOS, Android, muse.ai and WhatsApp for the [EU](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/) (7 Dec 2026), and iOS and WhatsApp for [India](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) (15 Dec 2026). Both posts give 18 as the age. More places are in our [Meta Muse guide](/blog/what-is-meta-muse/).

Before you pay for more, ask your Muse if it can create one on your plan and device.

## How do you add the connector in Muse?

You ask Muse to create it. [Meta's help page](https://www.meta.com/help/superintelligence/1687253048996149/), read 26 Dec 2026, says you can ask for a Custom Connector if a service isn't in its list, and Muse "will guide you through the process".

1. In Munder Difflin, open **Integrations**, then **AI tools**. Under **What AI tools may do**, pick **Read and hand off work**. It starts on **Search and read**, which can't start work.
2. In Muse, paste this:

   ```text
   Create a custom connector called Munder Difflin.
   It is a remote MCP server at https://mcp.harnessmd.com/mcp
   and it uses OAuth sign in.
   ```

3. Follow Muse's prompts. If Muse accepts the address, sign in on the harnessmd.com page with the same Munder Difflin account as your app. Meta says setup "can involve retrieving API information from the service". For this one, our app says "No key or token is ever pasted."

Meta "doesn't review custom connectors or how they use your information", so decide with care. Our overview says [what our relay can read](/blog/connect-munder-difflin-to-ai-with-mcp/).

## What can Muse do in your office?

Only what you allow in our app: on **Search and read** it can't start work. The connector has 20 tools, as a connected AI app listed them on 26 Dec 2026.

| Group | Tools | What Muse can do |
| --- | --- | --- |
| Look things up | `office_status`, `list_agents`, `search_knowledge`, `read_board`, `read_card`, `get_result`, `list_schedules`, `list_webhooks`, `read_settings` | See your agents and the board, search what they know, read a result |
| Start or steer work | `hand_off`, `message_agent`, `start_temp`, `answer_question`, `cancel_hand_off` | Give an agent a task or a note, start a short lived agent, pass on your answer, stop a job |
| Change the office | `change_schedule`, `change_webhook`, `set_answering`, `hire_agent`, `set_sleep_timer`, `compact_agent` | With **Manage settings**, request a change for you to approve in the Inbox |

The connector's instructions say these tools never touch budgets or payments, never read or pass on keys or secrets, and never delete your data.

## What does one hand off look like?

Muse can research a job, write a short brief and hand it to an agent you name. It becomes a card on the board, and Muse can read the result back from there.

A real request: on 26 December 2026 at 10:38 UTC, the founder of Munder Difflin used their Muse app to ask their office for the logo, screenshots, colours and fonts for a video. The request became a card, and a first result was written on it at 10:56 UTC for the caller to read back.

<figure class="mg" data-scene="loop"><img src="/blog/assets/media/connect-munder-difflin-to-meta-muse/loop.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A sheet labelled a request slides out of a phone labelled Muse while a wall clock reads 10:38 UTC. It lands on a corkboard, labelled a card on the board. An agent works below it. The clock turns to 10:56 UTC, the card flips over, labelled result on the card, and a dotted line runs back to the phone, labelled Muse reads it back. Tapping the scene plays it again."><figcaption>With the result on the card, Muse reads it back.</figcaption></figure>

A brief to copy:

```text
Hand this to [agent name] in my Munder Difflin office.
Job: one sentence.
What I know: facts and links.
Done means: what I can open.
Leave alone: what not to touch.
```

## How do you approve each hand off?

Turn on **Ask me before each hand off**, which appears with **Read and hand off work** or **Manage settings**. It starts off. Once on, each hand off waits in the Inbox.

<figure class="mg" data-scene="approve"><img src="/blog/assets/media/connect-munder-difflin-to-meta-muse/approve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A conveyor belt runs from a phone marked Muse to an agent's desk under a switch labelled Ask me before each hand off. With the label off: straight to the agent, an envelope rides past. The switch flips to on: waits for your yes. A tray labelled Inbox drops in, the next envelope stops until a person stamps it, and one more then waits in the tray. Tapping the scene plays it again."><figcaption>Off: straight to the agent. On: waits for your yes.</figcaption></figure>

Agents can pause too. Earlier on 26 December 2026, the founder's Muse app sent a brief for this series. The agent marked the card blocked and asked the founder in the app, because it was not certain who had sent it. Writing started only after they confirmed.

Meta's help page says Muse won't take "many important actions" without your approval by default, and you can change when it asks in Settings.

## What if no answer comes back?

Read the card first, and don't send the same job again. Each hand off becomes its own task on the board, so a job sent twice can be done twice. Ask Muse: "Read the card for my last hand off."

<figure class="mg" data-scene="twice"><img src="/blog/assets/media/connect-munder-difflin-to-meta-muse/twice.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A phone marked Muse blinks, labelled no answer yet. In the middle, two cards hang on the board and two agents build the same paper tower, labelled sent twice, done twice. That half fades to grey. On the right, in green, a magnifying glass slides over a single card marked doing and one agent finishes one tower, labelled read the card first. Tapping the scene plays it again."><figcaption>No answer yet? Read the card first. Sent twice, done twice.</figcaption></figure>

* **Doing:** an agent has it. Wait.
* **Blocked:** the agent may have a question. Give Muse your answer to pass on.
* **No card:** look in the Inbox, and check that your computer is on. A hand off waits up to 7 days, then expires.

## When should Muse do it itself?

Let Muse do it when the job is short and nobody must find it later: a look up, a calendar change, one email. Hand over the part that needs a file or program Muse can't reach, a second check by another agent, or a record on the board. That's our view, not Meta's.

## How do you check it worked?

Ask Muse "What is my Munder Difflin office status?" The answer covers whether your computer is online and what this connection may do. Then hand off one small task and look for its card.

If Muse can search but not start work, the app may still be on **Search and read**. If nothing answers, check that the app is open and signed in to the same account.

[Munder Difflin](https://harnessmd.com/download?src=connect-munder-difflin-to-meta-muse&cta=end) runs engines such as Claude Code and Codex as a team on your own computer, on subscriptions you already pay for. See also [Meta Muse to Claude Code](/blog/connect-meta-muse-to-claude-code/) and [all guides](/blog/topics/guides/).

## More in this series

* [What Is Meta Muse? An AI Agent With Its Own Computer](/blog/what-is-meta-muse/)

## Sources

* Meta, [How Muse works with Connectors](https://www.meta.com/help/superintelligence/1687253048996149/), read 26 Dec 2026
* Meta newsroom, [Muse for Small Business](https://about.fb.com/news/2026/09/introducing-muse-small-business/), [Muse in the EU](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/) and [Muse in India](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/), read 26 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/connect-munder-difflin-to-meta-muse/motion.css"><script defer src="/blog/assets/media/connect-munder-difflin-to-meta-muse/motion.js"></script>
