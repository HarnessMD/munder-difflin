---
title: "Claude Artifacts as Desktop Apps: Do They Stay in Sync, and What Can They Touch?"
seoTitle: "Claude Artifacts App: Sync, Limits and Permissions"
description: "What an installed Claude artifacts app can do: how it stays in sync, what counts toward your limits, and which permission to allow. Checked 25 Dec 2026."
date: 2026-12-26
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude artifacts app"
secondaryKeywords: ["claude artifacts", "what are claude artifacts", "claude install as app", "claude artifacts desktop app", "claude artifact permissions"]
tags: ["Guides", "Claude", "Security"]
faq:
  - q: "Does a Claude artifacts app work offline?"
    a: "Do not plan on it. Anthropic's help article, read 25 Dec 2026, says you need to be online and signed in to Claude Desktop to open an app."
  - q: "Can I install a Claude artifact as an app on the Free plan?"
    a: "Yes, the beta covers Free as it rolls out. But connecting your own apps to an artifact and storing data in one are for Pro, Max, Ultra, Team and Enterprise, per Anthropic's artifacts article, read 25 Dec 2026."
  - q: "Can I give full access to an app somebody else made?"
    a: "Generally only on Team or Enterprise, if people in your organization made it and an owner has turned full access on. Both plans have it turned off by default. On other plans, generally only apps you made. This is from Anthropic's launch article, help article and admin guide, read 25 Dec 2026."
  - q: "Can I install a Claude artifact on my phone?"
    a: "No. Anthropic's help article, read 25 Dec 2026, says installed apps aren't available on web or mobile. They are for Mac, Windows and Linux computers."
  - q: "How do I remove an installed artifact?"
    a: "In Claude Desktop, go to File, then Apps, select the app and choose Uninstall. That removes the permissions you allowed. It doesn't delete the artifact."
---

Yes, a Claude artifacts app stays up to date: it is still the same artifact, so an edit changes the app too. Building it, and its requests to Claude, count toward your plan's limits. Until you press Allow, it can do only what a browser page could. Written for office workers, not coders. Checked 25 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-artifacts-desktop-app&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

An artifact is something Claude makes for you beside the chat, such as a dashboard, a tracker or a small tool. Installing one as an app is in beta and still rolling out, so you may not see it yet. The facts come from Anthropic's own pages, read 25 Dec 2026.

## How do you install one?

Open the artifact in Claude Desktop, open its title menu, choose **Install as app**, then **Install**. You need version 6.28899.0 or later on Mac and Windows, or 18.19841.1 or later on Linux. Anthropic's [help article](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app) has the full steps.

## Does the app stay up to date?

Yes: when you edit the artifact, or another editor does, the app changes too. To open it, you need to be online and signed in to Claude Desktop, so it won't save you on a flight without wifi.

<figure class="mg" data-scene="sync"><img src="/blog/assets/media/claude-artifacts-desktop-app/sync.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left, a person at a desk types a fourth row into a tick list, labelled you edit the artifact. A dot runs along a mint line on the floor to a second screen, where the same row pops up in the app, labelled the app changes too. A sign above the app reads online and signed in. Tapping the scene plays it again."><figcaption>One artifact, two windows. Anthropic's help article, read 25 Dec 2026.</figcaption></figure>

At work, a colleague who can edit the artifact can change the tool you open every morning. If its owner stops sharing it with you, you can lose access to the app.

## Does a Claude artifacts app use your limits?

Yes: building the app, and any requests it makes to Claude, count toward your plan's usage limits, the help article says. On usage based Enterprise plans, artifact use is billed to your organization at standard API rates, per Anthropic's admin guide.

A stretch timer may never ask Claude anything. A page that has Claude sum up your meetings will.

When colleagues use an artifact of yours that calls Claude, it counts against their own plan limits, not yours, per Anthropic's [artifacts article](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them).

## What can the app do on your computer?

It depends on which of three permission levels you allow. They come from Anthropic's [launch article](https://claude.com/resources/articles/install-as-app) of 24 Nov 2026 and its help article. The last column is our advice.

| Permission level | What it can do | When to say yes |
| --- | --- | --- |
| Default | Like a browser page: only what it could do in a browser | Nothing to allow. Enough for many trackers and dashboards |
| App permissions | Each one you allow: show notifications, respond to keyboard shortcuts, float over other windows (and read where your mouse cursor is), or sit in the menu bar (Mac) or system tray (Windows) | When that feature is the point: a reminder needs notifications. Refuse the rest |
| Full access | Run programs, and read, change or delete your files, without asking each time | Only when the job is your files or programs, such as renaming a folder of photos, and you trust everyone who wrote the app |

