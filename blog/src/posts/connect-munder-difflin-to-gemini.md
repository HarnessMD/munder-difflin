---
title: "How to Connect Munder Difflin to Gemini With MCP"
seoTitle: "Connect Munder Difflin to Gemini: Custom App and CLI Steps"
description: "Connect Munder Difflin to Gemini as a custom app with the MCP address, and what to use if Google's US, age or account rules leave you out."
date: 2026-12-02
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect munder difflin to gemini"
secondaryKeywords: ["gemini custom app mcp", "gemini connected apps mcp", "add mcp server to gemini", "gemini cli mcp server", "munder difflin gemini"]
tags: ["Guides", "MCP", "Gemini", "Integrations", "Getting Started"]
faq:
  - q: "Can I connect Munder Difflin to Gemini outside the US?"
    a: "Not in the Gemini app for now. Google's page requires you to be 18 or over and in the US. Try Grok where available, or use Gemini CLI if you have a Gemini Code Assist Standard or Enterprise license."
  - q: "Does Gemini need a paid Google plan?"
    a: "Google's help page names no paid plan. It asks for a personal Google Account, History on, English, and that you be 18 or over and in the US."
  - q: "Can I add it in the Gemini mobile app?"
    a: "No. Google's page says you connect custom apps in the Gemini web app only. Once connected, you can use it in the Gemini mobile app too."
  - q: "Which email do I use to sign in?"
    a: "Gemini uses your personal Google Account. On the harnessmd.com page that opens, sign in with your Munder Difflin account. The emails do not need to match."
  - q: "Why does Gemini ask me to confirm a hand off?"
    a: "Google's page says Gemini currently requires manual confirmation for any write actions. A hand off sends work to your office, so expect to confirm it in Gemini."
---

