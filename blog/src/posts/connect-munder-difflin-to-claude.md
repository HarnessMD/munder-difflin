---
title: "How to Connect Munder Difflin to Claude With MCP"
seoTitle: "Connect Munder Difflin to Claude: Custom Connector Steps"
description: "Connect Munder Difflin to Claude as a custom connector: paste the MCP address, sign in with your Munder Difflin account, then ask for your office status."
date: 2026-12-02
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to claude"
secondaryKeywords: ["claude custom connector", "claude mcp connector", "add mcp server to claude", "claude remote mcp server", "munder difflin claude connector"]
tags: ["Guides", "MCP", "Claude", "Integrations", "Getting Started"]
faq:
  - q: "Can I connect Munder Difflin to Claude on the Free plan?"
    a: "Claude's help page says custom connectors work on Free, Pro, Max, Ultra, Team and Enterprise, and Free users are limited to one. If you live in the EEA, Switzerland or the UK, use Claude Team or Enterprise for business. On the Munder Difflin side you need Pro."
  - q: "Which email do I use to sign in?"
    a: "Stay signed in to Claude with your own Claude account. On the harnessmd.com page that opens, sign in with your Munder Difflin account. The two emails do not need to match."
  - q: "Why did Claude show Error Starting Authentication?"
    a: "First check whether the browser that opened is signed in to Claude. In the browser where you use Claude, open Customize, Connectors, Munder Difflin, and click Connect."
  - q: "Can Claude start work in my office?"
    a: "Only if you allow it. A new install starts on Search and read. Pick Read and hand off work in Integrations, AI tools, and Claude can hand a task to the agent it names. Turn on Ask me before each hand off to approve each one in the Inbox first."
  - q: "Is Munder Difflin in the Claude directory?"
    a: "Not yet. The app says \"Find us in the Claude and ChatGPT directories, once listed.\" Until then, add it as a custom connector with the steps on this page."
---

To connect Munder Difflin to Claude, open Claude in your browser, go to Customize, Connectors, add a custom connector with the address `https://mcp.harnessmd.com/mcp`, and sign in with your Munder Difflin account when the sign in page opens. Then ask Claude "What is my Munder Difflin office status?" Checked 30 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. MCP is an open standard that lets an AI app use outside tools and data; [what an MCP server is](/blog/what-is-an-mcp-server/) explains it in more depth. Once connected, Claude can search what your office knows and, if you allow it, hand work to your agents. The [overview of all four AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/) shows how this fits together.

This is the address you paste:

```text
https://mcp.harnessmd.com/mcp
```

## What do you need before you start?

You need four things in place before the first click.

