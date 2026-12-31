---
title: "Munder Difflin Office Memory: Shared Memory, Searched by Meaning"
seoTitle: "Munder Difflin Office Memory: Search It From Any AI"
description: "Munder Difflin Office Memory lets your agents share notes searched by meaning, with a private cloud copy your AI can search while your computer is off."
date: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin office memory"
secondaryKeywords: ["munder difflin memory", "munder difflin cloud copy", "shared memory for ai agents", "search agent memory from claude", "mempalace semantic memory"]
tags: ["Guides", "Memory", "Pro"]
feature: team
takeaways:
  - title: "Agents recall by meaning"
    text: "With MemPalace installed, every agent can search what the whole team wrote down by meaning, not only by the exact words."
    source: "In the app"
  - title: "A text only cloud copy"
    text: "Pro keeps a private copy of notes, hand offs, tickets, recent work and Knowledge Graph text, and you can turn it off or delete it any time."
    source: "In the app"
  - title: "Ask with your computer off"
    text: "Claude, ChatGPT, Grok or Gemini can search the cloud copy while your computer is off."
    source: "In the app"
faq:
  - q: "What is Munder Difflin Office Memory?"
    a: "It is the memory your agents share, plus a private cloud copy of its text. Agents search it by meaning on your computer, and your AI app can search the cloud copy while your computer is off."
  - q: "What goes into the cloud copy?"
    a: "Text only: agent rules and notes, hand offs, tickets and the plan, work made in the last 7 days, and Knowledge Graph text. Keys, passwords, email addresses, phone numbers and card numbers are removed first. Original files and old notes stay on your computer."
  - q: "How do I turn the cloud copy off?"
    a: "Open Memory, press Privacy and sync, and press Turn copying off. The copy already made stays, and AI tools can still search it, until you press Delete cloud copy."
  - q: "Which plan do I need?"
    a: "The cloud copy needs Pro on this computer: Pro, Max or a Teams seat. The free monthly allowance does not turn it on. The pricing page lists shared memory, searched by meaning, under Pro."
  - q: "Does my computer need to be on?"
    a: "Only to sync. The app on your computer makes the copy, once a day unless you change it. Searching the cloud copy from your AI app works with your computer off."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Munder Difflin Office Memory is the memory your agents share, and they search it by meaning. On Pro, a private cloud copy of its text lets Claude, ChatGPT, Grok or Gemini search it while your computer is off.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its Office Memory is what your agents remember, searched by meaning, plus a private cloud copy on Pro that your AI app can search while your computer is off.

The cloud copy is new in [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/). New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## What does Office Memory bring?

Office Memory brings recall by meaning, one screen for what your agents know, a text only cloud copy, and search with your computer off.

<figure class="fig"><img src="/blog/assets/media/munder-difflin-office-memory/hero.png" width="1600" height="900" loading="lazy" decoding="async" alt="Pixel drawing of an office under a cloud labelled Office Memory, where a magnifying glass searches linked notes for the question What did we decide on pricing?"><figcaption>Office Memory answers What did we decide on pricing?</figcaption></figure>

