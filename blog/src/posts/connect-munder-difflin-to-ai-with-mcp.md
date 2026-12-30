---
title: "Connect Your AI to Your Munder Difflin Office With MCP"
seoTitle: "Munder Difflin MCP: Connect Claude, ChatGPT, Grok, Gemini"
description: "Connect Claude, ChatGPT, Grok or Gemini to your Munder Difflin office with one MCP address: where to add it, which plan you need, and who answers."
date: 2026-12-02
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin mcp"
secondaryKeywords: ["connect munder difflin to ai", "munder difflin claude chatgpt", "remote mcp server for ai office", "munder difflin ai tools"]
tags: ["Guides", "MCP", "Integrations", "Getting Started"]
faq:
  - q: "What is the Munder Difflin MCP address?"
    a: "It is https://mcp.harnessmd.com/mcp. Paste it into Claude, ChatGPT, Grok or Gemini, then sign in with your Munder Difflin account."
  - q: "Do I need Munder Difflin Pro?"
    a: "Yes. Without it, the AI tools tab says \"No address yet. This computer needs Pro and a sign in first.\" Max adds your Cloud Office."
  - q: "Does my AI app see everything in my office?"
    a: "It sees what you allow. A new install starts on Search and read: it can search your office and see its status. In Integrations, AI tools, choose \"Nothing\" to block access or \"Read and hand off work\" to allow tasks. \"Manage settings\" also allows tasks, and you approve each settings change in the Inbox."
  - q: "Does it work when my computer is off?"
    a: "Search does if you turned on the cloud copy: it answers and says when it was synced. Hand offs wait up to 7 days for your computer, or on Max can go to your Cloud Office."
  - q: "Which email do I sign in with?"
    a: "Your own account in the AI app, any email. On the harnessmd.com page, your Munder Difflin account, the same one as your app. The emails do not need to match."
---

To connect your AI to your Munder Difflin office, add the MCP address `https://mcp.harnessmd.com/mcp` as a custom connector in Claude, ChatGPT, Grok or Gemini, and sign in with your Munder Difflin account. Your AI app can then search what your office knows and, if you allow it, hand work to your agents. Checked 30 Dec 2026.

Update 22 Dec 2026: one office can take several AI apps at once. See [how to connect Grok Bot with Meta Muse](/blog/connect-grok-bot-with-meta-muse/), [Claude Duet with Meta Muse](/blog/connect-claude-duet-with-meta-muse/), [Claude Duet with Grok Bot](/blog/connect-claude-duet-with-grok-bot/) and [all three together](/blog/connect-claude-duet-grok-bot-and-meta-muse/).

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. MCP is an open standard that lets an AI app use outside tools and data; [what an MCP server is](/blog/what-is-an-mcp-server/) explains it. One address serves every AI app:

```text
https://mcp.harnessmd.com/mcp
```

## What does connecting your AI give you?

It gives you three things.

1. **Your office memory, and your own cloud copy of it if you turned that on.** Your AI can search agent memory, reports and Knowledge Graph documents. The app shows when your copy last synced.
2. **Your favourite AI reaches it.** Claude, ChatGPT, Grok or Gemini adds your office as a connector, and you ask it questions in the chat you already use.
3. **You send work to your office on your computer.** If you allow it, your AI can give an agent a task. It goes on your board and the result comes back to the chat.

The board is the same one your agents work from. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance does not cover connecting an AI app: it needs a Pro licence, on trial or paid, your own or your team's.

## Where do you add it in each AI app?

Each AI app has its own screen and its own plan rules. These come from each vendor's help page, read 30 Dec 2026.

