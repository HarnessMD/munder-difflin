---
title: "What Is Google Antigravity? The Agent App, IDE and CLI, Explained"
seoTitle: "What Is Google Antigravity? Plans, Quotas and the CLI"
description: "Google Antigravity is Google's agent platform: an app, CLI, IDE and SDK, free to start with a weekly quota. Plans, limits and live web apps, 27 Dec 2026."
date: 2026-11-30
updated: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "google antigravity"
secondaryKeywords: ["what is antigravity", "antigravity cli", "antigravity ide", "antigravity pricing", "antigravity quota", "is antigravity free", "antigravity apps"]
tags: ["Concepts", "Antigravity", "CLI Agents", "IDE", "Pricing"]
faq:
  - q: "Is Google Antigravity free?"
    a: "Yes, with limits. Google's pricing page, read 27 Dec 2026, lists the Individual plan at $0 a month with a \"Baseline agent quota refreshed weekly\". In US dollars, Google AI Pro is $19.99 a month and Google AI Ultra starts at $99.99 a month."
  - q: "Can Antigravity put a web app online?"
    a: "Yes, from Remote Agents, with a personal Google Account on Google AI Pro or Ultra. Google's docs, read 27 Dec 2026, allow up to 10 live apps at no cost if the account is eligible for the Google Cloud Starter Tier, a limit shared with tools such as Google AI Studio. Otherwise you deploy to your own Google Cloud project with billing enabled."
  - q: "What is the Antigravity CLI?"
    a: "It is `agy`, the Antigravity agent in your terminal. Its README says it brings the core capabilities of Antigravity 2.0 to the terminal and that both run on the same core agent engine. On 27 Dec 2026 the latest release on GitHub was 1.6.4, published 24 Dec, and GitHub listed no licence for the repo."
  - q: "Which models does Google Antigravity offer?"
    a: "Gemini Helium and Gemini Hydrogen on every plan. Google's models page, read 27 Dec 2026, adds Gemini Neon, Gemini Carbon, Orchestrator, Claude Sonnet 5.5 (thinking) and Claude Opus 5.5 (thinking) on paid Google AI Pro and on Ultra. Gemini Argon, 3.8 Flash, 3.7 Flash, 3.6 Flash and 3.1 Pro are for Enterprise only."
  - q: "Do custom agents use more Antigravity quota?"
    a: "Not any more, says a collaborator on Google's antigravity-cli repo. In issue 1890 a user reported 4 times the quota per token from CLI 1.5.17. The collaborator first called a higher rate intentional, then wrote on 30 Nov 2026: \"We have reverted this change, no update required on your end.\""
  - q: "Can I use Google Antigravity with a Google Workspace account?"
    a: "Yes, if your admin turns it on. Google's pricing page, read 27 Dec 2026, says an admin can enable Gemini Team plans or pay as you go \"so you can use Antigravity with your Workspace account\", and it lists Gemini Enterprise as another route. The individual plans, Google AI Pro and Ultra included, \"apply to personal Google Accounts only\", say Google's plans docs, read the same day."
---

Google Antigravity is Google's platform for AI agents that build software: a desktop app, a mobile app, a terminal CLI called `agy`, a standalone IDE, editor extensions and a Python SDK. You can start free on Google's Individual plan, with a baseline agent quota that refreshes weekly. Checked 27 Dec 2026.

Below: each part, the plans and limits, putting a web app online, and a quota change that was taken back. For the head to head, read [Claude Code vs Antigravity](/blog/claude-code-vs-antigravity/); to leave it, see [Antigravity alternatives](/blog/antigravity-alternatives/). More explainers sit in our [Concepts hub](/blog/topics/concepts/).

## What is Google Antigravity?

Google Antigravity is Google's set of tools for handing software work to AI agents. Its [homepage](https://antigravity.google/), read 27 Dec 2026, calls it "The agent-first platform for how you build and work" and lists six products: the App, Mobile, extensions, CLI, IDE and SDK.

