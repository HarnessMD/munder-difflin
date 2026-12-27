---
title: "Munder Difflin Talk: Ask Your Office Memory by Voice"
seoTitle: "Munder Difflin Talk: Ask Your Office Memory by Voice"
description: "In Munder Difflin 0.6.4, Talk answers from your cloud memory, read only, with this computer's notes behind it. How to ask, and what it says back."
date: 2026-12-21
checked: 2026-12-21
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "munder difflin talk memory"
secondaryKeywords: ["munder difflin talk mode", "voice assistant that knows my notes", "ask ai agents by voice", "munder difflin cloud memory", "what did we decide ai"]
tags: ["Guides", "Talk", "Memory", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Cloud first, computer behind it"
    text: "With Pro and the cloud copy on, Talk searches your cloud memory first. When the cloud is off, slow or has no match, it answers from this computer."
    source: "0.6.4 release notes"
  - title: "It only reads"
    text: "The memory search reads your notes and never changes them."
    source: "0.6.4 release notes"
  - title: "It names its source"
    text: "Talk says whose notes an answer comes from and how old it is."
    source: "0.6.4 release notes"
faq:
  - q: "Can Munder Difflin Talk answer from my memory?"
    a: "Yes. From 0.6.4 it also searches your cloud memory. With Pro and the cloud copy on, Talk searches it first and says whose notes an answer comes from and how old it is. With the cloud copy off, Talk searches this computer."
  - q: "Can the memory search change or delete my notes?"
    a: "No. The search only reads."
  - q: "What do I need for Talk to search my cloud memory?"
    a: "Pro, with the cloud copy on. Without them Talk still answers, from the notes on this computer."
  - q: "How long does Talk take to answer from memory?"
    a: "When the cloud is off, slow or has no match, it answers from this computer within three seconds. The cloud search gets 2.5 seconds of that."
  - q: "Why did Talk not find a note an agent just wrote?"
    a: "A new note reaches your cloud memory at the next copy. Until then it is only on this computer, which Talk searches when the cloud has no match."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>Start Talk and ask "What do we know about the pricing page?" or "What did we decide about the launch date?"</strong> In Munder Difflin 0.6.4, with Pro and the cloud copy on, Talk searches your cloud memory first, read only, and says whose notes the answer comes from and how old it is. With the cloud copy off, it searches this computer.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. From 0.6.4, Munder Difflin Talk also answers from your cloud memory: with Pro and the cloud copy on, it searches the cloud first.

This page follows the 0.6.4 release notes, checked on 21 Dec 2026. It is one of the tutorials for [Munder Difflin 0.6.4](/blog/munder-difflin-0-6-4/).

## What does Talk search now?

It searches your cloud memory first, with the notes on this computer behind it. Before 0.6.4, Talk searched this computer only and never reached the cloud copy.

<figure class="mg" data-scene="route"><img src="/blog/assets/media/munder-difflin-talk-memory/route.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Cloud first, this computer behind it. A speech bubble reading What did we decide? leaves a microphone and travels up to a sky blue cloud marked cloud memory and tagged asked first, while a second dotted line runs to a small computer marked this computer. An answer bubble comes back from the cloud with a tag reading whose notes, how old. A tap plays it again."><figcaption>One question, two places to look. The cloud is asked first.</figcaption></figure>

Your office memory is what your agents have written down as they work. The cloud copy is an optional private copy of its text, and [Munder Difflin Office Memory](/blog/munder-difflin-office-memory/) explains how to turn it on. It needs Pro.

## How do I ask Talk about my memory?

Start Talk and ask in plain words what the office knows about something.

1. **Turn the cloud copy on** if you want Talk to search it. Without it, Talk searches this computer.
2. **Start Talk** with your orchestrator, the way you already do. [How to brief your orchestrator](/blog/how-to-talk-to-your-orchestrator/) covers Talk for a first timer.
3. **Ask a memory question.** Good shapes are "What do we know about X?" and "What did we decide about X?"
4. **Listen for the source.** Talk says whose notes the answer comes from and how old it is.

Lines to copy:

```
What do we know about the pricing page?
What did we decide about the launch date?
Who looked into the refund policy, and what did they find?
```

A few habits make the answers better. This is advice from how search works, not a rule of the app:

* **Name the thing.** "The pricing page" finds more than "that page we talked about".
* **Ask one thing at a time.** Two questions in one breath can get one blurred answer.
* **Ask who.** "Who looked into it?" points you to the agent to brief next.

The source matters more than it sounds. Knowing whose notes an answer comes from, and how old they are, tells you whether to trust it or to ask that agent for a fresh look.

## How fast does it answer?

Within three seconds when it has to fall back to this computer. The cloud search gets 2.5 seconds, and this computer is searched at the same time.

<figure class="mg" data-scene="clock"><img src="/blog/assets/media/munder-difflin-talk-memory/clock.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Three seconds, at most. Two bars, a sky blue one marked cloud and a yellow one marked this computer, fill together along a scale from 0 to 3 seconds. A flag at 2.5 seconds reads cloud time is up, and the cloud bar stops there. A mint pill reads Answer within three seconds. A tap plays it again."><figcaption>Both searches start together. After 2.5 seconds Talk stops waiting for the cloud.</figcaption></figure>

So a slow network does not leave you waiting in silence. When the cloud is off, slow or has no match, Talk answers from this computer.

## Can the memory search change my notes?

No. The search only reads.

<figure class="mg" data-scene="source"><img src="/blog/assets/media/munder-difflin-talk-memory/source.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line The memory search only reads. An open notebook with lines of notes sits under a magnifying glass that moves across it. A pencil beside the notebook stays in a holder with a small label reading not used. An answer card rises from the notebook carrying two tags, one reading whose notes and one reading how old. A tap plays it again."><figcaption>Talk looks things up and names the source. The pencil stays where it is.</figcaption></figure>

Talk can still act on the office in its usual ways. What is new in 0.6.4 is the cloud search, and the search never changes a note.

## What if I do not have Pro or the cloud copy?

Talk still answers, from this computer. With the cloud copy off, Talk searches the notes on this computer and nothing else. That needs no cloud setup: Talk searched this computer before 0.6.4 too.

| Your setup | Where Talk looks |
|---|---|
| Pro, cloud copy on | Cloud memory first, then this computer |
| Cloud copy off | This computer |
| Cloud slow or no match | This computer, within three seconds |

## When does this not help?

It does not help for things nobody wrote down. Talk searches notes. A decision made in a call and never noted is not there to find.

Three more limits:

* **Very new notes.** A note reaches your cloud memory at the next copy. Until then it is only on this computer.
* **It is a search, not a report.** For "write me a summary of the launch", brief your [orchestrator](/blog/munder-difflin-orchestrator/) in Messages and let an agent do the work.
* **The cloud search needs Pro.** Without Pro and the cloud copy, the search covers this computer only.

New to the app? [How to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) gets you to a working office first. For why voice suits this kind of question, see [voice as a control plane for agent fleets](/blog/voice-as-a-control-plane-for-agent-fleets/). Asking a room "what did we decide?" finally gets an answer that says whose notes it came from.

<link rel="stylesheet" href="/blog/assets/media/munder-difflin-talk-memory/motion.css"><script defer src="/blog/assets/media/munder-difflin-talk-memory/motion.js"></script>
