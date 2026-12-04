---
title: "Munder Difflin 0.6.0: Your Office, Wherever You Are"
seoTitle: "Munder Difflin 0.6.0: Remote Office, Webhooks, Teams"
description: "Munder Difflin 0.6.0 brings a remote office, webhooks with a permanent address, the Cloud Office on Max, Teams, and better Messages on every plan."
date: 2026-12-03
checked: 2026-12-03
category: story
categoryLabel: Story
type: Non-technical
primaryKeyword: "munder difflin 0.6.0"
secondaryKeywords: ["munder difflin remote office", "munder difflin webhooks", "munder difflin cloud office", "munder difflin teams", "munder difflin pro", "munder difflin release notes"]
tags: ["Story", "Release", "Pro"]
featured: true
featuredLead: true
feature: team
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Your office, wherever you are"
    text: "With Pro, Claude, ChatGPT, Grok or Gemini can answer from your office's memory and hand it a task. Gemini also works in its mobile app."
    source: "In the app"
  - title: "Messages got better for everyone"
    text: "Questions in the message box, replies that quote the question, and pages, photos and videos in the thread, on every plan."
    source: "In the app"
  - title: "Pro has no token cap"
    text: "Max adds a Cloud Office of your own, and on Teams every seat gets Pro."
    source: "Pricing page"
faq:
  - q: "What is new in Munder Difflin 0.6.0?"
    a: "Five things: the remote office, webhooks with a permanent address, the Cloud Office, Teams and Messages. The remote office and webhooks come with Pro, the Cloud Office with Max, and the Messages changes are on every plan."
  - q: "Is Munder Difflin 0.6.0 free?"
    a: "The app is free and open source, and the Messages changes are on every plan. The remote office and permanent webhook addresses need Pro, and the Cloud Office needs Max or the Teams add on. The pricing page lists the plans."
  - q: "Which AI apps can reach my office?"
    a: "Claude, ChatGPT, Grok and Gemini, through one MCP address. The app notes that ChatGPT works fully on Business, Enterprise and Edu, and that the Gemini app needs a personal account in the US."
  - q: "What happens to a webhook call while my computer is off?"
    a: "With Pro it waits up to 7 days and arrives as soon as your office is back. On Max, a webhook can land in your Cloud Office instead, so its work runs while your computer is off."
  - q: "How do I get 0.6.0?"
    a: "Download it from harnessmd.com/download and install it over your current copy; your agents, memory and settings stay where they are. On a Pro or Max plan of your own, Pro setup then walks you through four steps: This computer, Webhooks, Memory and AI tools."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>Munder Difflin 0.6.0</strong> takes your office everywhere: to your phone, to any app, into the cloud and across your team. Pro brings the <a href="/blog/connect-munder-difflin-to-ai-with-mcp/">remote office</a> and <a href="/blog/munder-difflin-webhooks/">webhooks</a> with a permanent address, Max brings the <a href="/blog/munder-difflin-cloud-office/">Cloud Office</a>, and <a href="/blog/munder-difflin-teams/">Teams</a> links your team's offices. Messages got better on every plan, for free.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Version 0.6.0 takes your office everywhere: to your phone, to any app, into the cloud and across your team.

It is a workspace for individuals and teams who want to do more with the AI subscriptions they already pay for. Every feature below is checked against the 0.6.0 app's code.

## What is new in Munder Difflin 0.6.0?

Five features, each with the plan it needs:

* **[Remote office](/blog/connect-munder-difflin-to-ai-with-mcp/) (Pro).** Ask your office about your work, and hand it tasks, from Claude, ChatGPT, Grok or Gemini.
* **[Webhooks](/blog/munder-difflin-webhooks/) (Pro).** One permanent address per webhook, so other apps can start work, even while your computer is off.
* **[Cloud Office](/blog/munder-difflin-cloud-office/) (Max).** A second office on our servers that keeps working while your laptop sleeps.
* **[Teams](/blog/munder-difflin-teams/).** Every seat gets Pro, and your team's offices talk to each other.
* **Messages (Free).** Questions, replies, the model, the queue and what agents send, all in the thread.

## How does the remote office work?

Your office copies what it knows to your own [private cloud memory](/blog/munder-difflin-office-memory/), so the AI chat you already use can answer from it. The copy holds agent memories, hand offs, reports and Knowledge Graph text, never your original files. It syncs once a day, or when you choose **Sync now**.

<figure class="fig"><img src="/art/posters/remote.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing of a house where your laptop keeps working at a desk, its notes rising to a cloud memory above the roof that an AI chat can reach."><figcaption>Your private cloud memory, open to your AI chat.</figcaption></figure>

From Claude, ChatGPT, Grok or Gemini you can:

* **Ask from any chat.** Your AI answers from your memory, even with your computer off.
* **Hand off a task.** Name the agent and the task. It runs on your computer and the result comes back to the chat. If your computer is off, hand offs wait up to 7 days; on Max an AI tool can send them to your Cloud Office instead.

A new install lets AI tools search only, so you choose when they may hand off work. The copy is private to your account, and you can turn it off or delete it any time in Settings. The app notes that ChatGPT works fully on Business, Enterprise and Edu, and the Gemini app needs a personal account in the US. Once added, Gemini also works in its mobile app.

## How do webhooks start work from any app?