It started as an IDE, launched on 18 Nov 2025, per Google's [launch post](https://antigravity.google/blog/introducing-google-antigravity). The [2.0 post](https://antigravity.google/blog/introducing-google-antigravity-2) of 19 May 2026 added "a new, standalone desktop application" where "there is no IDE". Apps for Android and iOS [followed](https://antigravity.google/blog/antigravity-mobile/) on 21 Dec 2026.

<figure class="mg" data-scene="compass"><img src="/blog/assets/media/what-is-google-antigravity/compass.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a soft white compass with a yellow needle swings from a blue tile reading IDE to a sky tile reading App and on to a lilac tile reading CLI, then rests. Tap the compass to swing the needle to the next tile."><figcaption>Google's homepage, read 27 Dec 2026, lists the App, CLI and IDE among six products.</figcaption></figure>

## Which versions and platforms are there?

The main parts have their own versions on Google's [download page](https://antigravity.google/download), read 27 Dec 2026.

| Part | Version | Runs on |
| --- | --- | --- |
| App | v2.43.1 | macOS 13 or later, 64 bit Windows 10 or later, Linux, Googlebook |
| CLI (`agy`) | v1.5.30 here; 1.6.4 on GitHub, 24 Dec 2026 | macOS, Linux, Googlebook, Windows |
| IDE (Standalone) | v2.10.0 | macOS, Windows, Linux, Googlebook |
| SDK | v0.1.24 | Python |

The extensions cover VS Code, Visual Studio, JetBrains, Android Studio, Zed, Xcode and Eclipse. The mobile app needs Android 14, or iOS or iPadOS 26, or later.

## What is the Antigravity CLI?