<figure class="mg" data-scene="levels"><img src="/blog/assets/media/claude-artifacts-desktop-app/levels.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Three office rooms light up in turn. In the first the app sits inside a glass box, labelled Default: like a browser page. In the second a bell rings and a big key goes down, labelled App permissions: notifications and shortcuts. In the third every filing drawer is open and the app pulls two cords that start two machines, while a person holds a huge yellow key, labelled Full access: programs and files. Tapping the scene plays it again."><figcaption>Three levels of reach. Anthropic's launch and help articles, read 25 Dec 2026.</figcaption></figure>

The help article warns that an app with full access can run any program and read, change or delete your files. Treat a yes as a yes for all your files, not one folder. The launch article says you can give it only to apps you made or, on Team and Enterprise, apps made by people in your organization. The help article says "generally", so still check who made the app.

Connected apps, such as your calendar, are separate: the first time an artifact needs one, Claude shows which apps and tools it will use and asks you to approve them.

To take a permission back, open the app, go to **File > Apps** in Claude Desktop, select it and choose **Permissions**. Save your work first: turning off full access can reload or close the app. It doesn't undo changes the app already made, and a program that separated itself from the app can keep running.

## Which artifacts can't be installed?

Artifacts made from a template, such as Docs, Slides or Sheets, can't be installed. Nor can two older kinds:

* **Legacy artifacts:** made in a chat before 16 Sep 2026.
* **Live artifacts:** made in Claude Cowork before 19 Aug 2026.

On a phone, the nearest thing is a [Claude widget](/blog/claude-widgets/), in beta on Pro, Max and Ultra. For the templates, see our page on [Sheets, Whiteboards and Data](/blog/claude-sheets-whiteboards-data/).

## What should you check before you press Allow?

Check who made the app, what it asks for and whether the job needs it. Anthropic says it doesn't review apps before you install them.

1. **Who made it?** The request shows a warning if the app comes from outside your organization or Claude can't tell who made it.
2. **Who can edit it?** Full access means trusting everyone who wrote it.
3. **Does the job need this?** If a simple tracker wants full access, press **Don't allow** and ask the maker why.
4. **Does it load code from another site?** That code can change without a new request. Ask the maker.
5. **What will you type in?** Before you enter client or staff details, ask whether it uses shared storage and who can edit it.
6. **Is there a backup?** Before an app with full access starts work, copy the files you can't lose to an external drive and unplug the drive. The app can also change or delete a copy left on the computer.

An Allow covers one version. Say yes to version 1, and when version 2 arrives Claude asks again, even if the edit was yours. A Don't allow stays until you change it.

<figure class="mg" data-scene="allow"><img src="/blog/assets/media/claude-artifacts-desktop-app/allow.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. The app shows a badge reading version 1 at an office gate, a person stamps it Allow and the gate opens. Someone slips a new sheet into the app, the badge flips to version 2 and the gate comes down in front of it. A card shows the line Claude asks again and two buttons, Allow and Don't allow. Tapping the scene plays it again."><figcaption>One Allow, one version. Anthropic's help article, read 25 Dec 2026.</figcaption></figure>

## What does your work account's owner control?

An owner controls three settings: installing apps, app permissions and full access. The usual defaults, from Anthropic's [admin guide](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans), read 25 Dec 2026:

* **Team:** installing and app permissions start on, full access starts off.
* **Enterprise:** all three start off.

Some organizations differ: those with HIPAA ready setups can't turn apps on at all. IT can also switch apps off on a company Mac or Windows computer. If **Install as app** is missing, update Claude Desktop, then ask your owner.

The guide also says installs, permission answers and what an app does on the computer aren't logged. If you manage a team, keep your own list of full access apps.

## When one small app is not enough

[Munder Difflin](https://harnessmd.com/download?src=claude-artifacts-desktop-app&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. More pages like this: [Guides](/blog/topics/guides/).

## Sources

* Anthropic, [Install an artifact as an app](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app), read 25 Dec 2026
* Anthropic, [Turn artifacts into Mac and Windows apps](https://claude.com/resources/articles/install-as-app), 24 Nov 2026, read 25 Dec 2026
* Anthropic, [What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them), read 25 Dec 2026
* Anthropic, [Artifacts admin guide for Team and Enterprise plans](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans), read 25 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-artifacts-desktop-app/motion.css"><script defer src="/blog/assets/media/claude-artifacts-desktop-app/motion.js"></script>
