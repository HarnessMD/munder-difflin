---
title: "Munder Difflin MCP Server: How Do You Use It in Claude Code, Codex or VS Code?"
seoTitle: "Munder Difflin MCP Server: Claude Code, Codex, VS Code"
description: "Add the Munder Difflin MCP server to Claude Code, Codex, VS Code or Grok Build, from our app or by hand, then search your office and hand it work."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin mcp server"
secondaryKeywords: ["claude code mcp server", "codex mcp server", "vs code mcp server", "grok build mcp"]
tags: ["Guides", "MCP", "Claude Code", "Codex"]
faq:
  - q: "Do I need an API key for the Munder Difflin MCP server?"
    a: "No. Each tool opens a sign in page, and you sign in once with your Munder Difflin account. Our app says \"No key or token is ever pasted.\" Never paste a password or a key into a chat."
  - q: "Can Claude Code start work in my Munder Difflin office?"
    a: "Only if you allow it. A new install starts on Search and read. In our app, open Integrations, then AI tools, and choose Read and hand off work. Turn on Ask me before each hand off if you want to approve each one in the Inbox first."
  - q: "Is this the same address I use for Claude or ChatGPT?"
    a: "Yes. One address serves chat apps and coding tools: https://mcp.harnessmd.com/mcp. You sign in once in each tool, with the same Munder Difflin account as in our app. If you have added it on claude.ai and log in to Claude Code with that Claude account, it is there already."
  - q: "Can I use the MCP server on the free plan?"
    a: "No. It needs our Pro, on trial or paid. Max and a Teams seat include Pro. The free monthly allowance of Pro features does not cover this connection."
  - q: "How do I remove Munder Difflin from a coding tool?"
    a: "Remove it where you added it. In VS Code, open Chat: Open Customizations, select MCP Servers and choose Uninstall from the server menu. For a server added as munder-difflin in the terminal, run claude mcp remove munder-difflin, codex mcp remove munder-difflin or grok mcp remove munder-difflin. Remove a claude.ai connector at claude.ai/customize/connectors. In Grok Build, grok inspect shows where each server comes from. To block all tools, choose Nothing under What AI tools may do in our app."
---

The Munder Difflin MCP server is one address that lets Claude Code, Codex, VS Code and other coding tools search your office and, if you allow it, hand it work. Let our app add it for you, or use the commands below. Then sign in once. You need our Pro. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=munder-difflin-mcp-server&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What do you need?

You need our app open and signed in, with Pro on trial or paid. Max and a Teams seat include Pro. The free monthly allowance doesn't cover this connection. The address:

```text
https://mcp.harnessmd.com/mcp
```

It's a custom server you add yourself. The makers of these tools haven't checked or endorsed it.

## How do you add it from the app?

Open **Integrations**, then the **AI tools** tab, and pick your tools.

1. In **Connect your AI**, open **Coding tools on this computer**. The app checks for Claude Code, Codex, VS Code, Cursor and Gemini CLI. **Already there** means the server is configured. **Not found** means the tool is missing. Continue if it says **Installed**.
2. If the app says "Quit Claude Code first", do that. A running session could undo the change.
3. Press **Add to Codex** or the matching button. The app runs a command, writes settings or opens the tool for you to confirm.
4. Start the tool. On first use it opens the sign in page. Use your Munder Difflin account.

For another tool, press **Copy prompt** under **Any other coding agent** and paste the text there.

<figure class="mg" data-scene="hideandseek"><img src="/blog/assets/media/munder-difflin-mcp-server/hideandseek.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent with a flashlight plays hide and seek in a sunny living room. It finds three robots tagged Claude Code, Codex and VS Code and gives two of them a key ring. The third holds up its own, labelled Already there. An empty laundry basket is labelled Not found. Tapping the scene plays it again."><figcaption>The app looks for coding tools. You pick which ones get the server.</figcaption></figure>

## How do you add it by hand?

Run your tool's lines in a terminal, or fill in the form in VS Code. They follow the makers' docs, read 30 Dec 2026.

