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

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>Munder Difflin 0.6.4 lets you run two or more offices side by side, and closing one leaves the others working.</strong> The task board gets <strong>projects and due dates</strong>. A guide in the app installs Claude Code, Codex or Antigravity for you, with no terminal. Talk answers from your cloud memory, and temps are kept to your own folders and engines.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Munder Difflin 0.6.4 is the release where one office stops being the limit.

Everything below comes from the 0.6.4 release notes and the app's own What's new page. Five tutorials go with this post.

## What is new in Munder Difflin 0.6.4?

Five main things are new, and each has a tutorial of its own.

| New in 0.6.4 | What you can do now | Tutorial |
|---|---|---|
| Offices on their own | Run two or more offices side by side | [Run multiple offices](/blog/run-multiple-ai-agent-offices/) |
| Projects and due dates | Group cards into projects and see what is late | [Projects on the task board](/blog/ai-agent-task-board-projects-and-due-dates/) |
| Engine install guide | Get Claude Code, Codex or Antigravity with no terminal | [Install an engine](/blog/install-claude-code-without-terminal/) |
| Talk and cloud memory | Ask by voice what your office knows | [Talk and your memory](/blog/munder-difflin-talk-memory/) |
| Limits on temps | Keep temps to your own folders and engines | [Temps and your folders](/blog/ai-agent-folder-permissions/) |

## Can I run two offices at the same time?

Yes. Each office folder opens in its own window and runs on its own, so closing one, or a crash in it, leaves the others working.

<figure class="mg" data-scene="offices"><img src="/blog/assets/media/munder-difflin-0-6-4/offices.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white. Two small office buildings stand side by side, each with lit yellow windows, under the line Each office runs on its own. The left building closes, its windows go pale and it gets a tag reading closed, while the right one stays lit. A mint pill reads Close one. The others keep working. A tap plays it again."><figcaption>Two offices as two buildings: closing one does not switch off the other.</figcaption></figure>

With no office open and more than one folder on your list, the app asks which office to open. An update names the offices it will close and opens them again after it.

Each office has its own settings, except updates, dictation and the lid switch, which all offices share. Each office also keeps its own [orchestrator](/blog/munder-difflin-orchestrator/). A folder that opens as an office of its own for the first time keeps its agents, memory and tasks, and starts with a copy of your main office's general settings. Set up its schedules, Slack, webhooks, Integrations keys, repositories and token limits again there.

## What changed on the task board?

Cards now have projects and due dates. Group cards into projects, give a card a due date, and the Projects view shows what is done, left, blocked and late in each.

<figure class="mg" data-scene="board"><img src="/blog/assets/media/munder-difflin-0-6-4/board.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Cards get a project and a due date. Six loose paper cards slide into two folders, a blue one marked Launch and a lilac one marked Hiring. A small calendar leaf lands on one card, and a yellow tag reading late appears on a card whose day has passed. A tap plays it again."><figcaption>Loose cards go into projects, and a card past its day is marked late.</figcaption></figure>

Only you make projects. When an agent names one on a card, one click on **Create it** makes it. A due date the app cannot read as a day, such as next Friday, shows as written and is never late.

## Do I still need a terminal to set up an engine?

No. If the computer has no engine yet, a guide in the app installs Claude Code, Codex or Antigravity for you on Mac, Windows and Linux, with no terminal and no admin password, and you sign in from the same screen.

<figure class="mg" data-scene="install"><img src="/blog/assets/media/munder-difflin-0-6-4/install.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line The app installs the engine for you. A parcel rides a conveyor belt past three stations marked Download, Install and Check, and each station lights mint as the parcel passes. At the end a mint pill reads No terminal, no admin password. A tap plays it again."><figcaption>The engine install as a conveyor: download, install, check.</figcaption></figure>

An engine is the AI tool an agent runs on. Installed engines are now updated in the background when the app starts, at most once a day, and the model picker lists only the models your installed version supports. Settings has an **Update now** button for each engine.

## What is new in Talk and for temps?

Talk answers from your cloud memory, and temps are kept to your folders.

With Pro and the cloud copy on, ask what your office knows about something and Talk searches it, read only, and says whose notes the answer comes from. With it off, Talk searches this computer. If you have never used Talk, start with [how to brief your orchestrator](/blog/how-to-talk-to-your-orchestrator/).

A temp is a short lived agent started for one job. Temps are now kept to your project folders and engines. When an agent asks for a temp in another folder on this computer, it waits in your Inbox until you approve or reject it. Some folders, such as the office's own, are always refused.

## What else is in 0.6.4?

A lot of smaller work, most of it fixes.

* **Claude Code plans in Messages.** When Claude Code opens a plan in its sidebar, it shows in Messages as a card with Start, Comment and Close. Its sub agents and background shells are a chip in the agent's header that opens a list.
* **Pro is lighter.** As of Dec 2026, the main window loads 28.5% less code at start, and the app writes to disk far less when idle.
* **The queue.** A queued message goes in while an engine runs something in the background, and one unconfirmed send no longer holds the rest.
* **Pickers.** A model picked in the message box is the model everywhere. An effort pick is set, or says why not, within two minutes.
* **Temps close.** A temp is closed when its job ends, also after a restart, and every agent the floor shows is in the sidebar, so you can archive it.
* **Dictation.** It works the same from the mic button, the Stapler and holding Option, and follows the one engine you pick in Settings.
* **Folder trust.** A folder trust prompt no longer stalls an agent. Any prompt that still appears shows in Messages with its choices as buttons.
* **New models.** Gemini 4 Carbon (Ultra plan only) and Gemini 4 Neon for Antigravity agents.
* **Windows updates.** An update installs without the installer's pages, and one that cannot finish says why and offers Check again.
* **Linux.** If the AppImage crashes before it is ready, it tries to start once more.

Also new: the Windows app and its installers are signed by HarnessMD Inc., and Traditional Chinese (Taiwan) and European Portuguese bring the app to 13 languages. Traditional Chinese started from a translation by HsienW, and European Portuguese from one by Fairydx.

## Guess what? It is open source

No Keyboard is our new open source project, in its own words "A parallel research project that allows you to use without keyboard". It is not in the app yet; it is planned for 0.6.5. The code is on [GitHub](https://github.com/harnessmd/no-keyboard). If you want to follow it, give it a star.

## How do I get 0.6.4?

Update from the app, or download it from [harnessmd.com/download](https://harnessmd.com/download).

One thing to do first: if you are on 0.6.3 or earlier with more than one office open, quit all of them, open the app again, and update from the office that opens.

New here? [How to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) takes you from the download to your first agent. The release before this one was [0.6.3](/blog/munder-difflin-0-6-3/). The code is on [GitHub](https://github.com/HarnessMD/munder-difflin).

<link rel="stylesheet" href="/blog/assets/media/munder-difflin-0-6-4/motion.css"><script defer src="/blog/assets/media/munder-difflin-0-6-4/motion.js"></script>
