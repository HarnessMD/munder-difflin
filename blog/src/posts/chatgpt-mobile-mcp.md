---
title: "ChatGPT Mobile and MCP: Can the Phone App Use Your Own Server?"
seoTitle: "ChatGPT Mobile and MCP: Can You Use Your Own Server?"
description: "ChatGPT mobile and MCP: OpenAI lets you connect a custom server on the web only. Which plans can, what the phone app does instead, and other ways in."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "chatgpt mobile mcp"
secondaryKeywords: ["chatgpt mcp", "custom connector chatgpt", "chatgpt mcp mobile app", "chatgpt custom mcp server", "codex on mobile mcp"]
tags: ["Guides", "MCP", "Codex", "Integrations"]
faq:
  - q: "Can I add an MCP server in the ChatGPT mobile app?"
    a: "No. OpenAI's help page on custom MCP servers, read 30 Dec 2026, says connecting them is web only. Plugins in general are available in the phone app, but OpenAI says some tools or apps may only work on desktop, web or mobile."
  - q: "Which ChatGPT plans can connect a custom MCP server?"
    a: "OpenAI's help page names Business, Enterprise and Edu, on ChatGPT web. On Business only admins and owners can create and publish such a plugin. On Enterprise and Edu, admins can let selected members connect servers. Read 30 Dec 2026."
  - q: "Do I need Developer Mode?"
    a: "No. OpenAI's help page says you add a custom MCP server directly from Plugins and don't need to turn on Developer Mode first. Account and workspace policies still apply."
  - q: "Can Codex use my MCP server when I steer it from my phone?"
    a: "Yes, on a connected Mac or Windows PC. OpenAI says MCP servers come from the configuration of that computer. The computer has to be awake and online, with the ChatGPT desktop app running and signed in to the same account and workspace."
  - q: "Is Munder Difflin in the ChatGPT plugin directory?"
    a: "No, not on 30 Dec 2026. You add it yourself by its address. OpenAI hasn't checked or endorsed it."
---

ChatGPT mobile has a clear MCP limit: OpenAI says you can connect your own server on the web only. But the phone app can steer Codex on your computer, and Codex can use a server set up there. For a normal chat, the phone apps of Claude, Gemini and Grok Bot offer a way. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=chatgpt-mobile-mcp&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Can you connect an MCP server in the ChatGPT phone app?

