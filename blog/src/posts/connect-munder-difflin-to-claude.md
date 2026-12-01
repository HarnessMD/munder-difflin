---
title: "How to Connect Munder Difflin to Claude With MCP"
seoTitle: "Connect Munder Difflin to Claude: Custom Connector Steps"
description: "Connect Munder Difflin to Claude as a custom connector: paste the MCP address, sign in with your Munder Difflin account, then ask for your office status."
date: 2026-12-02
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to claude"
secondaryKeywords: ["claude custom connector", "claude mcp connector", "add mcp server to claude", "claude remote mcp server", "munder difflin claude connector"]
tags: ["Guides", "MCP", "Claude", "Integrations", "Getting Started"]
faq:
  - q: "Can I connect Munder Difflin to Claude on the Free plan?"
    a: "Claude's help page says custom connectors work on Free, Pro, Max, Ultra, Team and Enterprise, and Free users are limited to one. On the Munder Difflin side you need Pro."
  - q: "Which email do I use to sign in?"
    a: "Stay signed in to Claude with your own Claude account. On the harnessmd.com page that opens, sign in with your Munder Difflin account. The two emails do not need to match."
  - q: "Why did Claude show Error Starting Authentication?"
    a: "It happens when the sign in opens in a browser that is not signed in to Claude. In the browser where you use Claude, open Customize, Connectors, Munder Difflin, and click Connect."
  - q: "Can Claude start work in my office?"
    a: "Only if you allow it. A new install starts on Search only. Pick Search and hand off work in Integrations, AI tools, and Claude can hand a task to the agent it names. Turn on Ask me before each hand off to approve each one in the Inbox first."
  - q: "Is Munder Difflin in the Claude directory?"
    a: "Not yet. The app says \"Find us in the Claude and ChatGPT directories, once listed.\" Until then, add it as a custom connector with the steps on this page."
---

To connect Munder Difflin to Claude, open Claude in your browser, go to Customize, Connectors, add a custom connector with the address `https://mcp.harnessmd.com/mcp`, and sign in with your Munder Difflin account when the sign in page opens. Then ask Claude "What is my Munder Difflin office status?" Checked 1 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. MCP is an open standard that lets an AI app use outside tools and data; [what an MCP server is](/blog/what-is-an-mcp-server/) explains it in more depth. Once connected, Claude can search what your office knows and, if you allow it, hand work to your agents. The [overview of all four AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/) shows how this fits together.

This is the address you paste:

```text
https://mcp.harnessmd.com/mcp
```

## What do you need before you start?

You need four things in place before the first click.

* **Munder Difflin Pro**, with the app open and signed in. Without it, the AI tools tab says "No address yet. This computer needs Pro and a sign in first."
* **A Claude plan with custom connectors.** [Claude's help page](https://support.claude.com/en/articles/11175166) says custom connectors using remote MCP "are available on Claude, Cowork, and Claude Desktop for users on Free, Pro, Max, Ultra, Team, and Enterprise plans. Free users are limited to one custom connector."
* **One browser where you are signed in to Claude.** Do every step below in that browser.
* **No other Munder Difflin account signed in there.** If harnessmd.com is signed in as a different Munder Difflin account in that browser, sign out of it first.

## Which account goes where?

Two accounts take part, and their emails do not need to match.

* **In Claude:** your own Claude account, any email, on a plan that allows custom connectors.
* **On the harnessmd.com sign in page that opens:** your Munder Difflin account, the same one your app is signed in to.

The Munder Difflin account picks which office answers, so it has to be the one on your computer.

## How do you add Munder Difflin to Claude?

Add it as a custom connector in Claude in the browser. Claude's help page lists these steps for individual Pro and Max plans.

1. In your signed in browser, go to **Customize > Connectors**.
2. Click **"+ Add"**, then **"Add custom connector"**.
3. Enter a name, such as Munder Difflin. Paste the address above. Click **"Continue"**.
4. Review the authentication settings Claude detected and keep them. Click **"Continue"**.
5. Under **OAuth client**, keep **"Use Claude’s published identity (Recommended)"**. Add no request headers: the app says "No key or token is ever pasted."
6. Click **"Add"**.
7. If the connector shows **"Connect"**, click it. The harnessmd.com sign in page opens. Sign in with your Munder Difflin account.
8. In a chat, click the **"+"** button at the lower left, then **"Connectors"**, and turn Munder Difflin on for that conversation.

Claude also documents an install link that opens the **Add custom connector** dialog with the name and address filled in ([Claude's connector docs](https://claude.com/docs/connectors/building/directory-vs-custom.md)). You still review the values and confirm before anything is added: [Add Munder Difflin to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Munder%20Difflin&connectorUrl=https%3A%2F%2Fmcp.harnessmd.com%2Fmcp).

**On Team and Enterprise**, only Owners and Primary Owners can add it (on Enterprise, also people with a custom role that includes Manage access to Libraries). The Owner goes to **Organization settings > Connectors**, clicks **"Add"**, hovers over **"Custom"**, selects **"Web"**, and enters the same name and address. Each member then opens **Customize > Connectors**, finds the connector (it usually has a **"Custom"** label) and clicks **"Connect"**.

Until the directory listings are approved, these manual steps are the way in. The app says "Find us in the Claude and ChatGPT directories, once listed."

## What can Claude do in your office?

Claude can do only what you allow in the app. In Munder Difflin, open **Integrations**, then the **AI tools** tab, and find **What AI tools may do**. Under **AI tools may**, the app offers three choices:

* **Nothing:** "Nothing reaches this office from an AI tool."
* **Search only:** "They can search what your office knows and see its status. They cannot start work."
* **Search and hand off work:** "They can search, and hand a task to the agent they name. Each hand off becomes a task on your board."

A new install starts on **Search only**, so pick **Search and hand off work** to send work from Claude. A switch, **Ask me before each hand off**, then appears, and it starts off: "Off: a hand off goes straight to the agent the AI tool names. Turn this on to approve each one in the Inbox first." Turn it on and "Each hand off waits in the Inbox until you approve it."

The board is where your agents pick up that work. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance does not cover connecting an AI app: it needs a Pro licence, on trial or paid, your own or your team's.

## How do you check it worked?

Ask Claude "What is my Munder Difflin office status?" The answer reports your plan. If Claude does not use Munder Difflin, turn it on for the chat under **"+"**, then **"Connectors"**, and ask again.

When your computer is off, the app says your cloud copy answers instead, and "Every answer says which one answered and when it was synced."

## What if Claude shows Error Starting Authentication?

Redo the sign in from the browser where you are signed in to Claude. Starting from the Claude desktop app can send the sign in to a browser that has no Claude session, and Claude then fails with "Error Starting Authentication".

To fix it, open that signed in browser, go to **Customize > Connectors**, select Munder Difflin and click **"Connect"**. Sign in with your Munder Difflin account. The connector lives in your Claude account, so once it works in the browser you can use it in the other Claude apps too: Claude's page says the connection comes from Anthropic's cloud "across every Claude client, including claude.ai, Claude Desktop, Cowork, and the mobile apps."

## Where to go next

New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/). Use another AI app too? The same address works in [ChatGPT](/blog/connect-munder-difflin-to-chatgpt/), [Grok](/blog/connect-munder-difflin-to-grok/) and [Gemini](/blog/connect-munder-difflin-to-gemini/).
