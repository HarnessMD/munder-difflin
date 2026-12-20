---
title: "Fortnite on Linux: How to Play the Beta, and Why Not Steam Deck"
seoTitle: "Fortnite on Linux: Beta Setup, Secure Boot and Steam Deck"
description: "Fortnite came to Linux in beta on 2 Dec 2026, through Proton and the Epic Games Launcher, with Secure Boot required. Steam Deck is not supported yet."
date: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "fortnite linux"
secondaryKeywords: ["fortnite on linux", "fortnite steam deck", "fortnite proton", "easy anti cheat linux", "fortnite secure boot linux"]
tags: ["Guides", "Security", "Getting Started"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can you play Fortnite on Linux?"
    a: "Yes, in beta since 2 Dec 2026. Epic says the Windows version is available on Linux \"through the Proton compatibility layer\", installed and launched through the Epic Games Launcher on distributions that meet its security requirements, including Secure Boot \"enabled with a key we recognize\"."
  - q: "Does Fortnite work on Steam Deck?"
    a: "No, not as of 2 Dec 2026. Epic says Steam Deck and Steam Machine \"do not currently support the Secure Boot features that Easy Anti-Cheat v2 relies on\", and ends with \"The ball is in Valve's court.\" Epic gives no date."
  - q: "Which Linux distros has Epic tested Fortnite on?"
    a: "Epic lists Bazzite, CachyOS, Fedora, Omarchy and Ubuntu as tested so far, as of 2 Dec 2026. Nobara is thanked for feedback but is not in that list. Any distro that meets the requirements \"should be compatible\", Epic says."
  - q: "Does Easy Anti-Cheat install a kernel driver on Linux?"
    a: "No. Epic says EAC Linux v2 \"doesn't install or load a kernel module\". It uses security features in the mainline Linux kernel, Epic's own eBPF logic and an anti cheat system service that runs only while Fortnite is running."
  - q: "Can you play Fortnite tournaments on Linux?"
    a: "No. Epic says tournaments \"have special integrity requirements that are not yet supported\", and it gives no date."
---

Yes, in beta. Since 2 Dec 2026, Epic lets you install and launch the Windows version of Fortnite on Linux through Proton and the Epic Games Launcher, on distributions that meet its security requirements, with Secure Boot "enabled with a key we recognize". Steam Deck and Steam Machine are not supported yet. Checked 2 Dec 2026.

Epic announced it in [EAC Linux v2 Brings Fortnite to Linux in Beta](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta) on 2 Dec 2026. The requirements sit in its earlier post, [Awesome Gaming on Linux Without Cheating](https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2), dated 14 Oct 2026. We read both on 2 Dec 2026.

## Can you play Fortnite on Linux now?

Yes, in beta, since 2 Dec 2026. Epic's post opens: "Starting today, the Windows version of Fortnite is available on Linux through the Proton compatibility layer."

What made it possible is "the new version 2 of Easy Anti-Cheat (EAC) for Linux", EAC Linux v2. Epic thanks the maintainers of Bazzite, CachyOS, Fedora, Nobara, Omarchy and Ubuntu for feedback on it. Fortnite on Linux in beta comes with conditions, listed next.

## What do you need to play Fortnite on Linux?

You need a distribution that meets Epic's security requirements, with Secure Boot "enabled with a key we recognize", plus the Epic Games Launcher. The 2 Dec post points to the October post for the full list, and Epic wrote there: "We expect to iterate on these requirements over time".

| Requirement | What Epic says | Source |
|---|---|---|
| Proton | "through the Proton compatibility layer" | 2 Dec 2026 post |
| Epic Games Launcher | "install and launch Fortnite on Linux through the Epic Games Launcher" | 2 Dec 2026 post |
| Secure Boot | "enabled with a key we recognize" | 2 Dec 2026 post |
| Signed kernel and modules | "signed with a well-known key" | 14 Oct 2026 post |
| TPM 2.0 | "enabled in the BIOS" | 14 Oct 2026 post |
| Measured boot | "We require these measurements to be present." | 14 Oct 2026 post |
| IOMMU | "enabled and passthrough disabled", for "non-handheld devices" | 14 Oct 2026 post |
| Kernel lockdown | integrity mode "explicitly enabled at boot time" | 14 Oct 2026 post |
| Kexec | "explicitly disabled at boot time" | 14 Oct 2026 post |
| BPF LSM | "loaded and active" | 14 Oct 2026 post |

Epic's list of well known keys includes Canonical's (used by Ubuntu), Fedora's, Universal Blue's (used by Bazzite, Bluefin and Aurora), Debian's and openSUSE's. If you only play now and then, Epic says "You can maintain a separate boot entry with the required kernel and command line". Start a protected game by accident without meeting them and, per the October post, your account is not banned for cheating: "No, you will just see an error message."

<figure class="mg" data-scene="keyhole"><img src="/blog/assets/media/fortnite-on-linux/keyhole.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow key labelled Secure Boot slides into a lilac keyhole on a soft white door, turns, and the door swings open onto a sky panel that reads Fortnite on Linux. A mint tag under the keyhole reads enabled with a key we recognize. Tapping the yellow key pulls it out and the door closes."><figcaption>Secure Boot must be "enabled with a key we recognize": Epic, 2 Dec 2026.</figcaption></figure>

## How do you set up Fortnite on Linux, step by step?

Check your distribution against the requirements, check Epic's player guide for extra setup, then install and launch Fortnite through the Epic Games Launcher. These steps come from Epic's two posts and its launcher page, in Epic's words, not from the player guide, which Epic links "for details":

1. **Check your distribution.** Fortnite installs "on distributions that meet our security requirements" (the table above).
2. **Check the player guide.** "Check the [player guide](https://www.easy.ac/support/articles#linux-setup) to see whether your distribution needs any extra setup first." The FAQ adds: "You must also configure your system to be compatible."
3. **Get the Epic Games Launcher.** Its [page](https://launcher.epicgames.com/) reads "Now in Preview" and offers it "For Windows, macOS, and now Linux": "On Ubuntu or Debian, you can install the .deb package. On Fedora, use the AppImage."
4. **Install and launch Fortnite** through the launcher.
5. **Install the anti cheat service when prompted.** On the first launch, per the October post, "players will be prompted to install an anti-cheat systemd service which runs only while a protected game is running."

## Which Linux distributions has Epic tested?

Five, as of 2 Dec 2026: "To date, we have successfully tested Bazzite, CachyOS, Fedora, Omarchy and Ubuntu, with Easy Anti-Cheat v2 for Linux and Fortnite."

That is the list tested so far. Nobara is among the distributions whose maintainers Epic thanks, but it is not in the tested list. Epic's wider rule: any distro that meets the requirements "should be compatible with Fortnite on Linux".

<figure class="mg" data-scene="bookshelf"><img src="/blog/assets/media/fortnite-on-linux/bookshelf.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, five sky books labelled Bazzite, CachyOS, Fedora, Omarchy and Ubuntu slide one by one onto a soft white shelf, held by a mint bookend, while a yellow sign above reads tested so far. Tapping a book tilts it out to show the words successfully tested."><figcaption>Tested so far, per Epic on 2 Dec 2026: Bazzite, CachyOS, Fedora, Omarchy and Ubuntu.</figcaption></figure>

## Why can't you play Fortnite on Steam Deck or Steam Machine?

Because, Epic says, "Steam Deck and Steam Machine do not currently support the Secure Boot features that Easy Anti-Cheat v2 relies on."

Epic sets out the way in: "Fortnite will support Steam's devices if they support Secure Boot in their BIOS settings and sign SteamOS, or help deliver an alternate solution to Linux anticheat." Its last word: "The ball is in Valve's court." The October post said Epic is "actively talking with Valve". Neither post gives a date.

<figure class="mg" data-scene="trafficlight"><img src="/blog/assets/media/fortnite-on-linux/trafficlight.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white traffic light lights its lamps in turn: a blue lamp labelled Linux in beta glows and stays on, then a lilac lamp labelled Steam Deck pulses and holds, while a yellow sign beside it reads The ball is in Valve's court. Tapping the lilac lamp shows a mint card under it that reads Secure Boot features."><figcaption>Linux in beta; Steam Deck and Steam Machine "do not currently support the Secure Boot features": Epic, 2 Dec 2026.</figcaption></figure>

## Is the Linux anti cheat a kernel driver?

No. Epic: "EAC Linux v2 doesn't install or load a kernel module. It relies entirely on security features already built into the mainline Linux kernel, together with our own eBPF logic and an anti-cheat system service that runs only while Fortnite is running."

That is the difference from Windows, where, per the October post, "we rely heavily on a kernel driver to protect the games."

## What is not supported yet?

Tournaments: "Tournaments have special integrity requirements that are not yet supported." Epic gives no date.

Other developers wait too. Epic says that once it has "battletested" EAC Linux v2 with Fortnite, "we'll open it up to other developers to ship with their games." Again, no date.

## If you stream or make clips

Much of the work around the game is then drafting: titles, posting plans, a schedule. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Our view: give the agents your stream notes, let them draft titles and a posting plan, then approve and post yourself. The [creator kit](/blog/gta-6-content-creator/) and [streaming setup](/blog/gta-6-streaming-setup/) show that for GTA 6, and the [install guide](/blog/how-to-install-and-use-munder-difflin/) gets you started.

<link rel="stylesheet" href="/blog/assets/media/fortnite-on-linux/motion.css"><script defer src="/blog/assets/media/fortnite-on-linux/motion.js"></script>