| AI app | Where you add it | Plan the vendor says you need | Guide |
| --- | --- | --- | --- |
| Claude | **Add to Claude** in our app, or Customize > Connectors in a browser | Free, Pro, Max, Ultra, Team and Enterprise; Free allows one custom connector. For business in the EEA, Switzerland or the UK, use Team or Enterprise ([Claude](https://support.claude.com/en/articles/11175166)) | [Claude guide](/blog/connect-munder-difflin-to-claude/) |
| ChatGPT | Plugins, [on the web only](/blog/chatgpt-mobile-mcp/) | Business, Enterprise and Edu; the page does not name Free, Go, Plus or Pro ([OpenAI](https://help.openai.com/en/articles/12584461)) | [ChatGPT guide](/blog/connect-munder-difflin-to-chatgpt/) |
| Grok | grok.com/connectors, New Connector, Custom | "all Grok users"; on Business and Enterprise an admin adds it first ([Grok](https://docs.grok.com/grok/connectors.md)) | [Grok guide](/blog/connect-munder-difflin-to-grok/) |
| Gemini | gemini.google.com, Settings, Connected Apps | No paid plan named; a personal account, 18 or over, in the US, in English, with History on ([Google](https://support.google.com/gemini/answer/17209137)) | [Gemini guide](/blog/connect-munder-difflin-to-gemini/) |

On a phone, start with the guide for [Claude](/blog/claude-mobile-connectors/), [Gemini](/blog/gemini-custom-apps-on-your-phone/) or [Grok Bot](/blog/connect-munder-difflin-to-grok-bot/). Work in Claude Code, Codex or VS Code? That is one click, which [the app can add for you](/blog/munder-difflin-mcp-server/). If you use Meta Muse, see [how to connect Muse to your office](/blog/connect-munder-difflin-to-meta-muse/) with a private custom connector.

## Which account goes where?

Two accounts take part, and their emails do not need to match.

* **In the AI app:** your own Claude, ChatGPT, Grok or Google account, any email.
* **On the harnessmd.com sign in page that opens:** your Munder Difflin account, the same one your app is signed in to.

The Munder Difflin account picks which office answers. Do the whole flow in one browser where you are signed in to the AI app, and sign out of harnessmd.com first if it is signed in as a different Munder Difflin account.

## What can your AI do in your office?

Your AI can do only what you allow. In Munder Difflin, open **Integrations**, then the **AI tools** tab, and find **What AI tools may do**. It covers every AI tool you connect, and the app offers four choices:

* **Nothing:** "Nothing reaches this office from an AI tool."
* **Search and read:** "They can search what your office knows and see its status. They cannot start work."
* **Read and hand off work:** "They can search, and hand a task to the agent they name. Each hand off becomes a task on your board."
* **Manage settings:** all of that, plus changes to how the office is set up. "You approve each settings change in the Inbox."

A new install starts on **Search and read**, so pick **Read and hand off work** to send work. A switch, **Ask me before each hand off**, then appears, and it starts off: "Off: a hand off goes straight to the agent the AI tool names. Turn this on to approve each one in the Inbox first." Turn it on and "Each hand off, message and temp waits in the Inbox until you approve it."

## Who answers: your computer or the cloud copy?

Your computer answers when it is on, and your cloud copy, if you turned it on, answers when it is off. The app says of your computer: "Searches run here, on everything your agents know right now." Of both: "Every answer says which one answered and when it was synced."

Hand offs go to your computer. If it is off, the app says "they wait up to 7 days, then expire. On Max an AI tool can send them to your Cloud Office instead."

## What does the relay see?

The relay sees your searches and their results. The app says it plainly: "The relay reads a search and its results in passing, because the AI tool needs them as plain text. A hand off is sealed to this computer's key while it waits. Results are kept 7 days."

So a question you ask and the answer it gets pass through the relay as readable text. The relay stores no searches or search results. Waiting tasks are sealed to your computer or Cloud Office. The relay keeps task results for 7 days after the task ends. Your computer keeps its own list of requests from the last 7 days under **Requests** in the same tab.

## What do Pro and Max add?

You need Pro to connect at all. The app puts the plans in one line: "Pro: search and hand offs to this computer. Max adds your Cloud Office." The plans are on the [pricing page](https://munderdiffl.in/pricing.html), and the [0.6.0 launch post](/blog/munder-difflin-0-6-0/) covers everything new in this release.

The [Cloud Office](/blog/munder-difflin-cloud-office/) is a computer of your own in the cloud that, as [harnessmd.com](https://harnessmd.com/pricing) puts it, "keeps your agents working while yours is off". On Max, hand offs from your AI app can go there.

## Why are the steps manual?

A custom connection works without a directory listing. The app says "Find us in the Claude and ChatGPT directories, once listed." Until then you add the address yourself, as each guide shows. For Claude, one button in our app fills it in.

To check any of them worked, ask your AI "What is my Munder Difflin office status?" New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).
