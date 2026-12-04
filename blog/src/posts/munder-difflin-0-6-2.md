---
title: "Munder Difflin 0.6.2: A Quieter, Lighter Office"
seoTitle: "Munder Difflin 0.6.2: No Avatar Flicker, Less Idle CPU"
description: "Munder Difflin 0.6.2 ends the avatar flicker and the background loop behind it, cuts idle CPU and memory, and shows one card per office message."
date: 2026-12-04
checked: 2026-12-04
category: story
categoryLabel: Story
type: Non-technical
primaryKeyword: "munder difflin 0.6.2"
secondaryKeywords: ["munder difflin release notes", "munder difflin update", "munder difflin avatar flicker", "munder difflin cpu usage", "munder difflin opencode 2", "munder difflin download"]
tags: ["Story", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "The flicker is gone"
    text: "Avatars repaint only on a real change, and the cloud copy of your office knowledge no longer runs in a loop."
    source: "0.6.2 release notes"
  - title: "Lighter at idle"
    text: "On one 8 GB Mac, measured on 3 Dec 2026, main process CPU at idle fell from 45 to 64% to about 6%, and app memory from 1.9 GB to 1.3 GB."
    source: "Measured on one Mac"
  - title: "One card per message"
    text: "Messages shows each office message as one card that opens to the full text."
    source: "0.6.2 release notes"
faq:
  - q: "What is new in Munder Difflin 0.6.2?"
    a: "It is a fix release. Avatars stop flickering, the cloud copy of office knowledge (Pro) stops looping, settings are written only when they change, memory is indexed again only where it changed, Messages shows one card per office message, and Qwen Code and OpenCode 2 agents get fixes."
  - q: "Why did avatars flicker in 0.6.1?"
    a: "Every settings save repainted every avatar from an empty canvas, even when the avatars had not changed. A looping cloud copy saved settings every few seconds, so in 0.6.1 every avatar blinked about once a second. 0.6.2 fixes both."
  - q: "Is 0.6.2 faster than 0.6.1?"
    a: "On one 8 GB Mac, measured at idle, main process CPU fell from 45 to 64% to about 6%, settings file writes from about 50 a minute to 0, and app memory, agents not counted, from 1.9 GB to 1.3 GB. One Mac is one sample, so yours will show other numbers."
  - q: "How do I update to 0.6.2?"
    a: "With Auto-update on, the app downloads it in the background and waits for you to choose Restart to update; it never restarts on its own. Or download it from harnessmd.com/download, quit the app and install the new version over the current one."
  - q: "Do I keep my agents when I update?"
    a: "Yes. Installing over your current copy keeps your agents, memory and settings where they are."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>Your office now sits quiet when nothing is happening.</strong> Avatars stop flickering, and the background loop behind the flicker is gone. On one 8 GB Mac, measured on 3 Dec 2026, main process CPU at idle fell from <strong>45 to 64%</strong> to <strong>about 6%</strong>, and app memory from <strong>1.9 GB</strong> to <strong>1.3 GB</strong>. Messages shows <strong>one card per office message</strong>, and Qwen Code and OpenCode 2 agents get fixes. All of it is in Munder Difflin 0.6.2.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Version 0.6.2 went live on 4 Dec 2026, a day after 0.6.1, and it is a fix release.

Everything below comes from the 0.6.2 release notes, plus one Mac we measured before and after the update.

## Why did avatars flicker in 0.6.1?

Two bugs met. The window repainted every avatar from an empty canvas on each settings save, even when the avatars had not changed. And the [cloud copy of your office knowledge](/blog/munder-difflin-office-memory/), a Pro feature, could run in a loop.

When a copy could not run, for example because this month's allowance was used up, saving that failure started it again at once. Every few seconds it made a full copy of the office notes in a temporary folder, called the server and saved your settings up to three times. Each save repainted every avatar, so in 0.6.1 every avatar blinked about once a second.

0.6.2 fixes both sides:

* **Avatars repaint only on a real change,** and an avatar is never shown empty while it repaints.
* **A copy that cannot run waits for its next turn.** One stopped by a used up allowance waits until the allowance resets.
* **A settings save that changes nothing writes nothing,** and tells no window.

## How much lighter is 0.6.2 at idle?

We measured one 8 GB Mac that runs our own office: 0.6.1 on 3 Dec with 6 agents awake, then 0.6.2 the same night with 5 awake. Samples were taken once a minute with the Mac's own tools, ps and top.

<figure class="mg" data-scene="meters"><img src="/blog/assets/media/munder-difflin-0-6-2/meters.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Chart on white, measured on one 8 GB Mac, with lilac bars for 0.6.1 and mint bars for 0.6.2. Main process CPU at idle: 45 to 64% against about 6%. Settings file writes a minute: about 50 against 0. App memory, agents not counted: 1.9 GB against 1.3 GB. The bars grow one row at a time; a tap plays them again."><figcaption>Measured on one 8 GB Mac: 0.6.1 against 0.6.2, at idle.</figcaption></figure>

| Measured on one 8 GB Mac, 3 Dec 2026 | 0.6.1 | 0.6.2 |
|---|---|---|
| Main process CPU at idle | 45 to 64% | about 6% |
| Main window CPU at idle | 25 to 66% | 8% (median) |
| Settings file writes a minute | about 50 | 0 |
| App memory, agents not counted | 1.9 GB | 1.3 GB |

One Mac is one sample, so yours will show other numbers. After five agents woke, worked and fell asleep again, the main process read 17 to 25%, still well under 0.6.1 at idle. Awake agents are now the biggest cost: on that Mac, each awake Claude Code agent took 640 to 710 MB.

## Why does the app start lighter?

Memory is no longer indexed again after every restart. What was indexed is saved and read at start, so only what changed is indexed again. Agents you archived are no longer indexed, and what was indexed before stays searchable.

On the Mac we measured, 0.6.1 indexed every agent the office had ever had, 209 of them, for 26 to 38 minutes after each start. In its first 45 minutes, 0.6.2 indexed 3.

## What changed in Messages?

Messages shows each office message as one card. Each card says whether it came in or went out, who it is from and who it is for, its type in plain words, its title and one line. It opens to the full text.

<figure class="mg" data-scene="cards"><img src="/blog/assets/media/munder-difflin-0-6-2/cards.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on a soft lilac panel. A reply with a yellow avatar sits at the top, apart from the cards. Below it, two message cards, each with an arrow for in or out, a sky chip and a lilac chip for who it is from and who it is for, a yellow type chip, a bold title line and one line of text. The first card opens to its full text, pushing the second down, then folds again; a tap plays it again."><figcaption>One card per office message, and replies to you on their own.</figcaption></figure>

The [orchestrator](/blog/munder-difflin-orchestrator/)'s answers to you now show as replies of their own, not folded inside the message that started them. The second row with an agent's folder name and the "Sent:" line are gone. In the Inbox, the Webhooks section now opens at the latest request.

## Which agent engines got fixes?

Two engines get fixes in 0.6.2: Qwen Code and OpenCode 2.

* **Qwen Code.** A message to a Qwen Code agent no longer waits forever behind one it already took. A message that arrives while the agent is busy is delivered once its earlier one is done.
* **OpenCode 2.** OpenCode 2.2 and 2.4 refused the options the app started them with and quit at once. 0.6.2 reads the OpenCode version once and starts 2.x its way, each agent with a server of its own. The agents take messages; their tool activity and questions do not reach the app yet.

## How do I get 0.6.2?

Let the app update itself, or install it by hand.

* **With Auto-update on** in Settings, General, the app checks for updates every 6 hours, downloads 0.6.2 in the background and waits for you. Choose **Restart to update**; it never restarts on its own.
* **By hand,** download 0.6.2 from [harnessmd.com/download](https://harnessmd.com/download). Quit the app, install the new version over the current one, open it and pick the same project. Your agents, memory and settings stay where they are.

New here? [Your first hour with Munder Difflin](/blog/your-first-hour-with-munder-difflin/) gets you to your first agent, and the last release post was [0.6.0](/blog/munder-difflin-0-6-0/), with the remote office, webhooks and the Cloud Office. The code is on [GitHub](https://github.com/HarnessMD/munder-difflin).

<link rel="stylesheet" href="/blog/assets/media/munder-difflin-0-6-2/motion.css"><script defer src="/blog/assets/media/munder-difflin-0-6-2/motion.js"></script>
