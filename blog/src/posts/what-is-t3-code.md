---
title: "What Is T3 Code? What It Does, What It Costs and Who It's For"
seoTitle: "What Is T3 Code? What It Does, Cost and Who It's For"
description: "What is T3 Code? A free app that controls coding agents you already have, such as Claude Code and Codex. What you still pay, and how to try it safely."
date: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "t3 code"
secondaryKeywords: ["what is t3 code", "is t3 code free", "t3 code vs codex", "claude desktop vs t3 code", "orca vs t3 code"]
tags: ["Concepts", "Claude Code", "Codex", "Open Source"]
faq:
  - q: "Is T3 Code free?"
    a: "Yes. Asked what it costs, its FAQ says \"Nothing.\" You pay for the agents you connect, for example a Claude or ChatGPT plan. T3 Connect, the maker's link for remote use, is free for up to 3 computers that run agents. A paid T3 Chat plan raises that to 10 or 100. Read 28 Dec 2026."
  - q: "Is T3 Code an AI model or an agent?"
    a: "Neither. Its FAQ says it does not work without at least one installed agent. An agent such as Claude Code or Codex does the work with its own maker's plan. T3 Code gives you the window, the list of threads and the phone app."
  - q: "Can I use my Claude subscription in T3 Code?"
    a: "Yes, says T3 Code's FAQ, read 28 Dec 2026. It drives the Claude Code on your computer, and you sign in at claude.ai. You need a paid plan that includes Claude Code, or an Anthropic Console account billed by use. Since version 0.1.7, the FAQ adds, your 5 hour limit drains at the same rate as in Claude Code itself."
  - q: "T3 Code vs Codex: what is the difference?"
    a: "Codex is OpenAI's coding agent. T3 Code is an app that can control Codex, next to Claude Code and others. If Codex is the only agent you use, OpenAI's ChatGPT desktop app already has it. T3 Code makes sense, in our view, when you want agents from several makers in one window."
  - q: "Does T3 Code send my code to its servers?"
    a: "No, says its FAQ, read 28 Dec 2026: code and prompts go from your computer to the AI provider you chose. If you turn on T3 Connect, what your phone shows can travel through a Cloudflare tunnel. By default the app also sends usage events without prompts or file contents. To stop them, choose Off under Settings, General, Privacy & telemetry."
---

T3 Code is a free app that controls coding agents you already have, such as Claude Code and Codex. It isn't an AI model, and it isn't an agent itself. It gives your agents one window on your computer, in the browser and on your phone. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-t3-code&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is T3 Code, in plain words?

It's the control desk, and the agents do the work. A coding agent is a program that reads and changes a project's files when you ask. T3 Code's [FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md) says the app "does not work without at least one installed agent".