To connect Munder Difflin to Gemini, open [gemini.google.com](https://gemini.google.com), go to Settings, Connected Apps, add a custom app with `https://mcp.harnessmd.com/mcp`, and sign in with your Munder Difflin account. Then ask "What is my Munder Difflin office status?" It needs a personal Google account, 18 or over, in the US, in English, with History on. Checked 30 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. MCP is an open standard that lets an AI app use outside tools and data; [what an MCP server is](/blog/what-is-an-mcp-server/) explains it. Once connected, Gemini can search what your office knows and, if you allow it, hand work to your agents. The [overview of all four AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/) compares them.

This is the address you paste:

```text
https://mcp.harnessmd.com/mcp
```

## What do you need before you start?

You need Munder Difflin Pro, and Google's own rules for custom apps.

* **Munder Difflin Pro**, with the app open and signed in. Without it, the AI tools tab says "No address yet. This computer needs Pro and a sign in first."
* **Google's requirements.** [Google's help page](https://support.google.com/gemini/answer/17209137), read 30 Dec 2026, says you must "Be 18 or over and in the US", sign in "with a personal Google Account" (work and school accounts are not supported for now), and have History on. Custom apps are "Only available in English." The page names no paid plan.
* **One browser where you are signed in to Gemini.** Do every step below in that browser.
* **No other Munder Difflin account signed in there.** If harnessmd.com is signed in as a different Munder Difflin account in that browser, sign out of it first.

## Which account goes where?

Two accounts take part, and their emails do not need to match.

* **In Gemini:** your own personal Google Account.
* **On the harnessmd.com sign in page that opens:** your Munder Difflin account, the same one your app is signed in to.

The Munder Difflin account picks which office answers, so it has to be the one on your computer.

## How do you add Munder Difflin to the Gemini app?

Add it as a custom app in the Gemini web app. Google's page says "You can only connect custom apps in the Gemini web app." These are its steps:

1. On your computer, go to [gemini.google.com](https://gemini.google.com).
2. At the bottom, click **Settings**, then **Connected Apps**. If you don't find "Connected Apps," first click **Personal Intelligence**, then **Connected Apps**.
3. Under "Custom apps," find the **"Add a custom app link to get started"** field. If you already connected a custom app, click **Add a custom app**.
4. Enter the address above as the app's MCP server URL.
5. Click **Next**.
6. Follow the on screen instructions. The harnessmd.com sign in page opens: sign in with your Munder Difflin account.

Google's page has an **Advanced features** step for servers that don't support Dynamic Client Registration. The Munder Difflin sign in server lists that support, so you should not need it.

Once connected, Google says you can use it "in both the [Gemini mobile app](/blog/gemini-custom-apps-on-your-phone/) and Gemini web app." To make sure Gemini uses it for a prompt, enter **@** and select the custom app.

The app names directory listings only for Claude and ChatGPT ("Find us in the Claude and ChatGPT directories, once listed."), so on Gemini these manual steps are the path.

## What if you are outside the US or on a work account?

Use another app. [Claude](/blog/connect-munder-difflin-to-claude/) and [Grok](/blog/connect-munder-difflin-to-grok/) accept the same address where available. For business in the EEA, Switzerland or the UK, use Claude Team or Enterprise.

**Gemini CLI** is a way in for some companies. Its [README](https://github.com/google-gemini/gemini-cli), read 30 Dec 2026, says it supports Gemini Code Assist Standard and Enterprise licenses and Code Assist for GitHub on Google Cloud. It also lists older paid API and Vertex keys. Free individual access and Google AI Pro and Ultra moved to Antigravity CLI on June 18, 2026. If you have access to Gemini CLI, our app can add the server for you in **Integrations**, the **AI tools** tab, under **Coding tools on this computer**. Then start the tool, "and it opens the sign in the first time it uses Munder Difflin."

To add it by hand, run this in a terminal:

```text
gemini mcp add --transport http --scope user munder-difflin https://mcp.harnessmd.com/mcp
```

Start `gemini`. When a browser opens, sign in with your Munder Difflin account. If it does not open, run `/mcp auth munder-difflin` inside Gemini CLI. The Gemini CLI docs say this sign in needs a local browser and "will not work in" remote SSH sessions without X11 forwarding.

## What can Gemini do in your office?

Gemini can do only what you allow in the app. In Munder Difflin, open **Integrations**, then the **AI tools** tab, and find **What AI tools may do**. It covers every AI tool you connect, and the app offers four choices:

* **Nothing:** "Nothing reaches this office from an AI tool."
* **Search and read:** "They can search what your office knows and see its status. They cannot start work."
* **Read and hand off work:** "They can search, and hand a task to the agent they name. Each hand off becomes a task on your board."
* **Manage settings:** all of that, plus changes to how the office is set up. "You approve each settings change in the Inbox."

A new install starts on **Search and read**, so pick **Read and hand off work** to send work from Gemini. A switch, **Ask me before each hand off**, then appears, and it starts off: "Off: a hand off goes straight to the agent the AI tool names. Turn this on to approve each one in the Inbox first." Turn it on and "Each hand off, message and temp waits in the Inbox until you approve it." Google's page adds that "Gemini requires manual confirmation for any write actions", so expect to confirm in Gemini before your office receives the task.

The board is where your agents pick up that work. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance does not cover connecting an AI app: it needs a Pro licence, on trial or paid, your own or your team's.

## How do you check it worked?

Enter @, select Munder Difflin, and ask "What is my Munder Difflin office status?" The answer reports your plan. In Gemini CLI, ask the same question in the chat.

If nothing comes back, check that History is on, that you did every step in one browser signed in to Gemini, and that you signed in on harnessmd.com with the same Munder Difflin account as your app.

## Where to go next

New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/). The same address works in [Claude](/blog/connect-munder-difflin-to-claude/), [ChatGPT](/blog/connect-munder-difflin-to-chatgpt/) and [Grok](/blog/connect-munder-difflin-to-grok/).
