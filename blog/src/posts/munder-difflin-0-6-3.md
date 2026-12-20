---
title: "Munder Difflin 0.6.3: The Linux App Opens Again"
seoTitle: "Munder Difflin 0.6.3: Linux App Fixed on Ubuntu 24.04"
description: "Munder Difflin 0.6.3 fixes the Linux app that would not open on Ubuntu 24.04, Linux Mint 22 and Debian 13, and checks every Linux build before it ships."
date: 2026-12-04
checked: 2026-12-04
category: story
categoryLabel: Story
type: Non-technical
primaryKeyword: "munder difflin 0.6.3"
secondaryKeywords: ["munder difflin linux", "munder difflin ubuntu 24.04", "munder difflin appimage", "failed to load native module pty.node", "glibc 2.42 not found", "munder difflin release notes"]
tags: ["Story", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Linux opens again"
    text: "The Linux app opens again on Ubuntu 24.04, Linux Mint 22, Debian 13 and similar systems."
    source: "0.6.3 release notes"
  - title: "Checked before it ships"
    text: "Every release now starts the Linux app on a clean Ubuntu 24.04, and is published only if all four checks pass."
    source: "0.6.3 release notes"
  - title: "Mac and Windows unchanged"
    text: "macOS and Windows are the same as 0.6.2."
    source: "0.6.3 release notes"
faq:
  - q: "What is new in Munder Difflin 0.6.3?"
    a: "One fix, for Linux. The app opens again on Ubuntu 24.04, Linux Mint 22, Debian 13 and similar systems, and every release now checks that the Linux download starts before it is published. macOS and Windows are the same as 0.6.2."
  - q: "Why would the Linux app not open?"
    a: "From 0.5.8, the Linux download was built on Ubuntu 26.04. Its terminal module then needed glibc 2.42, newer than the glibc 2.39 that Ubuntu 24.04 ships, so the app stopped at start with an error about pty.node."
  - q: "Which versions were affected?"
    a: "The Linux downloads of 0.5.8 to 0.6.2. 0.5.7 and 0.6.3 are built on Ubuntu 24.04. The macOS and Windows downloads were never affected."
  - q: "How do I get 0.6.3 on Linux?"
    a: "Download the new AppImage from harnessmd.com/download. An app that never opened could not update itself, so a download by hand is the way. Your agents, memory and settings stay where they are."
  - q: "Do I need to do anything on macOS or Windows?"
    a: "No. They are the same as 0.6.2. With Auto-update on, the app offers 0.6.3 as usual and waits for you to choose Restart to update."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>If Munder Difflin would not open on your Linux computer, it opens now.</strong> Since 0.5.8 the Linux app stopped at start on <strong>Ubuntu 24.04, Linux Mint 22, Debian 13</strong> and similar systems. It is built on Ubuntu 24.04 again, and every release now starts the Linux app on a clean Ubuntu 24.04 before it ships. macOS and Windows are the same as 0.6.2. All of it is in Munder Difflin 0.6.3.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Version 0.6.3 went live on 4 Dec 2026, hours after [0.6.2](/blog/munder-difflin-0-6-2/), and it holds one fix, for Linux.

Everything below comes from the 0.6.3 release notes and the pull request that made the fix.

## Did the Linux app fail for you?

It did if you ran a Linux download from 0.5.8 to 0.6.2 on Ubuntu 24.04, Linux Mint 22, Debian 13, a similar system or an older one. The app stayed open behind an error, and no agent could run. The error read, in part:

```
A JavaScript error occurred in the main process
...
Failed to load native module: pty.node, checked: build/Release, build/Debug, prebuilds/linux-x64
```

Behind it was a second error the screen never showed: "version `GLIBC_2.42' not found".

## Why did it break in 0.5.8?

The build machine changed, not the app. Each agent runs in a real terminal inside Munder Difflin, and the Linux file for that terminal module, pty.node, is compiled on the build machine for every release. From 0.5.8, the newest Ubuntu build machine on GitHub was Ubuntu 26.04. Its compiler made a pty.node that needs glibc 2.42, the core system library almost every Linux program loads.

Ubuntu 24.04 ships glibc 2.39, so the file could not load there. The build machine had a new enough glibc itself, so the app started fine on it, and no check run on that machine alone could have caught the problem.

| Linux download | Built on | Starts on Ubuntu 24.04 |
|---|---|---|
| 0.5.7 | Ubuntu 24.04 | Yes |
| 0.5.8 to 0.6.2 | Ubuntu 26.04 | No: needs glibc 2.42 |
| 0.6.3 | Ubuntu 24.04 | Yes |

## What changed in 0.6.3?

The Linux app is built on Ubuntu 24.04 again, and a new check runs before every release. It runs on the build machine, then again in a fresh Ubuntu 24.04 container, and it checks four things:

<figure class="mg" data-scene="checks"><img src="/blog/assets/media/munder-difflin-0-6-3/checks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Before every release, on a clean Ubuntu 24.04. Four numbered rows light up in turn, and each gets a mint check: The terminal module is in the app; Nothing needs more than glibc 2.39; It loads and runs a command; The app is still running after 20 s. A mint pill then reads Published only if all four pass. A tap plays it again."><figcaption>The new check that every release now passes before it ships.</figcaption></figure>

1. **The terminal module is in the app.** pty.node is where the app looks for it.
2. **Nothing needs more than glibc 2.39.** Every native Linux file the app carries is checked against Ubuntu 24.04's library.
3. **It loads and runs a command.** The packed app loads pty.node itself, so a real error shows, then runs a command through a real terminal.
4. **The app is still running after 20 s.** It starts on a virtual screen, and its output must show no load error.

The release is published only if all four pass. Run against the 0.5.8 and 0.6.1 Linux downloads, the same check fails, as it should. It also runs on every pull request that changes how the app is packed.

## How do I see which glibc my system has?

Run one command in a terminal:

```
ldd --version
```

The first line ends with the glibc version number. Ubuntu 24.04 shows 2.39. With glibc 2.39 or newer, every native file in 0.6.3 can load, because the release check lets nothing newer through. On an older glibc, the check makes no promise either way, so a system that old may still not open the app.

## Is anything new on macOS or Windows?

No. macOS and Windows are the same as 0.6.2.

If you skipped 0.6.2, 0.6.3 brings its fixes too: avatars no longer flicker, the app does far less in the background, and Messages shows one card per office message. [The 0.6.2 post](/blog/munder-difflin-0-6-2/) has the numbers.

If your Linux app has not opened since 0.5.8, 0.6.3 also brings everything that came since, including the [remote office, webhooks and Cloud Office of 0.6.0](/blog/munder-difflin-0-6-0/).

## How do I get 0.6.3?

On Linux, download it by hand; on macOS and Windows, let the app update itself.

* **Linux:** download the AppImage from [harnessmd.com/download](https://harnessmd.com/download). An app that never opened could not update itself, so this one step is by hand. Your agents, memory and settings stay where they are.
* **macOS and Windows:** with **Auto-update** on in Settings, General, the app downloads 0.6.3 in the background and waits for you. Choose **Restart to update**; it never restarts on its own. You can also download it by hand from the same page.

New here? [Your first hour with Munder Difflin](/blog/your-first-hour-with-munder-difflin/) gets you to your first agent. The code is on [GitHub](https://github.com/HarnessMD/munder-difflin).

<link rel="stylesheet" href="/blog/assets/media/munder-difflin-0-6-3/motion.css"><script defer src="/blog/assets/media/munder-difflin-0-6-3/motion.js"></script>