No. [OpenAI's help page](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) asks exactly this about mobile and answers "web only".

Will a server you connected on the web then answer on the phone? Don't count on it. A custom server becomes a plugin, and [plugins](https://learn.chatgpt.com/docs/plugins) in general are available on the web, desktop and mobile. But [OpenAI adds](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) that some tools or apps may work only on one of them, and its page on custom servers speaks of ChatGPT web.

<figure class="mg" data-scene="towbar"><img src="/blog/assets/media/chatgpt-mobile-mcp/towbar.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent pulls a round caravan labelled your own server up to a scooter labelled phone app and finds no place to hook it on. It tries a shoelace, and the scooter drives off with only the shoelace. Then a small car labelled web backs up, and the caravan clicks into place. Tapping the scene plays it again."><figcaption>Your own server is connected on the web only.</figcaption></figure>

## Which plans can connect a custom MCP server?

OpenAI's help page names Business, Enterprise and Edu, with full MCP support on the web.

| ChatGPT plan | What the page says, 30 Dec 2026 |
| --- | --- |
| Business | Only admins and owners can create and publish these plugins |
| Enterprise, Edu | Admins can let selected members connect servers. Only admins and owners publish |
| Free, Go, Plus, Pro | Not named. A line that gave Pro read and fetch rights on 1 December is gone |

Looking for a custom connector in ChatGPT? On the web it's under **Plugins**: the plus button, then **Add custom MCP server**. OpenAI warns that an untrusted server [may access or steal information](https://developers.openai.com/api/docs/guides/custom-mcp-server), so connect only one you trust. The steps for ours are in [Connect Munder Difflin to ChatGPT](/blog/connect-munder-difflin-to-chatgpt/).

## What can the ChatGPT phone app do instead?

With Codex access and both ChatGPT apps updated, you can steer Codex on a Mac or Windows PC from iOS or Android. OpenAI's [Remote connections page](https://learn.chatgpt.com/docs/remote-connections) says MCP servers then come from that computer's configuration. This has been out on all ChatGPT plans [since June 25, 2026](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Availability can still vary, and a workspace admin may have to allow it.

1. In the ChatGPT desktop app, open **Settings**, **MCP servers**, **Add server**. Enter a name. If your server supports **Streamable HTTP**, choose it and paste your server's address. For a server you start with a command, choose **STDIO** and enter that command.
2. Save and select **Restart**. If the list shows **Authenticate**, select it and sign in.
3. Open **Settings**, **Connections**, **Control this Mac or PC**. Select **Set up** or **Add**. Approve remote access and finish any verification on the computer.
4. Scan the QR code with your phone and approve. Use the same ChatGPT account and workspace.
5. In the phone app, open **Codex** on an iPhone, or **Remote** if your app still says that. Choose your computer.

For a Munder Difflin office, use this address and sign in with your Munder Difflin account. No key is pasted:

```text
https://mcp.harnessmd.com/mcp
```

Our app can do step 1 for you: in **Integrations**, **AI tools**, under **Coding tools on this computer**, one click adds it to Codex. To check it, ask: "What is my Munder Difflin office status?" The answer names your plan.

The computer must stay awake and online, with the desktop app open. Codex works with that computer's files, so read what it asks you to approve.

<figure class="mg" data-scene="housesitter"><img src="/blog/assets/media/chatgpt-mobile-mcp/housesitter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person on a park bench talks into a phone. At home a small agent in the person's slippers picks up beside a computer labelled awake, opens a cupboard labelled your server and reads a page back into the phone. Then the computer nods off, and the agent falls asleep with it. Tapping the scene plays it again."><figcaption>The phone asks. Your computer does the work, as long as it's awake.</figcaption></figure>

## Which phone apps can ask your office in a chat?

Three makers describe it on their own pages.

| Phone app | What its maker says | Guide |
| --- | --- | --- |
| Claude | A [connected connector](https://claude.com/docs/connectors/getting-started.md) is available on the web, desktop and mobile | [Claude](/blog/claude-mobile-connectors/) |
| Gemini | Connect a [custom app](https://support.google.com/gemini/answer/17209137?hl=en) on the web, then use it in the mobile app. US, 18 or over, personal Google Account, English, **History** on | [Gemini](/blog/gemini-custom-apps-on-your-phone/) |
| Grok Bot | [Apps belong to your account](https://docs.grok.com/grok-bot/computer-and-apps.md), not to one device | [Grok Bot](/blog/connect-munder-difflin-to-grok-bot/) |

These three and the way through Codex need our Pro, on trial or paid. Max and a Teams seat include it. A first request:

```text
What does my Munder Difflin office know about ___?
Give up to three facts with sources. Include dates when available.
If you find nothing, say so. Don't start any work.
```

To hand off work too, set **What AI tools may do** to **Read and hand off work** in **Integrations**, **AI tools**. With **Ask me before each hand off** on, a task waits for your yes in the **Inbox** of our app on the computer. When your office computer is off, tasks sent to it wait up to 7 days. Searches can use your cloud copy if enabled. On Max you can send tasks to your Cloud Office instead.

## Can you send a task without an AI chat?

Yes. Besides another AI app, there's a webhook and there's Slack. Neither needs a ChatGPT chat.

* **A webhook** gives another app an address that starts work. With the ready **Telegram** type you write to your own bot from the phone. Replies don't go back to Telegram yet: the result is in the **Inbox**. Set **Mode** to **strict** if each message should wait for your yes. On Pro, calls wait up to 7 days while your computer is off. [Webhook guide](/blog/munder-difflin-webhooks/).
* **Slack** brings the answer back in the same thread. Mention the bot in its channel. Our app has to be open and the computer awake. [Slack guide](/blog/connect-slack-to-munder-difflin/).

<figure class="mg" data-scene="riverbank"><img src="/blog/assets/media/chatgpt-mobile-mcp/riverbank.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person with a note stands at a river. The bridge labelled ChatGPT chat stops halfway. Three other ways lead to the office on the far bank: a row boat labelled another AI app, a small crane with a hook labelled webhook and a swan labelled Slack. The swan swims over with the note and comes back with an answer on a thread. Tapping the scene plays it again."><figcaption>Don't count on the ChatGPT bridge. The office has other ways in.</figcaption></figure>

## What if it doesn't work?

Check these three first.

| What you see | Likely reason | What to do |
| --- | --- | --- |
| No **Add custom MCP server** | You're on the phone, or your plan or role doesn't allow it | Try the web, or ask your admin |
| Your computer isn't listed on the phone | It's asleep, the desktop app is closed or the accounts differ | Wake it, open the app, compare accounts |
| A hand off hasn't started | **Ask me before each hand off** may be on | Open the **Inbox** on your computer |

## What stays private?

[Our server](https://munderdiffl.in/connect) passes searches and answers on as plain text and doesn't store them. A hand off is sealed while it waits, and its result is kept until 7 days after it ends. What an AI app gets is under its maker's terms. On Free, Go, Plus and Pro, OpenAI [may train its models](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt) on information from connected apps if **Improve the model for everyone** is on.

More: [other AI apps you can connect](/blog/connect-munder-difflin-to-ai-with-mcp/) and [all guides](/blog/topics/guides/). [Munder Difflin](https://harnessmd.com/download?src=chatgpt-mobile-mcp&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* OpenAI, [Connecting custom MCP servers](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), [Plugins in ChatGPT](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt), [Connected apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt) and [release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), read 30 Dec 2026
* OpenAI, [Model Context Protocol](https://learn.chatgpt.com/docs/extend/mcp) and [Remote connections](https://learn.chatgpt.com/docs/remote-connections), read 30 Dec 2026
* Anthropic, Google and Grok Bot pages in the table, read 30 Dec 2026
* Munder Difflin, [Office Connect](https://munderdiffl.in/connect), read 30 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/chatgpt-mobile-mcp/motion.css"><script defer src="/blog/assets/media/chatgpt-mobile-mcp/motion.js"></script>
