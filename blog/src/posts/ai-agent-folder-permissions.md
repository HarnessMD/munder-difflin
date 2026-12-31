---
title: "AI Agent Folder Permissions: Keep Temps to Your Own Folders"
seoTitle: "AI Agent Folder Permissions: Keep Temps to Your Folders"
description: "AI agent folder permissions in Munder Difflin 0.6.4: temps are kept to your project folders, and a request for another folder waits for your yes."
date: 2026-12-21
checked: 2026-12-21
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "ai agent folder permissions"
secondaryKeywords: ["restrict ai agent to a folder", "limit ai agent file access", "munder difflin temps", "ai agent approve folder access", "which folders can ai agents use"]
tags: ["Guides", "Temps", "Safety", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Temps stay in your folders"
    text: "A temp an agent asks for starts only in your project folders, an agent's own folder or the office's shared folders."
    source: "0.6.4 release notes"
  - title: "Another folder waits for you"
    text: "A request for another folder waits in your Inbox until you approve or reject it. Only your click counts."
    source: "0.6.4 release notes"
  - title: "Some folders are always refused"
    text: "Among others, the office's own folders, your whole home folder and system folders are refused every time."
    source: "0.6.4 release notes"
faq:
  - q: "Which folders can a temp use in Munder Difflin 0.6.4?"
    a: "Your project folders, an agent's own folder and the office's shared folders. A request for another folder on this computer waits in your Inbox until you approve or reject it, unless it is one that is always refused."
  - q: "What happens when I approve a folder?"
    a: "The folder becomes one of your project folders and the waiting temp starts. If two requests were waiting for the same folder, both start."
  - q: "Which folders are always refused?"
    a: "Among others, the office's own folders, your whole home folder and system folders. These are refused at once and never reach your Inbox."
  - q: "Can a temp request change its own permissions?"
    a: "No. Of the engine's settings, a request chooses only the engine, the model and the effort. Permission and sandbox settings come from your settings, and a request can never ask for wider ones."
  - q: "Does this change how I start temps?"
    a: "No. Temps in your own folders start as before, whether they come from an agent, a saved agent file, Slack, a webhook or Office Connect."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>From Munder Difflin 0.6.4, a temp starts only in your project folders, an agent's own folder or the office's shared folders.</strong> When an agent asks for a temp in another folder on this computer, the request waits in your Inbox, unless it is one that is always refused. Choose <strong>Approve</strong> and the folder becomes a project folder and the temp starts. Choose <strong>Reject</strong> and nothing starts.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. From 0.6.4 it sets AI agent folder permissions for temps: a temp works in your folders, or it waits for your yes, unless the folder is one that is always refused.

This page follows the 0.6.4 release notes, checked on 21 Dec 2026. It is one of the tutorials for [Munder Difflin 0.6.4](/blog/munder-difflin-0-6-4/).

## What is a temp?

A temp is a short lived agent started for one job. It does the job, reports back and is closed.

Your [orchestrator](/blog/munder-difflin-orchestrator/) can start a temp for a one off job, and other agents can ask for one too. That is the part 0.6.4 puts limits on: where a temp an agent asked for may start, and on what.

## Where can a temp start?

In three kinds of folder, all of them yours.

<figure class="mg" data-scene="map"><img src="/blog/assets/media/ai-agent-folder-permissions/map.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Where a temp may start. On the left, three mint folders marked Project folders, The agent's own folder and Shared folders, each with a check. On the right, three lilac folders marked The office's own folders, Your whole home folder and System folders, each behind a small barrier. A small yellow token marked temp slides to the mint side. A tap plays it again."><figcaption>Mint folders are open to temps. Lilac folders are refused every time.</figcaption></figure>

| A temp may start in | Always refused, among others |
|---|---|
| Your project folders, and folders inside them | The office's own folders |
| An agent's own folder | Your whole home folder |
| The office's shared folders | System folders |

The refusals win. If your office happens to sit inside one of your project folders, the office's own folders are still refused.

## What happens when an agent asks for another folder?

The request waits in your Inbox until you approve or reject it. That temp does not start in the meantime. Other requests go on.

<figure class="mg" data-scene="wait"><img src="/blog/assets/media/ai-agent-folder-permissions/wait.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Another folder waits for your yes. A paper slip marked temp request slides to a desk tray marked Inbox and stops. Two buttons sit beside it, Approve and Reject. When Approve is pressed, the folder beside the tray turns mint with a tag reading project folder and the slip moves on. Pressing Reject sends the slip back. The buttons can be tapped."><figcaption>Try both buttons. Approve makes the folder a project folder. Reject starts nothing.</figcaption></figure>

1. **Open your Inbox.** You get one line for each folder, and it names the agent and the folder.
2. **Choose Approve** if the agent should work there. The folder becomes one of your project folders, and every temp waiting for it starts.
3. **Choose Reject** if it should not. The waiting request is refused, and a later request for that folder is refused at once.

A few details that make this calmer than it sounds:

* **One line, not ten.** A second request for the same folder shares the line.
* **It survives a restart.** A request that was waiting is still waiting, with its line, after the app restarts.
* **Only your click counts.** No file and no agent can approve a folder for you.

## What can a temp request choose?

Of the engine's settings, a request chooses only three: the engine, the model and the effort.

<figure class="mg" data-scene="slip"><img src="/blog/assets/media/ai-agent-folder-permissions/slip.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line What a request may choose. A paper request slip lists five rows. Engine, Model and Effort each get a mint check in turn. The last two rows, Permissions and Sandbox, turn lilac with a small tag reading from your settings. A tap plays it again."><figcaption>A request picks the engine, model and effort. The rest comes from your settings.</figcaption></figure>

The engine has to be one you have set up. Permission and sandbox settings come from your own settings, and a request can never ask for wider ones. So an agent cannot hand a temp more freedom than you gave the office.

## What does a refusal say?

It says why. A refused request starts nothing, and the agent that asked is told which rule stopped it and what is allowed.

That matters for the agent as much as for you. An agent that knows the rule can ask again for a folder that is allowed, instead of trying the same thing twice.

## Does this change how I start temps?

No. Temps in your own folders start as before, whether the request came from an agent, a saved agent file, Slack, a webhook or Office Connect.

You will also see a new kind of line in your Inbox when an agent asks for a folder you never gave it.

## When does this not help?

It does not help with what an engine does inside a folder you allowed. These limits cover where a temp starts and which engine it runs on.

Three more limits:

* **Inside the folder, your engine's rules apply.** [Running AI agents safely](/blog/agent-security-and-sandboxing/) covers permission modes and sandboxing.
* **It is about temps.** This page does not cover the lasting agents you hire.
* **The Inbox line is for folders on this computer.**

For limits beyond folders, use our [AI agent permissions checklist](/blog/openai-eim1/).

New to the app? [How to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) gets you to a first office. If an engine keeps asking you the same question, [why Claude Code keeps asking for permission](/blog/why-does-claude-code-keep-asking-for-permission/) explains the engine's side. Temps are still the eager new hires of the office. They now have a badge that opens the right doors.

<link rel="stylesheet" href="/blog/assets/media/ai-agent-folder-permissions/motion.css"><script defer src="/blog/assets/media/ai-agent-folder-permissions/motion.js"></script>
