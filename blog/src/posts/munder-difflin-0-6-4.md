---
title: "Munder Difflin 0.6.4: Run Several Offices Side by Side"
seoTitle: "Munder Difflin 0.6.4: Offices Side by Side, Projects, Engine Install"
description: "Munder Difflin 0.6.4 runs two or more offices side by side, adds projects and due dates to the task board, and installs your AI engine with no terminal."
date: 2026-12-21
checked: 2026-12-21
category: story
categoryLabel: Story
type: Non-technical
primaryKeyword: "munder difflin 0.6.4"
secondaryKeywords: ["munder difflin release notes", "munder difflin multiple offices", "munder difflin projects", "munder difflin due dates", "munder difflin engine install", "munder difflin talk memory"]
tags: ["Story", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Offices side by side"
    text: "Each office folder opens in its own window and runs on its own. Closing one, or a crash in it, leaves the others working."
    source: "0.6.4 release notes"
  - title: "Projects and due dates"
    text: "Group cards into projects, give a card a due date, and see what is done, left, blocked and late in each project."
    source: "0.6.4 release notes"
  - title: "No terminal to get an engine"
    text: "A guide in the app installs Claude Code, Codex or Antigravity on Mac, Windows and Linux, with no terminal and no admin password."
    source: "0.6.4 release notes"
faq:
  - q: "What is new in Munder Difflin 0.6.4?"
    a: "Five main things. You can run two or more offices side by side. The task board has projects and due dates. A guide installs Claude Code, Codex or Antigravity for you with no terminal. Talk answers from your cloud memory. Temps are kept to your project folders and engines. A long list of fixes comes with them."
  - q: "Can I run two Munder Difflin offices at the same time?"
    a: "Yes, from 0.6.4. Each folder opens in its own window and runs on its own, so closing one, or a crash in it, leaves the others working. An update names the offices it will close and opens them again after it."
  - q: "What should I do before I update to 0.6.4?"
    a: "If you are on 0.6.3 or earlier with more than one office open, quit all of them, open the app again, and update from the office that opens."
  - q: "Do I need a terminal to install Claude Code in 0.6.4?"
    a: "No. If the computer has no engine yet, a guide in the app installs Claude Code, Codex or Antigravity for you, with no terminal and no admin password, and you sign in from the same screen."
  - q: "Which languages are new in 0.6.4?"
    a: "Traditional Chinese (Taiwan) and European Portuguese. Traditional Chinese started from a translation by HsienW and European Portuguese from one by Fairydx. The app now has 13 languages."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>Close one office. The other keeps working.</strong> Munder Difflin 0.6.4 also adds projects, due dates and a guide that installs your AI engine.</p></div>

[Munder Difflin](https://harnessmd.com/download) is a free, open source desktop app that runs a team of AI agents on your computer. Now you can run two or more teams in separate windows.

**Updating from 0.6.3 or earlier with several offices open?** Quit all of them first. Reopen the app and update from the office that opens.

## What happens when I close an office?

**Each office folder runs in its own window.** Even if one office crashes, the others keep going.

<figure class="mg" data-scene="two-offices"><img src="/blog/assets/mg/two-offices.webp" width="1600" height="900" loading="lazy" decoding="async" alt="Office A closes while Pam and Oscar keep working in Office B."><figcaption>Try Close A, then Open both. Watch the team in Office B.</figcaption></figure>

If no office is open and you have several folders, the app asks which to open. Updates name the offices they will close and reopen them afterward.

When a folder first becomes a separate office, here is what comes with it.

* **You keep** its agents, memory and tasks. Each office has its own [orchestrator](/blog/munder-difflin-orchestrator/).
* **You get a copy** of the main office’s general settings. Only updates, dictation and the lid switch stay shared.
* **Set up these items again.** Reconnect Slack, webhooks, integration keys and repositories. Set schedules and token limits for this office.

[Run multiple offices step by step](/blog/run-multiple-ai-agent-offices/).

## Which tasks are late?

**Open Projects to see what’s done, left, blocked or late.** Group related cards into a project and give each card a due date.

<figure class="mg" data-scene="project-cards"><img src="/blog/assets/mg/project-cards.webp" width="1600" height="900" loading="lazy" decoding="async" alt="Pam groups Draft, Review and Publish under Launch. Review is late."><figcaption>Select Add dates to see which task needs attention.</figcaption></figure>

Only you can create a project. If an agent names a new one on a card, choose **Create it**.

Use a specific date. If the app can’t read a date like “next Friday”, it keeps the words and never marks the card late.

[Set up projects and due dates](/blog/ai-agent-task-board-projects-and-due-dates/).

## Do I need a terminal to get started?

**The app can install your first engine for you.** An engine is the AI tool an agent uses. If you have none installed, choose Claude Code, Codex or Antigravity on Mac, Windows or Linux.

<figure class="mg" data-scene="engine-tour"><img src="/blog/assets/mg/engine-tour.webp" width="1600" height="900" loading="lazy" decoding="async" alt="Jim walks through choosing Claude Code, downloading, installing, checking and signing in."><figcaption>Select any step to pause the example. You choose the engine and sign in. The app handles the three steps in between.</figcaption></figure>

The guide needs no terminal or admin password. Sign in from the same screen. The app checks for engine updates at startup, at most once a day. You can also choose **Update now** in Settings. The model picker lists only models your installed version supports.

[Choose an engine and install it](/blog/install-claude-code-without-terminal/).

## Where does Talk look for answers?

**With Pro and the cloud copy on, Talk searches your cloud memory.** Ask a question by voice. Talk reads the notes without changing them and tells you whose notes it used. Turn the cloud copy off and Talk searches this computer.

[Try your first voice brief](/blog/how-to-talk-to-your-orchestrator/) or [see how Talk uses memory](/blog/munder-difflin-talk-memory/).

## Can a temp work in another folder?

**You decide in your Inbox.** A temp is an agent hired for one job. Temps stay within your project folders and engines.

<figure class="mg" data-scene="temp-request"><img src="/blog/assets/mg/temp-request.webp" width="1600" height="900" loading="lazy" decoding="async" alt="A temp waits for approval in the Inbox before starting in a new folder."><figcaption>Choose Approve to see what happens when you allow a new project folder.</figcaption></figure>

If an agent requests a temp in another folder on this computer, you can approve or reject it. The app always refuses some folders, including the office’s own folder.

[See which folders temps can use](/blog/ai-agent-folder-permissions/).

## What else changed?

**Messages and agents**

* Claude Code plans appear as cards with **Start**, **Comment** and **Close**. The chip in the agent’s header lists its subagents and background shells.
* Queued messages go through during background work. One unconfirmed send no longer holds up the rest.
* Folder trust prompts no longer stall agents. Any prompt that still appears has buttons in Messages.
* Temps close when their job ends, even after a restart. Every agent on the floor appears in the sidebar, where you can archive it.

**Models and dictation**

* Picking a model in the message box updates it everywhere. Within two minutes, the app applies an effort choice or explains why it couldn’t.
* Antigravity agents can use Gemini 4 Neon and, on the Ultra plan only, Gemini 4 Carbon.
* The mic button, the Stapler and holding Option all use the dictation engine you choose in Settings.

**Performance and updates**

* As of December 2026, the Pro main window loads 28.5% less code at startup. The app writes to disk less often while idle.
* HarnessMD Inc. signs the Windows app and installers. Windows updates skip the installer pages. If an update fails, the app explains why and offers **Check again**.
* On Linux, the AppImage tries once more if it crashes during startup.

**The app now supports 13 languages.** Traditional Chinese (Taiwan) started with HsienW’s translation and European Portuguese with Fairydx’s.

## Guess what? It is open source

No Keyboard is our new open source project, in its own words "A parallel research project that allows you to use without keyboard". It is not in the app yet; it is planned for 0.6.5. The code is on [GitHub](https://github.com/harnessmd/no-keyboard). If you want to follow it, give it a star.

## How do I get 0.6.4?

Update in the app or [download Munder Difflin](https://harnessmd.com/download). If you have several offices open on 0.6.3 or earlier, quit them all and reopen the app before updating.

[Set up your first agent](/blog/how-to-install-and-use-munder-difflin/), [read about 0.6.3](/blog/munder-difflin-0-6-3/) or [browse the code on GitHub](https://github.com/HarnessMD/munder-difflin).

This post follows the 0.6.4 release notes and the app’s What’s new page.

<link rel="stylesheet" href="/blog/assets/mg/kit.css"><script defer src="/blog/assets/mg/kit.js"></script><script defer src="/blog/assets/mg/office.js"></script>