* **Munder Difflin Pro**, with the app open and signed in. Without it, the AI tools tab says "No address yet. This computer needs Pro and a sign in first."
* **A Claude plan with custom connectors.** [Claude's help page](https://support.claude.com/en/articles/11175166) says custom connectors using remote MCP "are available on Claude, Cowork, and Claude Desktop for users on Free, Pro, Max, Ultra, Team, and Enterprise plans. Free users are limited to one custom connector." For business if you live in the EEA, Switzerland or the UK, use Team or Enterprise: Anthropic's consumer terms there ([EEA and Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf), [UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf)) rule out business use of the personal plans.
* **One browser where you are signed in to Claude.** Do every step below in that browser.
* **No other Munder Difflin account signed in there.** If harnessmd.com is signed in as a different Munder Difflin account in that browser, sign out of it first.

## Which account goes where?

Two accounts take part, and their emails do not need to match.

* **In Claude:** your own Claude account, any email, on a plan that allows custom connectors.
* **On the harnessmd.com sign in page that opens:** your Munder Difflin account, the same one your app is signed in to.

The Munder Difflin account picks which office answers, so it has to be the one on your computer.

## How do you add Munder Difflin to Claude?

Press one button in our app, or add it by hand. Both need the browser where you are signed in to Claude, not the desktop app.

**With the button:** in Munder Difflin, open **Integrations**, then the **AI tools** tab. Under **Connect your AI**, choose **Add to Claude**. Claude opens with the name and address filled in. Check them, click **"Continue"** and go on with step 4.

**By hand:** these are the steps from [Claude's help page](https://support.claude.com/en/articles/11175166) and [its docs](https://claude.com/docs/connectors/custom/add-unlisted.md) for a personal plan.

1. In your signed in browser, go to **Customize > Connectors**.
2. Click **"+ Add"**, then **"Add custom connector"**.
3. Paste the address above, and enter a name such as Munder Difflin if Claude asks for one. Click **"Continue"**.
4. Check the name, and keep the sign in settings Claude marks as detected. Add no key and no extra header: the app says "No key or token is ever pasted."
5. If the dialog shows **"Continue"** again, click it. Then click **"Add"**.
6. If the connector shows **"Connect"**, click it. The harnessmd.com sign in page opens. Sign in with your Munder Difflin account.
7. In a chat, click the **"+"** button at the lower left, then **"Connectors"**, and turn Munder Difflin on for that conversation.

The button uses an install link that [Claude's connector docs](https://claude.com/docs/connectors/building/directory-vs-custom.md) describe. Nothing is added before you confirm. It also works from here: [Add Munder Difflin to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Munder%20Difflin&connectorUrl=https%3A%2F%2Fmcp.harnessmd.com%2Fmcp).

**On Team and Enterprise**, only Owners and Primary Owners can add it (on Enterprise, also people with a custom role that includes Manage access to Libraries). The Owner goes to **Organization settings > Connectors**, clicks **"Add"**, hovers over **"Custom"**, selects **"Web"**, and enters the address. They click **"Continue"** if shown, check the name and detected sign in settings, then click **"Add"**. Each member then opens **Customize > Connectors**, finds the connector (it usually has a **"Custom"** label) and clicks **"Connect"**.

Munder Difflin isn't in Claude's directory yet. The app says "Find us in the Claude and ChatGPT directories, once listed."

## What can Claude do in your office?

Claude can do only what you allow in the app. In Munder Difflin, open **Integrations**, then the **AI tools** tab, and find **What AI tools may do**. It covers every AI tool you connect, and the app offers four choices:

* **Nothing:** "Nothing reaches this office from an AI tool."
* **Search and read:** "They can search what your office knows and see its status. They cannot start work."
* **Read and hand off work:** "They can search, and hand a task to the agent they name. Each hand off becomes a task on your board."
* **Manage settings:** all of that, plus changes to how the office is set up. "You approve each settings change in the Inbox."

A new install starts on **Search and read**, so pick **Read and hand off work** to send work from Claude. A switch, **Ask me before each hand off**, then appears, and it starts off: "Off: a hand off goes straight to the agent the AI tool names. Turn this on to approve each one in the Inbox first." Turn it on and "Each hand off, message and temp waits in the Inbox until you approve it."

The board is where your agents pick up that work. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance does not cover connecting an AI app: it needs a Pro licence, on trial or paid, your own or your team's.

## How do you check it worked?

Ask Claude "What is my Munder Difflin office status?" The answer reports your plan. If Claude does not use Munder Difflin, turn it on for the chat under **"+"**, then **"Connectors"**, and ask again.

When your computer is off, your cloud copy answers instead, if you turned it on. The app says: "Every answer says which one answered and when it was synced."

## What if Claude shows Error Starting Authentication?

Check which browser opened. If you started in Claude Desktop, try again in the browser where you are signed in to Claude.

To fix it, open that signed in browser, go to **Customize > Connectors**, select Munder Difflin and click **"Connect"**. Sign in with your Munder Difflin account. The connector lives in your Claude account, so once it works in the browser you can use it in [the other Claude apps](/blog/claude-mobile-connectors/) too: Claude's page says the connection comes from Anthropic's cloud "across every Claude client, including claude.ai, Claude Desktop, Cowork, and the mobile apps."

## Where to go next

New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/). Use another AI app too? The same address works in [ChatGPT](/blog/connect-munder-difflin-to-chatgpt/), [Grok](/blog/connect-munder-difflin-to-grok/) and [Gemini](/blog/connect-munder-difflin-to-gemini/).