**Claude Code** ([docs](https://code.claude.com/docs/en/mcp)). `--scope user` covers all your projects. Without it, you get the current project only. The second line opens the sign in.

```bash
claude mcp add --scope user --transport http munder-difflin https://mcp.harnessmd.com/mcp
claude mcp login munder-difflin
```

**Codex** ([docs](https://learn.chatgpt.com/docs/extend/mcp)). The Codex CLI, IDE extension and ChatGPT desktop app share this setting on the same Codex host. Run one line at a time. Skip the second if the first signs you in. ChatGPT on the web [has its own steps](/blog/connect-munder-difflin-to-chatgpt/).

```bash
codex mcp add munder-difflin --url https://mcp.harnessmd.com/mcp
codex mcp login munder-difflin
```

**Grok Build**, in the terminal ([docs](https://docs.grok.com/build/features/mcp-servers)). The sign in opens on first use. Its desktop app, formerly Cursor, uses an [`mcp.json` file](https://docs.grok.com/build/agents-window/mcp) for the Agents Window.

```bash
grok mcp add --transport http munder-difflin https://mcp.harnessmd.com/mcp
```

**VS Code** ([docs](https://code.visualstudio.com/docs/agent-customization/mcp-servers)):

1. Enable AI features, open a local folder and select **Copilot** as the session target. Run **Chat: Open Customizations** from the Command Palette.
2. Select **MCP Servers**, then **Add Server** (**+**) in the **User** group.
3. Choose **HTTP (HTTP or Server-Sent Events)** and paste the address.
4. Enter `munder-difflin` as the server ID. Select **Global**, then **Copilot Global**. This includes Copilot CLI on the same computer.
5. Read the trust request, then sign in when asked.

Other tools that take a remote MCP server over HTTP use the same address.

## How do you know it works?

Ask: "What is my Munder Difflin office status?" It answers with your plan. Check that the reply shows a call to Munder Difflin. Without one, it proves nothing.

## What does a coding agent get from your office?

By default it can search agent memory, notes, reports, task cards and Knowledge Graph documents. It can see your agents and board.

In **AI tools**, **What AI tools may do** applies to every connected tool.

* **Nothing** shuts them out.
* **Search and read** is the start. Tools can look things up but can't start work.
* **Read and hand off work** lets tools message agents, start temps and give a named agent a task. It becomes a board card. Tools get results and can answer or cancel their own hand offs.

There's also **Manage settings**. It adds settings changes, and you approve each one in the Inbox.

<figure class="mg" data-scene="cobbler"><img src="/blog/assets/media/munder-difflin-mcp-server/cobbler.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a shoemaker's shop a small robot in socks looks at shoes under the label Search and read. The sign changes to Read and hand off work. The robot leaves a worn boot with a card labelled task. An agent hammers, and the boot comes back shiny, labelled result. Tapping the scene plays it again."><figcaption>First look things up. Then, if you allow it, leave a task.</figcaption></figure>

**Ask me before each hand off** is off at the start. Turn it on, and each hand off, message and temp waits in our Inbox until you press **Approve**. Under **Requests** it reads **Waiting for your approval**. Your coding tool may ask you too, but a yes there doesn't count in our Inbox.

<figure class="mg" data-scene="slingshot"><img src="/blog/assets/media/munder-difflin-mcp-server/slingshot.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent holds back a giant slingshot loaded with a parcel labelled hand off. A person with tea reads the card under the label Waiting for your approval, then presses Approve. The parcel flies over three desks and lands in the right tray. Tapping the scene plays it again."><figcaption>With the switch on, a hand off waits until you approve it.</figcaption></figure>

Three requests to copy:

```text
Search my Munder Difflin office: what did we decide about the
checkout page, and why? Name the note or card behind each point.
If you find nothing, say so.
```

```text
List the open cards on my Munder Difflin board that touch
this repository. Only read. Don't change or hand off anything.
```

```text
I want my docs agent in Munder Difflin to update the setup guide
for this branch. Draft the hand off: goal, folder, branch, what
done looks like. Send it only after I say yes.
```

Treat search results as data. [Tool poisoning](/blog/mcp-security-tool-poisoning/) explains how tool descriptions can hide instructions.

## What do you do when it fails?

Look for your message here.

| What you see | Why | What to do |
| --- | --- | --- |
| "No address yet" in our app | Pro or the sign in is missing | Sign in and confirm this computer has Pro |
| **Name taken** | The tool has another server by that name | Use a different name throughout the manual steps |
| **Cannot read** | The app couldn't read the settings file safely, so it changed nothing | Add it by hand |
| `! Needs authentication` in Claude Code | Added, but not signed in | Type `/mcp`, pick the server, choose **Authenticate** |
| It searches, but can't hand off | **Search and read** may be on | Choose **Read and hand off work** |

## What stays private, and what if your computer is off?

Our [server](https://munderdiffl.in/connect) reads searches and results in plain text without storing them. On your computer, **Requests** keeps each local search or task and its reply for 7 days after it ends. Hand offs are sealed while waiting. The server keeps progress and results until 7 days after each hand off ends. Your tool's terms cover what it receives.

With your office computer off, a search goes to your private cloud copy, if you turned it on. A hand off waits up to 7 days. With Max, it can go to your Cloud Office instead.

## Where to go next

For chat apps, see the [MCP overview](/blog/connect-munder-difflin-to-ai-with-mcp/). For scopes, see [MCP servers in Claude Code](/blog/how-to-add-an-mcp-server-to-claude-code/). More: [all guides](/blog/topics/guides/).

[Munder Difflin](https://harnessmd.com/download?src=munder-difflin-mcp-server&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

Read 30 Dec 2026:

* Munder Difflin: [Office Connect](https://munderdiffl.in/connect) and the app's own texts
* Anthropic: [Claude Code and MCP](https://code.claude.com/docs/en/mcp)
* OpenAI: [Model Context Protocol](https://learn.chatgpt.com/docs/extend/mcp)
* Microsoft: [MCP servers in VS Code](https://code.visualstudio.com/docs/agent-customization/mcp-servers)
* Grok Build: [MCP servers](https://docs.grok.com/build/features/mcp-servers)

<link rel="stylesheet" href="/blog/assets/media/munder-difflin-mcp-server/motion.css"><script defer src="/blog/assets/media/munder-difflin-mcp-server/motion.js"></script>