1. **Recall by meaning.** In the app's words, "Agents' notes are indexed so the team can search them by meaning, not only by the exact words."
2. **One screen for what they know.** **Memory** in the sidebar lists recent rules, notes, tickets and work made, by person. Its box, "Search or ask the whole office", filters by kind, agent and date, and **Correct** fixes a rule or note in its file.
3. **A cloud copy, text only.** The app sends "Agent memories, handoffs, reports and Knowledge Graph text. No original files." Keys, passwords, email addresses, phone numbers and card numbers are removed first, and the text goes to [Supermemory](https://supermemory.ai), "encrypted in transit and at rest."
4. **Search with your computer off.** Claude, ChatGPT, Grok or Gemini can search the cloud copy while your computer is off; when it is on, your computer answers. [Connect your AI with MCP](/blog/connect-munder-difflin-to-ai-with-mcp/) covers that setup.

## How do agents search memory?

Agents search it with one command, `md-memory`, which the app gives every agent while MemPalace is installed and **Cross-session recall** is on. They run it when a task needs the past, not at the start of every task:

```bash
md-memory search "flaky login test"
md-memory search "flaky login test" --wing <agent-id>
```

The first searches the whole team; `--wing` keeps it to one agent. The app mines each agent's `memory.md` into the store by itself, so a durable fact written there becomes searchable by every agent. For how the store works, read [how agents remember](/blog/how-agents-remember-semantic-memory/).

## How do you set up Office Memory?

You set it up in Settings and on the Memory screen, in this order.

1. Press **Settings** at the foot of the sidebar and open **Prerequisites**. Press **Check now**. Under **Memory layer**, MemPalace reads **Found** or **Not found**. If not found, press **copy** beside its install command and run it in a terminal; it needs [uv](https://docs.astral.sh/uv/) first.
2. Still in **Settings**, open **Memory & Knowledge**. Under **Search across memory**, **Cross-session recall** shows **on** by default. Set **Search language** to **Fast** for English or **Multilingual** for every language.
3. Open **Memory** in the sidebar and press **Privacy and sync** at the top right. If the **Cloud copy** card says **This computer is not confirmed yet**, press **Confirm this computer** first; nothing is copied until you do. Then press **Turn on**.
4. Under **What the cloud keeps**, leave each kind on or switch it off: **Rules and notes**, **Tickets and the plan**, **Work made, last 7 days**, **Company documents** and **Work in progress**. **Old notes** stay on this computer.
5. Under **How long the cloud keeps notes**, pick **Everything**, **Last 12 months** or **Last 3 months**. Older notes leave the cloud copy and stay on your computer.
6. The first copy starts when you turn it on, and **Sync now** copies at once. After that it copies once a day; change the schedule in **Automations**.

The same switch sits in **Settings**, **Memory & Knowledge**, as **Keep a cloud copy**.

### How do you turn the cloud copy off or delete it?

Press **Turn copying off** on the **Cloud copy** card. The copy already made stays, and AI tools can still search it, until you press **Delete cloud copy** and confirm. That removes every document from Supermemory; your files on this computer stay.

## What do people set up day to day?

People pair the cloud copy with a few switches, or lean on search by meaning on their own computer.

**A founder** asks Claude on their phone, laptop shut: "What did we decide on pricing?" The cloud copy is on with **Rules and notes** and **Work in progress** kept. The answer comes from the agents' notes and hand offs that mention the decision. A decision made after the last sync is not in the copy yet, so they press **Sync now** before leaving.

**A developer** wants agents to stop solving the same bug twice. With MemPalace installed, each agent writes its fixes to its `memory.md`. Weeks later, a new agent on the same code runs `md-memory search` with a few words about the bug and gets back the notes closest in meaning.

**A consultant** wants one client's notes out of the cloud copy. Under **Forget a topic**, they type the client's name, press **Find**, and confirm to forget the notes it lists. Those notes are never sent again, the rest of the office keeps syncing, and **Last 3 months** keeps the copy short. A new note about the client syncs as usual, so they run **Find** again after a busy week.

**A product manager** wants this week's tickets without opening the board. In **Memory**, they search the whole office, pick **Tickets** and set the date to **Last 7 days**. Each hit shows a short passage; opening one puts the source beside the results with **Open ticket**. The search runs on this computer.

**An analyst** writes notes in Spanish and English. They set **Search language** to **Multilingual**, which downloads a larger model, so agents can search notes in either language by meaning.

## Which plan do you need, and must your computer be on?

The cloud copy needs Pro on this computer, from Pro, Max or a Teams seat, and your computer needs to be on only to sync. The free plan lets you use Pro features up to a monthly allowance of work tokens. That allowance opens the Pro view, not the cloud copy.

* The app checks for a live Pro licence or a Teams seat before it turns copying on, and Max includes Pro. On Free, **Privacy and sync** shows **Forget and privacy** with **See Pro plans**.
* The pricing page lists "Shared memory, searched by meaning" under Pro. Search by meaning runs on your computer once MemPalace is installed.
* The app on your computer makes the copy, so a sync needs your computer on. Searching the copy from your AI app does not.
* Up to 50 MB of text a month goes up, and the first copy counts. Past the limit, changes copy after the monthly reset.
* When Pro ends, the cloud copy is deleted after 30 days.

Plans are on the [pricing page](https://munderdiffl.in/pricing.html). For schedules, see [automations](/blog/munder-difflin-automations/); for an office that runs while you sleep, see the [Cloud Office](/blog/munder-difflin-cloud-office/); for teammates, see [Teams](/blog/munder-difflin-teams/).
