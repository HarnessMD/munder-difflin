---
title: "How to Connect Munder Difflin to ChatGPT With MCP"
seoTitle: "Connect Munder Difflin to ChatGPT: Custom MCP Server Steps"
description: "Connect Munder Difflin to ChatGPT on the web: add a custom MCP server under Plugins, sign in with your Munder Difflin account, and check which plans allow it."
date: 2026-12-02
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to chatgpt"
secondaryKeywords: ["chatgpt custom mcp server", "add mcp server to chatgpt", "chatgpt mcp connector", "chatgpt plugins custom mcp", "munder difflin chatgpt"]
tags: ["Guides", "MCP", "ChatGPT", "Integrations", "Getting Started"]
faq:
  - q: "Which ChatGPT plans can add a custom MCP server?"
    a: "OpenAI's page names Business and Enterprise/Edu for full MCP, and Pro for read/fetch permissions. It does not name Plus, Go or Free. Read 1 Dec 2026."
  - q: "Which email do I use to sign in?"
    a: "Stay signed in to ChatGPT with your own ChatGPT account. On the harnessmd.com page that opens, sign in with your Munder Difflin account. The emails do not need to match."
  - q: "Do I need Developer Mode?"
    a: "No. OpenAI's page says you add a custom MCP server directly from Plugins, and you don't need to turn on Developer Mode first."
  - q: "Can I add it in the ChatGPT mobile app?"
    a: "No. OpenAI's FAQ says custom MCP servers connect on the web only, so add and use Munder Difflin in ChatGPT in a browser."
  - q: "Is Munder Difflin in the ChatGPT directory?"
    a: "Not yet. The app says \"Find us in the Claude and ChatGPT directories, once listed.\" Until then, add it as a custom MCP server with the steps on this page."
---

To connect Munder Difflin to ChatGPT, open ChatGPT on the web, go to Plugins, add a custom MCP server with the address `https://mcp.harnessmd.com/mcp`, and sign in with your Munder Difflin account when the sign in page opens. Then type @, pick the plugin and ask "What is my Munder Difflin office status?" Checked 1 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. MCP is an open standard that lets an AI app use outside tools and data; [what an MCP server is](/blog/what-is-an-mcp-server/) explains it. Once connected, ChatGPT can search what your office knows and, if you allow it and your plan permits, hand work to your agents. The [overview of all four AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/) compares them.

This is the address you paste:

```text
https://mcp.harnessmd.com/mcp
```

## Which ChatGPT plans can add it?

OpenAI names Business and Enterprise/Edu for full support, and Pro for read/fetch only. [OpenAI's help page](https://help.openai.com/en/articles/12584461), read 1 Dec 2026, says:

* "Custom MCP server connections and full MCP support are available for ChatGPT Business and Enterprise/Edu customers on ChatGPT web."
* "Only admins and owners can create and publish plugins for custom MCP servers for a Business workspace." On Enterprise/Edu, admins can grant selected members permission.
* "Pro users can connect custom MCP servers with read/fetch permissions." The same answer says "Full MCP is only available to Business and Enterprise/Edu users, currently."
* The page does not name Plus, Go or Free.

Read and fetch covers searching your office and its status. A hand off sends work, which is more than read or fetch. If your plan is not named, the app's own line is the other way in: "Find us in the Claude and ChatGPT directories, once listed." Until the listings are approved, the manual steps below are the path.

## What do you need before you start?

You need four things in place.

* **Munder Difflin Pro**, with the app open and signed in. Without it, the AI tools tab says "No address yet. This computer needs Pro and a sign in first."
* **A ChatGPT plan from the list above.** On Business or Enterprise/Edu, you also need a role that may create plugins.
* **One browser where you are signed in to ChatGPT.** OpenAI's FAQ says custom MCP servers connect on the web only. Do every step in that browser.
* **No other Munder Difflin account signed in there.** If harnessmd.com is signed in as a different Munder Difflin account in that browser, sign out of it first.

## Which account goes where?

Two accounts take part, and their emails do not need to match.

* **In ChatGPT:** your own ChatGPT account, any email, on a plan that allows custom MCP servers.
* **On the harnessmd.com sign in page that opens:** your Munder Difflin account, the same one your app is signed in to.

The Munder Difflin account picks which office answers, so it has to be the one on your computer.

## How do you add Munder Difflin to ChatGPT?

Add it from Plugins. OpenAI's page says "You don’t need to turn on Developer Mode first."

1. In your signed in browser, go to [Plugins](https://chatgpt.com/plugins).
2. Select the plus button, then select **Add custom MCP server**.
3. Enter a name, such as Munder Difflin, and, optionally, a description.
4. Under **Connection**, enter the address above.
5. Configure authentication for your server. Munder Difflin uses a sign in (OAuth); the app says "No key or token is ever pasted."
6. Review the risk warning and select the **I understand and want to continue** checkbox.
7. Select **Create as a plugin**, then review the discovered tools.
8. When the harnessmd.com sign in page opens, sign in with your Munder Difflin account.
9. Install the plugin, start a new conversation, type **@** in the prompt box and select the plugin.

The page says app selection "applies to the message where you use it". Mention the plugin with @ again when a follow up needs new data from your office. For write or modify actions, ChatGPT may ask you to confirm first.

## What can ChatGPT do in your office?

ChatGPT can do only what you allow in the app. In Munder Difflin, open **Integrations**, then the **AI tools** tab, and find **What AI tools may do**. Under **AI tools may**, the app offers three choices:

* **Nothing:** "Nothing reaches this office from an AI tool."
* **Search only:** "They can search what your office knows and see its status. They cannot start work."
* **Search and hand off work:** "They can search, and hand a task to the agent they name. Each hand off becomes a task on your board."

A new install starts on **Search only**, so pick **Search and hand off work** to send work. A switch, **Ask me before each hand off**, then appears, and it starts off: "Off: a hand off goes straight to the agent the AI tool names. Turn this on to approve each one in the Inbox first." Turn it on and "Each hand off waits in the Inbox until you approve it." On ChatGPT Pro, remember the read/fetch limit above.

The board is where your agents pick up that work. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance does not cover connecting an AI app: it needs a Pro licence, on trial or paid, your own or your team's.

## How do you check it worked?

Type @, select the plugin, and ask "What is my Munder Difflin office status?" The answer reports your plan.

If nothing comes back, check three things: your ChatGPT plan is one OpenAI names, you did every step in one browser signed in to ChatGPT, and you signed in on harnessmd.com with the same Munder Difflin account as your app.

## Where to go next

New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/). The same address works in [Claude](/blog/connect-munder-difflin-to-claude/), [Grok](/blog/connect-munder-difflin-to-grok/) and [Gemini](/blog/connect-munder-difflin-to-gemini/).