* **Maker:** T3 Tools, Inc.
* **License:** [MIT](https://github.com/pingdotgg/t3code/blob/main/LICENSE), for the source code. Name and logos stay with the maker.
* **Systems:** macOS, Windows 10 and 11, and Linux, says the [download page](https://t3.codes/download), plus web, iPhone, iPad and Android apps. The phone is a remote control: the computer with the agents must stay on.
* **Your part:** start one thread per task, review changes, approve steps.

<figure class="mg" data-scene="potluck"><img src="/blog/assets/media/what-is-t3-code/potluck.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a sunny office roof a small host sets one long table, labelled T3 Code, and looks at the empty plates. Four agents of different shapes, labelled your agents, come up the stairs with covered dishes and lift the lids: a pie, a green jelly, a tower of pancakes and one single pea. A person sits down and tries them all. Tapping the scene plays it again."><figcaption>T3 Code sets the table. Your agents bring the food.</figcaption></figure>

## Is T3 Code free, and what do you still pay for?

The app costs nothing. You pay the AI provider behind each agent, by plan or API key, because T3 Code "does not resell tokens", says its [README](https://github.com/pingdotgg/t3code). Two examples, before tax, read 28 Dec 2026:

* **Claude Code:** from [Claude Pro](https://claude.com/pricing), $20 for one month or $17 a month billed yearly ($200). For work in the [EEA, Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf) and the [UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf), Anthropic's consumer terms rule out its personal plans. Take Team, from two seats, or Enterprise.
* **Codex:** T3 Code uses the command line version, which [OpenAI's price list](https://learn.chatgpt.com/docs/pricing) includes from ChatGPT Plus, $20 a month.

## Which agents can T3 Code run?

Ten by name, plus others that speak ACP, a shared protocol for coding agents. From its [install guide](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md), read 28 Dec 2026:

* **T3 Code can install it for you:** Claude Code, Codex, Antigravity.
* **You install it first:** OpenCode, Kiro, Pi, Muse Code, fx, GitHub Copilot.
* **Only a sign in or a key:** [Grok Build](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-grok.md), which replaced the Cursor entry. It needs `Node.js` and a paid plan or an API key.

What's new in [version 0.1.18](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18) of 26 Dec 2026:

* **GitHub Copilot** is built in, but off until you enable it, and needs Copilot's own command line tool.
* **`/secret`** passes an agent a masked value, so you don't paste keys into the chat.
* **MCP servers** (links to outside tools) you add in T3 Code now mostly wait until an agent uses them.
* **Keep running in tray**, a beta switch on Windows and Linux: agents go on when you close the window.
* **Wrapped 2026:** your year in numbers.

## T3 Code vs the Claude app, the Codex app and Orca

From the makers' pages, read 28 Dec 2026:

| | T3 Code | Claude Desktop app | Codex in the ChatGPT desktop app | Orca |
| --- | --- | --- | --- | --- |
| What it is | App for agents you have, one thread per task, own working copy if you choose | Anthropic's app: chat, office tasks, Claude Code | OpenAI's app: ChatGPT and Codex | App for agents you have, each in its own working copy |
| License | MIT | Claude Code: [all rights reserved](https://github.com/anthropics/claude-code/blob/main/LICENSE.md) | [Command line tool](https://github.com/openai/codex): Apache 2.0. App: not on OpenAI's [open source list](https://learn.chatgpt.com/docs/open-source) | [MIT](https://github.com/stablyai/orca) |
| Coding agents | Ten, plus ACP agents | Claude Code | Codex | Any that runs in a terminal |
| Desktop systems | macOS, Windows, Linux | macOS, Windows, [Linux in beta](https://code.claude.com/docs/en/desktop-linux) | macOS, Windows, [Linux in preview](https://learn.chatgpt.com/docs/linux/linux-app) | macOS, Windows, Linux |
| Phone | iOS, Android | [Claude app](https://code.claude.com/docs/en/mobile), iOS, Android | [ChatGPT app](https://learn.chatgpt.com/docs/remote-connections), iOS, Android, with a Mac or Windows PC, by rollout | iOS, Android, [in beta](https://orca.dev/docs/mobile) |
| Price | $0, plus your agents' plans | Chat $0, Claude Code from Pro | Free and Go ($8 a month) "subject to rollout", Plus $20 a month | $0, plus your agents' plans |

## How can you try T3 Code safely?

On a copy, with the approval mode changed first:

1. **Copy a small project** without passwords or customer data.
2. **Install T3 Code** from its download page. Choose **Skip for now** when it offers T3 Connect. Set up one agent, untick the projects it has already selected for import, and add your copy.
3. **Before your first message**, open **Settings > Threads > New threads > Permissions** and choose **Supervised**. Check it in each new thread.
4. **Start small:** "Explain what this folder does. Don't change anything." Say no to any request to push, delete, deploy or pay.
5. **To remove it:** if you used T3 Connect, choose **T3 Connect > Deregister** in your account menu. Then uninstall the app like any other. If your terminal knows the `t3` command, run `t3 uninstall` first. It keeps `.t3/userdata` in your home folder.

Step 3 matters: by default, new threads start in **Full access**, which "runs commands and edits without approval prompts", say the [permission docs](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md). **Supervised** asks before commands and file changes, though some read only actions go ahead, and each agent enforces it in its own way. T3 Code also "is not a sandbox", says its [security file](https://github.com/pingdotgg/t3code/blob/main/SECURITY.md): an agent may reach files outside your copy.

<figure class="mg" data-scene="giftwrap"><img src="/blog/assets/media/what-is-t3-code/giftwrap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A sign on the office wall says Full access. While a person gets coffee, a small agent wraps a parcel in sky blue paper, then the lamp, the chair, the plant and the cat. The person laughs and flips the sign to Supervised. Now the agent holds the paper over the parcel and waits for a nod. Then it wraps the parcel, and asks again before the lamp. Tapping the scene plays it again."><figcaption>Same agent, same paper. One sign decides whether it asks.</figcaption></figure>

## What does T3 Code send out?

By default it sends usage events, say its [telemetry docs](https://github.com/pingdotgg/t3code/blob/main/docs/user/telemetry.md), read 28 Dec 2026. Your code and prompts aren't in them: they go to the AI provider you chose. The default level, **Minimal**, covers things like agent, model, token counts and timings, with hashed IDs. Connection data for T3 Connect is on too. To stop both, choose **Off** in **Settings > General > Privacy & telemetry**. The phone app has its own switches for crash reports and connection data, in **Settings > About T3 Code > Diagnostics**.

<figure class="mg" data-scene="trainspotter"><img src="/blog/assets/media/what-is-t3-code/trainspotter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A long freight train with closed wagons, labelled code and prompts, rolls under a footbridge. On the bridge a small agent in a folding chair makes a pencil mark in a notebook, labelled usage events, for every wagon. A person turns a sign to Off, the agent closes the notebook and pours a cup of tea, and the train rolls on as before. Tapping the scene plays it again."><figcaption>It counts the wagons. It doesn't open them.</figcaption></figure>

[T3 Connect](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md), for remote use, is optional. Your sessions go directly or through a Cloudflare tunnel, not through T3's relay. For alerts on your phone, with **Publish agent activity** on, that relay gets project and thread titles, model names and status.

## Who should take something else?

People who don't need several coding agents in one window:

* **You use one maker's agent:** its own app may be enough. See our [T3 Code alternatives](/blog/t3-code-alternatives/).
* **Your work isn't code:** a chat app may do, or Munder Difflin, a team of agents for all kinds of knowledge work.
* **You want models on your own computer:** the FAQ says "No." Look at [OpenCode](/blog/what-is-opencode/).
* **You want a version 1.0:** T3 Code was at 0.1.18 on 28 Dec 2026. Its README no longer says "Expect bugs", and like any MIT license, its license gives no warranty.

[Munder Difflin](https://harnessmd.com/download?src=what-is-t3-code&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

The makers' pages linked above, read 28 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/what-is-t3-code/motion.css"><script defer src="/blog/assets/media/what-is-t3-code/motion.js"></script>
