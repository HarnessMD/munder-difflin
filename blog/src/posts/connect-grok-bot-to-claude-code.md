---
title: "How to Connect Grok Bot to Claude Code"
description: "Send a bug report from Grok Bot to a Claude Code agent on your computer. Set up the connector, approve a hand off and ask for a failing test."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect grok bot to claude code"
secondaryKeywords: ["grok bot claude code", "grok bot mcp", "claude code remote control"]
tags: ["Guides", "MCP", "Claude Code", "Integrations"]
faq:
  - q: "Can I send a bug from Grok Bot to a running Claude Code terminal?"
    a: "The office sends the job to the agent you name. Use Claude Code Remote Control if you want the conversation already open in your terminal."
  - q: "Will Grok Bot ask before Claude Code changes a file?"
    a: "An Inbox approval covers the hand off. It does not give you a separate vote on every edit the agent makes."
  - q: "Do I paste my Anthropic key into the Grok Bot connector?"
    a: "Leave the optional headers blank. Sign in to Claude Code on your computer and to your office in the connector flow."
---

To connect Grok Bot to Claude Code, add `https://mcp.harnessmd.com/mcp` as a remote connector in Grok Bot. Sign in, allow work and name a [Munder Difflin](https://harnessmd.com/download?src=connect-grok-bot-to-claude-code&cta=intro) agent that runs Claude Code on your computer. The agent gets a task on your board and sends the result back to chat.

Update 22 Dec 2026: Grok Bot can share one office with other apps. See [Grok Bot with Meta Muse](/blog/connect-grok-bot-with-meta-muse/) and [Claude Duet, Grok Bot and Meta Muse together](/blog/connect-claude-duet-grok-bot-and-meta-muse/).

The app is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting Grok Bot needs a Pro licence, on trial or paid. The free monthly allowance excludes this connection.

## How do I set up the Claude Code agent?

Point a new agent at a copy of the project where it can run the existing tests.

1. Open a terminal in a clean copy of your project. Run `claude` and sign in with your own Claude account. A Pro subscription works. See [Anthropic’s quickstart](https://code.claude.com/docs/en/quickstart) for installation and other plans.
2. In the [desktop office](/blog/your-first-hour-with-munder-difflin/), open **Agents**, then **Add an agent**. Name the agent **Scout**. Give them the role of reproducing bugs and the goal of returning a failing test.
3. Set **Folder** to that project and **Provider** to **Claude Code**. Pick a model and press **Add agent**.

This leaves your open terminal conversation alone. If you already spent an hour narrowing down a bug there, keep that context. Type `/remote-control` in the session and continue from Claude on your phone. [Anthropic’s Remote Control](https://code.claude.com/docs/en/remote-control) requires an eligible subscription and rules out API keys. Use Scout when you want a separate investigation while you keep working.

<figure class="mg" data-scene="fork"><img src="/blog/assets/media/connect-grok-bot-to-claude-code/fork.png" width="1600" height="900" loading="lazy" decoding="async" alt="A yellow task travels to Scout while the original terminal stays open."><figcaption>Scout gets a separate task. Your terminal keeps its history.</figcaption></figure>

## Where do I paste the Grok Bot MCP address?

Open **Connect apps** in Grok Bot on desktop. If you see New Connector at grok.com/connectors, you want the [regular Grok instructions](/blog/connect-munder-difflin-to-grok/) instead.

1. At the bottom choose **Add a custom connector**. Enter **Munder Difflin** under **Name**.
2. Set **Type** to **Remote HTTPS** and **Server URL** to `https://mcp.harnessmd.com/mcp`. Leave the optional fields empty.
3. Choose **Add plugin**. Follow the sign in prompt with the account you use in the desktop office. Send a fresh message asking for office status.

The address speaks the Model Context Protocol (MCP). The office sign in metadata, checked on 19 Dec 2026, lists a registration address for apps. [Grok Bot supports automatic registration](https://docs.x.ai/grok-bot/mcp.md), so you can leave Client ID blank. If the form refuses to save, check your team’s connector policy with an admin. [xAI’s setup guide](https://docs.x.ai/grok-bot/computer-and-apps.md) explains that restriction.

If you only need the output of a test you already know how to run, Grok Bot can ask to run the command on your computer directly. Look in **Settings**, **Computer** and keep **Ask every time** selected to see the command first. That saves creating an agent for a single line.

## Why does office search work while Scout stays idle?

That usually means the connector has permission to search alone. A new office gives connected apps **Search and read**. In **Integrations**, open **AI tools**. Under **What AI tools may do**, choose **Read and hand off work**. Switch on **Ask me before each hand off** if you want to review each request in the Inbox. It starts off.

Grok Bot also checks risky connector calls by default. You can add rules under **Settings**, **General**, **Auto-review**, as [xAI explains](https://docs.x.ai/grok-bot/security/approvals-and-auto-review.md). That review can let a call through without asking you. Keep the Inbox switch on if you want the final say.

<figure class="mg" data-scene="inbox"><img src="/blog/assets/media/connect-grok-bot-to-claude-code/inbox.png" width="1600" height="900" loading="lazy" decoding="async" alt="A yellow envelope slides into an Inbox tray for approval."><figcaption>Turn on the Inbox switch to review each hand off.</figcaption></figure>

## What should I send with a bug report?

Give Scout one input and the exact output you expected. Suppose your checkout drops the first zero from a postal code. Send this to Grok Bot.

> Hand this to Scout in my Munder Difflin office. In the checkout project, reproduce the postal code bug. Enter 02139 and check that the saved value still reads 02139. Add one test only. Run it and return the test path, command, expected value and actual value. Leave production files alone. Do not commit.

<figure class="mg" data-scene="zero"><img src="/blog/assets/media/connect-grok-bot-to-claude-code/zero.png" width="1600" height="900" loading="lazy" decoding="async" alt="A magnifier moves over the first digit of the expected postal code."><figcaption>Check the saved text, including its first character.</figcaption></figure>

A useful reply distinguishes a failed assertion from a broken setup. If the runner reports a missing package, you still have no evidence about the zero. Ask Scout for the first error and the setup command documented in the project. If the test passes, ask which boundary it covered. A form can preserve the zero while the database quietly eats it.

Keep the computer awake for the run. With it off, work waits up to seven days or can go to a Cloud Office on Max. Make sure the project is available wherever you send it.

Use a made up order. The relay can read searches and their results in passing. The [office connection guide](/blog/connect-munder-difflin-to-ai-with-mcp/) covers what crosses it. Compare [MCP connectors](../mcp-connectors/) if you also want to look up the original issue in another app.

<link rel="stylesheet" href="/blog/assets/media/connect-grok-bot-to-claude-code/motion.css"><script defer src="/blog/assets/media/connect-grok-bot-to-claude-code/motion.js"></script>
