---
title: "Claude Code Projects: what they are and who can use them"
description: "Claude Code Projects, checked 27 Dec 2026: a public beta on Pro, Max, Ultra, Team and Enterprise where Claude runs your tasks as parallel threads."
date: 2026-10-11
updated: 2026-12-27
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude code projects"
secondaryKeywords: ["claude projects", "claude code projects waitlist", "claude code cloud sessions", "claude code threads", "claude code projects team plan"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "What are Claude Code Projects?"
    a: "Anthropic's Projects docs describe a project as one coordinating conversation with Claude plus the threads it starts to do the work. You say what needs doing and Claude starts a thread for each piece. Each thread is a cloud session unless you let Claude run it on your computer."
  - q: "Are Claude Code Projects available on Team or Enterprise plans?"
    a: "Yes, in public beta, as of 27 Dec 2026. Anthropic's Projects docs say an Owner turns them on in the organization settings. On a Team plan the setting can be on by default. Some organizations can't use Projects, for example those with HIPAA enabled or Zero Data Retention."
  - q: "How much do Claude Code Projects cost?"
    a: "They use your plan. Anthropic's help article says prices don't change on Team or Enterprise. Running threads, the project conversation and threads that watch a pull request each use your plan, so you reach your limits sooner than with a single session, especially on Pro."
  - q: "Can a project thread run on my own computer?"
    a: "Yes. Connect the folder through Remote Control, then ask Claude to run that task's thread on your computer. Anthropic's Projects docs say it runs only while the computer is awake with Remote Control turned on, and that this needs Claude Code v2.1.302 or later there."
  - q: "Are these the same as Projects in claude.ai chat?"
    a: "Not the older ones. Anthropic's Projects docs call those classic projects: they group conversations and reference files, without threads or a coordinator. You can keep them. Anthropic's help article says both kinds show in the same list, and most classic ones can be upgraded by the person who created them."
---

Claude Code Projects are one ongoing conversation where Claude runs your tasks as parallel threads, usually in the cloud. They are in public beta on Pro, Max, Ultra, Team and Enterprise plans. The first three roll out gradually, with a waitlist. On Team and Enterprise, an Owner decides. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-code-projects&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

The facts below come from Anthropic's [Projects docs](https://code.claude.com/docs/en/projects) and its [help article for Team and Enterprise](https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization), both read on 27 Dec 2026. The [concepts hub](/blog/topics/concepts/) explains the terms.

## What are Claude Code Projects?

A project is one coordinating conversation with Claude plus the threads it starts to do the work. You paste in a bug report or a list of tasks, and Claude starts a thread for each piece or passes it to a thread already working in that area. The Projects docs say threads run in parallel and that cloud threads keep going after you close your laptop.

The work doesn't have to be code. The Projects docs give a folder of contracts and an export of support tickets as examples: you upload the documents, and threads deliver each write up as a file.

<figure class="mg" data-scene="pigeonholes"><img src="/blog/assets/media/claude-code-projects/pigeonholes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A post office sorting rack of pigeonholes. Envelopes labelled task drop one by one into a wide slot at the top labelled conversation, then each slides down into its own pigeonhole labelled thread, and a small tick pops up on each pigeonhole as it fills."><figcaption>One conversation, a thread for each task. Anthropic's Projects docs, read 27 Dec 2026.</figcaption></figure>

## Who can use Projects today?

People on Pro, Max, Ultra and Team plans, and on Enterprise seats other than Lite. How you get in depends on the plan:

| Plan | How you get Projects, by the Projects docs |
| --- | --- |
| Pro, Max, Ultra | Rolling out gradually. No **Projects** item in the sidebar or under **More**? [Join the waitlist](https://claude.com/form/projects). |
| Team | Set by an Owner. The setting can be on by default. |
| Enterprise | Set by an Owner. Custom roles need six permissions. |

An Owner turns on three settings, in this order: **Cloud sessions**, **Chat and Cowork unified**, and **Project coordinator**. The help article says the new version starts turning on by default for eligible Team organizations on 17 December 2026 unless an Owner keeps it off before then, and that on Enterprise it stays off during the beta until someone with Owner access turns it on.

The Projects docs name organizations that can't use Projects, among them those with HIPAA enabled, Zero Data Retention or customer managed encryption keys.

<figure class="mg" data-scene="mugs"><img src="/blog/assets/media/claude-code-projects/mugs.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A row of four mugs on a shelf, labelled Pro, Max and Ultra, Team, and Enterprise. The first two fill and steam under a tag reading public beta, rolling out gradually. Then the Team and Enterprise mugs fill too, under a tag reading public beta, set by an Owner."><figcaption>Public beta: rolling out gradually, or set by an Owner. Anthropic's Projects docs, read 27 Dec 2026.</figcaption></figure>

## Where do Projects run?

You use them at claude.ai/code, in the Code tab of the desktop app, and in the Claude mobile app. They are also rolling out in beta in chat and Cowork, says Anthropic's [help page](https://support.claude.com/en/articles/9517075-what-are-projects), read 27 Dec 2026. On Enterprise Standard and Chat seats, open **Projects** in the sidebar at claude.ai. The Projects docs say they aren't available in the terminal CLI, the VS Code extension or the JetBrains plugin.

If the project will work on code, the Projects docs ask for three things: your code is on github.com rather than GitHub Enterprise Server, GitLab or Bitbucket, your connected GitHub account has push access to the repository, and the Claude GitHub App is installed on it.

## How is a project organized?

A project has four parts to know:

| Part | What the Projects docs say |
| --- | --- |
| Project conversation | One long running session where Claude acts as coordinator. It sees what threads report back, not every step they take. |
| Threads | Separate sessions, each with its own context window. A cloud thread works on its own branch. |
| Project instructions | Text sent to each new thread, up to 16,000 characters. |
| Project memory | Notes on requirements, decisions and pitfalls. Every cloud thread reads the index file when it starts. |

The Overview pane sorts threads into six groups: Ready for review, Waiting on you, Working, Landing, Idle and Resolved.

<figure class="mg" data-scene="noticeboard"><img src="/blog/assets/media/claude-code-projects/noticeboard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A noticeboard with six column headings: Ready for review, Waiting on you, Working, Landing, Idle and Resolved. Paper cards labelled thread are pinned under Working and Idle, then unpin and move across to other columns one at a time, and the card under Waiting on you wobbles."><figcaption>The Overview pane's Threads tab groups threads into six states. Anthropic's Projects docs, read 27 Dec 2026.</figcaption></figure>

## Can one project talk to another?

Yes, on Pro, Max and Ultra plans. The Projects docs describe two separate settings:

* **Messages between projects** are on by default. Tell Claude what to send and to which project. The first time, Claude shows you the message and you choose Allow once, Always allow or Deny.
* **Reading another project** is off by default, unless you allowed access in Claude Duet. When it is on for a project, Claude in all your other projects can read its conversation, threads, files and instructions, and can stop, rename, archive or restore its threads.

Our view: make sure the second one is off for any project that holds client work.

## What does a project cost?

The help article says prices don't change on Team or Enterprise. Three things use your plan: running threads, the project conversation, and threads that watch a pull request. You reach your limits sooner than with a single session, "especially on a Pro plan".

A thread that stops at your limit waits and by default continues when the limit resets, so its work counts against your next window. To prevent that, turn off **Continue threads automatically when usage limits reset** in the project's settings.

To use less, the Projects docs suggest a smaller model or a lower effort level for threads, and fewer threads at a time. You can write "Run at most two threads at a time", but the docs say it isn't a hard cap. For plan prices, see [how much Claude Code costs](/blog/how-much-does-claude-code-cost/).

<figure class="mg" data-scene="watering"><img src="/blog/assets/media/claude-code-projects/watering.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. One watering can labelled plan limits tips over a single plant pot labelled session and its water level drops slowly. Then more pots labelled thread slide in beside it, the can waters them together, and the water level drops faster. A toggle switches between single session and project."><figcaption>You reach your limits sooner with a project than with a single session. Anthropic's Projects docs, read 27 Dec 2026.</figcaption></figure>

## Limits in beta

* **One user.** You can't share a project with another user.
* **Threads stay put.** You can't move or copy a thread to another project.
* **Uncommitted changes can be lost.** If a cloud thread's sandbox can't be resumed, the thread continues from a fresh clone. On long tasks, ask Claude to commit and push work in progress.

## When something else fits better

* **One task for one session.** Start a single cloud session.
* **Every task needs your machine.** Use a local session, or agent view for several at once. See [managing multiple Claude Code sessions](/blog/manage-multiple-claude-code-sessions/).
* **A few teammates on one task.** An agent team is one terminal session that starts teammate sessions. Our [agent teams explainer](/blog/claude-code-agent-teams/) has the detail.
* **The same job every Monday.** Create a scheduled task on its own.

If only some tasks need your machine, keep the project, connect the folder through Remote Control, then ask Claude to run that thread on your computer. That needs Claude Code v2.1.302 or later there. On Team and Enterprise, an Owner must also turn on Remote Control.

## What should you do now?

Find out whether your account has it, then start small.

1. Look for Projects in the sidebar at claude.ai/code (claude.ai on Enterprise Standard and Chat seats), then under **More**.
2. Missing on Pro, Max or Ultra? Join the waitlist. Missing on Team or Enterprise? Ask an Owner about the three settings.
3. On your first project, ask Claude to propose threads before it starts them, and to run a few at a time.

<link rel="stylesheet" href="/blog/assets/media/claude-code-projects/motion.css"><script defer src="/blog/assets/media/claude-code-projects/motion.js"></script>
