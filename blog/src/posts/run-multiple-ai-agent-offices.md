---
title: "How to Run Multiple AI Agent Offices Side by Side"
seoTitle: "How to Run Multiple AI Agent Offices Side by Side"
description: "Run two or more Munder Difflin offices side by side from 0.6.4. Each folder opens in its own window, and closing one leaves the others working."
date: 2026-12-21
checked: 2026-12-21
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "run multiple ai agent offices"
secondaryKeywords: ["munder difflin multiple offices", "two ai agent teams on one computer", "separate ai agents for each client", "munder difflin open an office", "ai agent workspace per client"]
tags: ["Guides", "Offices", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "One folder, one office"
    text: "Each office folder opens in its own window with its own agents, schedules and settings."
    source: "0.6.4 release notes"
  - title: "Close one, keep the rest"
    text: "Closing, quitting or a crash in one office leaves the others running with their agents, schedules and messages."
    source: "0.6.4 release notes"
  - title: "Updates bring them back"
    text: "An update lists the offices it will close, closes them, and opens them again on the new version."
    source: "0.6.4 release notes"
faq:
  - q: "Can I run two Munder Difflin offices at the same time?"
    a: "Yes, from 0.6.4. Two or more office folders open side by side, each in its own window, and none is the parent of another. Closing one leaves the others running."
  - q: "How do I open a second office?"
    a: "In the app, choose File, then Open an Office. The folder you open gets its own window, with its own agents and schedules."
  - q: "Do two offices share agents or messages?"
    a: "No. Each office has its own agents, memory and tasks, and agents in another office do not see your messages. Updates, dictation and the lid switch are the only settings all offices share."
  - q: "What happens to my offices when the app updates?"
    a: "The update lists the offices it will close, closes them, and opens them again on the new version. If it is cut off, the next start offers the offices that were open."
  - q: "Can I open the same folder twice?"
    a: "No. One folder is one office. A lock left behind by an office that is gone clears by itself, so the folder opens again."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>In Munder Difflin 0.6.4, choose File, then Open an Office, and open a second folder.</strong> It gets its own window, with its own agents, schedules and settings. Close, quit or crash one office and the others keep working. Before you update from 0.6.3 or earlier with more than one office open, quit all of them first.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. From 0.6.4 you can run multiple AI agent offices side by side, and each office runs on its own.

This page follows the 0.6.4 release notes, checked on 21 Dec 2026. It is one of the tutorials for [Munder Difflin 0.6.4](/blog/munder-difflin-0-6-4/).

## What is an office, and why run more than one?

An office is one folder that holds a team: its agents, their memory and their tasks. Running more than one keeps work apart that should stay apart, for example one office for each client, or one for the company and one for your own projects.

<figure class="mg" data-scene="windows"><img src="/blog/assets/media/run-multiple-ai-agent-offices/windows.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line One folder, one office. Two folders, a blue one marked Client A and a lilac one marked Client B, each open into its own small building with lit windows. A dotted wall stands between the buildings, and a pill under each reads own agents, own schedules. A tap plays it again."><figcaption>Each folder opens as an office of its own. Agents and messages do not cross the wall.</figcaption></figure>

Agents in another office do not see your messages. Each office keeps its own [orchestrator](/blog/munder-difflin-orchestrator/), the agent you brief and that hands the work out.

## How do I open a second office?

Choose **File**, then **Open an Office**. The folder you open gets its own window and runs as its own office.

1. **Update first.** You need 0.6.4. If you are on 0.6.3 or earlier with more than one office open, quit all of them, open the app again, and update from the office that opens.
2. **Open the office.** Choose **File**, then **Open an Office**. Any folder on your list can open alone. No office is the parent of another.
3. **Set up what does not carry over.** A folder that opens as an office of its own for the first time keeps its agents, memory and tasks, and starts with a copy of your main office's general settings. Set up its schedules, Slack, webhooks, Integrations keys, repositories and token limits again there.
4. **Work as usual.** Brief each office's orchestrator in its own window.

When no office is open and two or more folders are on your list, a start window asks which one to open, with a box to skip it. It does not show when you sign in to the computer or after an update.

## What happens when I close one office?

Nothing happens to the others. Closing, quitting or a crash in one office leaves the rest running with their agents, schedules and messages.

<figure class="mg" data-scene="close"><img src="/blog/assets/media/run-multiple-ai-agent-offices/close.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Close one. The others keep working. Three small buildings stand in a row with lit yellow windows. The middle one closes and its windows go pale, while a small mint dot keeps bouncing over each of the two that stay lit. Tapping a building closes or opens it."><figcaption>Tap a building to close it. The other two never notice.</figcaption></figure>

Some work is done once for the whole computer: update checks, dictation into other apps and the lid switch. When the office that was doing it closes, another open office takes over. A sign in or checkout link reaches the office that asked for it. Pro stays Pro with several offices open.

## What do offices share, and what stays separate?

Almost everything is separate. Three settings are shared.

| Each office has its own | All offices share |
|---|---|
| Agents, memory and tasks | Updates |
| Schedules, Slack and webhooks | Dictation |
| Integrations keys, repositories and token limits | The lid switch |
| An orchestrator | |

Schedules belong to the office they were made in, so an [automation](/blog/munder-difflin-automations/) you want in two offices is set up twice.

## What happens to my offices during an update?

The update lists the offices it will close, closes them, and opens them again on the new version.

<figure class="mg" data-scene="update"><img src="/blog/assets/media/run-multiple-ai-agent-offices/update.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line An update closes every office, then opens them again. Two buildings with lit windows go pale together while a yellow bar fills between them, then both light up again with a small flag reading 0.6.4 on each roof. A mint pill reads Both offices are back. A tap plays it again."><figcaption>An update takes every open office down and brings each one back.</figcaption></figure>

If the update is cut off, the next start offers the offices that were open. With an update you install by hand, such as the Windows portable app, you close and open the offices yourself.

## When does running several offices not help?

It does not help when two teams need to talk to each other. Offices are kept apart on purpose, so agents that must pass work between them belong in one office.

Three more limits to know:

* **One folder is one office.** The same folder cannot be open twice. A lock left by an office that is gone, also one from an older version, clears by itself.
* **Setup is repeated.** Schedules, Slack, webhooks, Integrations keys, repositories and token limits are set up in each office.
* **Your computer still has to be on.** For an office that keeps working with the computer off, see the [Cloud Office](/blog/munder-difflin-cloud-office/).

New to the app? [How to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) gets you to a first office. Then come back and open the second one. One office was a team. Two is, at last, a company with departments that do not read each other's mail.

<link rel="stylesheet" href="/blog/assets/media/run-multiple-ai-agent-offices/motion.css"><script defer src="/blog/assets/media/run-multiple-ai-agent-offices/motion.js"></script>