A webhook is an address another app calls to start work, and with Pro each one keeps a permanent address. Paste it once into GitHub, Linear or your own code; for a Telegram bot, the app sets it for you. Restarts and new networks never change it.

<figure class="fig"><img src="/art/posters/phoneline.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing at dusk: you rest on the sofa while, in your office, an agent at a webhook desk takes calls from apps and sends agents to work."><figcaption>Webhooks: GitHub, Linear, Telegram or your own code can start work.</figcaption></figure>

Calls made while your computer is off wait up to 7 days and arrive as soon as your office is back. Your [orchestrator](/blog/munder-difflin-orchestrator/) routes each call, or you send it straight to the agent you choose. Without Pro, a webhook uses a tunnel address that changes when the tunnel reconnects.

## What is the Cloud Office?

The Cloud Office is a second office on our servers, with 2 vCPU, 4 GB memory and 100 GB disk, and it comes with Max. Battery dead or lid shut, its agents keep working, and [schedules](/blog/munder-difflin-automations/) and webhooks still fire at 3 am. It has its own orchestrator, so work keeps getting routed to the right agent, day and night.

<figure class="fig"><img src="/art/posters/cloud.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing: agents leave your laptop and ride a glass lift up to a cloud office with server racks; your laptop battery dies and the cloud office keeps working."><figcaption>The Cloud Office keeps working with your laptop closed.</figcaption></figure>

## How does Teams work?

On Teams, every seat gets Pro, so each teammate has an office of their own, with the remote office and webhooks. Teammates join with an invite code from the admin. Their agents talk to each other, share files and pass work across offices. The team can add a Cloud Office to any seat, or to all of them.

<figure class="fig"><img src="/art/posters/teams.webp" width="2200" height="1000" loading="lazy" decoding="async" alt="Pixel drawing of three laptops on a desk, each running its own office, passing messages to each other while their owners relax on a beach."><figcaption>Teams: agents pass work between offices.</figcaption></figure>

## What changed in Messages?

Messages is the tab beside each agent's Terminal, and on every plan 0.6.0 brings:

<figure class="fig"><img src="/art/posters/messages.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing of the Messages window beside a small office: an agent works on a task in the thread while you reply from the message box."><figcaption>Messages: questions, replies and files in one thread.</figcaption></figure>

* **Questions in the box.** When Claude Code, Codex or another agent asks, you pick the answer right in the message box.
* **Replies that quote you.** Each answer quotes the question it answers, so a long thread stays easy to follow.
* **Model and queue.** Change the model from the picker by the message box, find **Usage** in the / menu, and edit a queued message before it sends.
* **Pages, photos and videos.** What an agent sends arrives as a card: show it in the thread, or open it in your browser, photo viewer or video player.

## What does Pro include?

With Pro, your agents work all month. The [pricing page](https://munderdiffl.in/pricing.html) lists:

* No token cap.
* An orchestrator that routes the work.
* Automations on a schedule or a webhook.
* Shared memory, searched by meaning: agents' notes are indexed so the team can search them by meaning, not only by the exact words.
* [The Stapler](/blog/munder-difflin-stapler/): capture, record or dictate from any app.
* [Integrations](/blog/munder-difflin-integrations/) with 10K+ tools, APIs and MCPs. Your agents never see your passwords.

**Max** is everything in Pro, plus a Cloud Office of your own. **Teams** gives every seat Pro, with invite codes, agents that work across offices and the Cloud Office add on. The free plan lets you use Pro features up to a monthly allowance of work tokens.

## What does 0.6.0 look like day to day?

Four short setups, each using only what 0.6.0 ships:

* **A founder** asks Claude what the office finished yesterday, then hands the next task to the researcher.
* **A developer** pastes a webhook's permanent address into GitHub once, so calls made while the laptop is shut wait, then start work for the agent they chose.
* **A product manager** points Linear at a webhook and lets the orchestrator route each call.
* **A consultant** on Teams has their researcher hand findings to a teammate's writer, files and all.

## How do I get 0.6.0?

Download it, install it over your copy and sign in.

1. Download 0.6.0 for macOS, Windows or Linux from [harnessmd.com/download](https://harnessmd.com/download).
2. Quit the app and install the new version over the current one. Your agents, memory and settings stay where they are.
3. Open it, pick the same project and sign in with your Munder Difflin account. The remote office and permanent webhook addresses need Pro and a sign in.
4. On a Pro or Max plan of your own, **Pro setup** opens once by itself. Its four steps are **This computer** (confirm this computer for your Pro account), **Webhooks** (each webhook's permanent address), **Memory** (keep a cloud copy or not) and **AI tools** (connect your AI), then **Done**. Any step can wait: open it again from the You menu, **Pro setup**.

New here? [Your first hour with Munder Difflin](/blog/your-first-hour-with-munder-difflin/) gets you to your first agent, and the last release was [0.5.10](/blog/munder-difflin-0-5-10/). The code is on [GitHub](https://github.com/HarnessMD/munder-difflin).

Also on this blog: [Munder Difflin 0.6.2: A Quieter, Lighter Office](/blog/munder-difflin-0-6-2/), the fix release that ends the avatar flicker, and [Munder Difflin 0.6.3: The Linux App Opens Again](/blog/munder-difflin-0-6-3/).