The Antigravity CLI is `agy`, the same agent in your terminal. Its [README](https://github.com/google-antigravity/antigravity-cli), read 27 Dec 2026, says it "brings the core capabilities of Antigravity 2.0" to the terminal and that "Both interfaces run on the same core agent engine." It signs in through your system keyring or Google Sign-In. On macOS and Linux, install it and then type `agy`:

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

In Windows PowerShell the command is `irm https://antigravity.google/cli/install.ps1 | iex`.

The README warns that "AI coding agents are known to have certain security risks", and says Google collects "your Interactions data" unless you opt out in your settings. GitHub listed no licence for the repo on 27 Dec 2026.

## Is Google Antigravity free?

Yes, with a weekly quota. Google's [pricing page](https://antigravity.google/pricing), read 27 Dec 2026, lists these plans, in US dollars.

| Plan | Price | Quota, in Google's words | Models listed |
| --- | --- | --- | --- |
| Individual | $0/month (27 Dec 2026) | "Baseline agent quota refreshed weekly" | Gemini Helium, Gemini Hydrogen |
| Google AI Pro | $19.99/month (27 Dec 2026) | "Generous agent quota refreshed every 5 hours and higher weekly limits" | The same two, plus Gemini Neon, Gemini Carbon, Orchestrator, Claude Sonnet 5.5 (thinking), Claude Opus 5.5 (thinking) |
| Google AI Ultra | From $99.99/month (27 Dec 2026) | "Highest agent quota refreshed every 5 hours and maximum weekly limits" | The same seven |
| Business | Gemini Team from $20 or Gemini Enterprise from $30 per seat per month, billed annually (27 Dec 2026), or pay as you go | Team: "Generous per-user usage limits"; Enterprise: "Pooled quota and spend caps" | The same seven; Claude after admin opt in, billed by use |

Google adds: "Free trials may receive lower quota entitlements and more limited model availability depending on capacity." The Individual plan already lists parallel background agents, subagents, browser use, Remote Agents and scheduled tasks. Per Google's [models page](https://antigravity.google/docs/models), read 27 Dec 2026, Gemini Helium is the default on Free, Google AI Plus and standard Pro trials.

## Can Antigravity put a web app online?

Yes, from Remote Agents, the sessions that run in Google's cloud. Antigravity Apps turns a prompt into a live web app with its own HTTPS link, and a custom `.cloud.run` address if you ask for one. The conditions, from Google's [docs](https://antigravity.google/docs/apps), read 27 Dec 2026:

* **Where:** Remote Agents on the web, in the App, in the mobile app or in the CLI. Not in local sessions.
* **Who:** personal Google Accounts on Google AI Pro or Ultra. Not Free, Google AI Plus, work or school accounts.
* **At no cost:** up to 10 live apps and no credit card, if your account is eligible for the [Google Cloud Starter Tier](https://docs.cloud.google.com/docs/starter-tier). The ten are shared with other Google tools such as AI Studio. A service that hits its free limit pauses until the quota resets or you upgrade.
* **Not eligible:** accounts with a paid Cloud Billing account, now or in the past, with too little activity, or outside the supported territories.
* **Otherwise:** a standard Google Cloud project of your own, with billing enabled.

## How do Antigravity quotas work?

By available capacity and the work the agent does. Google's [plans docs](https://antigravity.google/docs/plans), read 27 Dec 2026, say baseline limits are "primarily determined by available capacity" and that "complex multi-step tasks consume more quota". Free and Google AI Plus have a weekly limit. Paid Pro and Ultra refresh every 5 hours, up to a higher weekly limit. The docs add that limits "are subject to modification".

Past the quota, paid Pro and Ultra accounts can use purchased AI credits. Your own Gemini API key is not a fallback: once it is active in the desktop App (personal accounts only), local conversations run on Gemini models only and bill to the key, even while you still have plan quota. In the CLI, [`/usage`](https://antigravity.google/docs/cli/commands/usage/) (alias `/quota`) shows what is left, and "The models in a group share a weekly limit and a five-hour limit."

<figure class="mg" data-scene="gauge"><img src="/blog/assets/media/what-is-google-antigravity/gauge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a soft white gauge labelled quota has a yellow needle that falls as work is done, then a mint band reading weekly and a sky band reading every 5 hours light up as it refills. Tap the gauge to switch between the two bands."><figcaption>Google's pricing page, read 27 Dec 2026: the Individual quota is refreshed weekly; Pro and Ultra are refreshed every 5 hours.</figcaption></figure>

## Do custom agents use more Antigravity quota?

Not any more, says a collaborator on Google's repo. In [issue 1890](https://github.com/google-antigravity/antigravity-cli/issues/1890), opened 26 Nov 2026, a user reported that custom agents drew "exactly 4.00× Gemini weekly and 5-hour quota per token" from CLI 1.5.17. On 27 Nov the collaborator called a higher rate intentional. On 30 Nov the same account wrote: "We have reverted this change, no update required on your end." It also said the team will look into other ways to curtail abuse. On 17 Dec another user measured the same rate for custom and default agents in CLI 1.5.32.

<figure class="mg" data-scene="hourglass"><img src="/blog/assets/media/what-is-google-antigravity/hourglass.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation of a quota rate reported in November 2026 and since reverted. On a white background a soft white hourglass with yellow sand stands between a blue tag reading default agent and a lilac tag reading custom agent; the sand trickles slowly while the blue tag is lit and runs faster when the lilac tag lights. Tap a tag to switch which one is lit."><figcaption>The past, not today: in Nov 2026 a user reported that custom agents drew quota faster. On 30 Nov a repo collaborator wrote that the change was reverted.</figcaption></figure>

Our view: check `/usage` before and after a long run with custom agents.

## Can you run Antigravity with other agents?

Yes, in an app that runs several agent CLIs side by side. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin) lists Antigravity among its engines, next to Claude Code and Codex. Our [install guide](/blog/how-to-install-and-use-munder-difflin/) walks through setup.

Three jobs to try from chat: [check a spreadsheet with OpenClaw](/blog/connect-openclaw-to-antigravity/), [write a notice with Meta Muse](/blog/connect-meta-muse-to-antigravity/) or [review a page with Grok Bot](/blog/connect-grok-bot-to-antigravity/).

<link rel="stylesheet" href="/blog/assets/media/what-is-google-antigravity/motion.css"><script defer src="/blog/assets/media/what-is-google-antigravity/motion.js"></script>
