---
title: "How to Connect Munder Difflin to Grok With MCP"
seoTitle: "Connect Munder Difflin to Grok: Custom MCP Connector"
description: "Connect Munder Difflin to Grok: add a custom connector at grok.com/connectors with the MCP address, then sign in with your Munder Difflin account."
date: 2026-12-02
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to grok"
secondaryKeywords: ["grok custom connector", "grok mcp connector", "add mcp server to grok", "grok custom mcp server", "munder difflin grok"]
tags: ["Guides", "MCP", "Grok", "Integrations", "Getting Started"]
faq:
  - q: "Which Grok plans can add a custom connector?"
    a: "Grok's docs say connectors are available to all Grok users. On Grok Business and Enterprise, a team admin must add the connector in the cloud console first."
  - q: "Which email do I use to sign in?"
    a: "Stay signed in to Grok with your own Grok account. On the harnessmd.com page that opens, sign in with your Munder Difflin account. The emails do not need to match."
  - q: "How do I make Grok use Munder Difflin?"
    a: "Ask about your Munder Difflin office by name. Grok can use a connector automatically when your question relates to that service."
  - q: "Can Grok send work to my agents?"
    a: "Yes, if you choose \"Read and hand off work\" or \"Manage settings\" in Integrations, AI tools. A new install starts on Search and read, and a hand off goes straight to the agent unless you turn on Ask me before each hand off."
  - q: "Is there a link that fills in the connector for me?"
    a: "Use the manual setup Grok documents. At grok.com/connectors, choose New Connector, then Custom and paste the address."
---

To connect Munder Difflin to Grok, go to [grok.com/connectors](https://grok.com/connectors), click New Connector, select Custom, enter the address `https://mcp.harnessmd.com/mcp`, and sign in with your Munder Difflin account when the sign in page opens. Then ask Grok "What is my Munder Difflin office status?" Checked 30 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. MCP is an open standard that lets an AI app use outside tools and data; [what an MCP server is](/blog/what-is-an-mcp-server/) explains it. Once connected, Grok can search what your office knows and, if you allow it, hand work to your agents. The [overview of all four AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/) compares them.

This is the address you paste:

```text
https://mcp.harnessmd.com/mcp
```

## What do you need before you start?

You need four things in place before the first click.

* **Munder Difflin Pro**, with the app open and signed in. Without it, the AI tools tab says "No address yet. This computer needs Pro and a sign in first."
* **A Grok account.** [Grok's connectors page](https://docs.grok.com/grok/connectors.md), read 30 Dec 2026, says "Connectors are available to all Grok users". On Grok Business and Enterprise, "a team admin must first provision a connector in the cloud console before it is available to members of the organization."
* **One browser where you are signed in to Grok.** Do every step below in that browser.
* **No other Munder Difflin account signed in there.** If harnessmd.com is signed in as a different Munder Difflin account in that browser, sign out of it first.

## Which account goes where?

Two accounts take part, and their emails do not need to match.

* **In Grok:** your own Grok account, any email.
* **On the harnessmd.com sign in page that opens:** your Munder Difflin account, the same one your app is signed in to.

The Munder Difflin account picks which office answers, so it has to be the one on your computer.

## How do you add Munder Difflin to Grok?

Add it as a custom MCP connector on grok.com. These are the steps from Grok's docs:

1. In your signed in browser, go to [grok.com/connectors](https://grok.com/connectors).
2. Click **New Connector**, then select **Custom**.
3. Enter the MCP server URL (the address above) and complete any required authentication. Here that means the harnessmd.com sign in page: sign in with your Munder Difflin account. The app says "No key or token is ever pasted."

Grok's page says Grok "will discover the tools your MCP server exposes and make them available in conversations, just like the built-in and catalog connectors." For those connectors, the same page says Grok "can use the connector's tools automatically whenever your questions relate to that service." The docs name no menu or @ step for it, so name Munder Difflin in your question.

**On Grok Business and Enterprise**, an admin adds it first. [Grok's connector management page](https://docs.grok.com/grok/connector-management.md) gives these steps: log in to the cloud console at [console.x.ai](https://console.x.ai), select your team, go to **Grok Business → Connectors**, click **+ Add Connector**, select **Other**, enter the MCP server URL, and complete any required authentication. Adding connectors "requires **Team Read-Write** permissions." Team members then connect their own accounts on grok.com/connectors.

The app names directory listings only for Claude and ChatGPT ("Find us in the Claude and ChatGPT directories, once listed."), so on Grok these manual steps are the path.

## What can Grok do in your office?

Grok can do only what you allow in the app. In Munder Difflin, open **Integrations**, then the **AI tools** tab, and find **What AI tools may do**. It covers every AI tool you connect, and the app offers four choices:

* **Nothing:** "Nothing reaches this office from an AI tool."
* **Search and read:** "They can search what your office knows and see its status. They cannot start work."
* **Read and hand off work:** "They can search, and hand a task to the agent they name. Each hand off becomes a task on your board."
* **Manage settings:** all of that, plus changes to how the office is set up. "You approve each settings change in the Inbox."

A new install starts on **Search and read**, so pick **Read and hand off work** to send work from Grok. A switch, **Ask me before each hand off**, then appears, and it starts off: "Off: a hand off goes straight to the agent the AI tool names. Turn this on to approve each one in the Inbox first." Turn it on and "Each hand off, message and temp waits in the Inbox until you approve it."

The board is where your agents pick up that work. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance does not cover connecting an AI app: it needs a Pro licence, on trial or paid, your own or your team's.

## Who answers when Grok asks?

Your computer answers when it is on, and your cloud copy, if you turned it on, answers when it is off. The app puts it this way: "This computer, when it is on" and "Your cloud copy, when it is off". It adds that "Every answer says which one answered and when it was synced."

Hand offs go to your computer. If it is off, the app says "they wait up to 7 days, then expire. On Max an AI tool can send them to your Cloud Office instead."

## How do you check it worked?

Ask Grok "What is my Munder Difflin office status?" The answer reports your plan.

If nothing comes back, check three things: the connector shows on grok.com/connectors, you did every step in one browser signed in to Grok, and you signed in on harnessmd.com with the same Munder Difflin account as your app. On Business or Enterprise, also check that your admin added it first.

## Where to go next

New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/). The same address works in [Claude](/blog/connect-munder-difflin-to-claude/), [ChatGPT](/blog/connect-munder-difflin-to-chatgpt/) and [Gemini](/blog/connect-munder-difflin-to-gemini/).
