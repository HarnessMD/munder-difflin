---
title: "What Is Google Antigravity? The Agent App, IDE and CLI, Explained"
seoTitle: "What Is Google Antigravity? Plans, Quotas and the CLI"
description: "Google Antigravity is Google's agent platform: a desktop app, CLI, IDE and SDK, free to start with a weekly quota. Plans and limits, 30 Nov 2026."
date: 2026-11-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "google antigravity"
secondaryKeywords: ["what is antigravity", "antigravity cli", "antigravity ide", "antigravity pricing", "antigravity quota", "is antigravity free"]
tags: ["Concepts", "Antigravity", "CLI Agents", "IDE", "Pricing"]
faq:
  - q: "Is Google Antigravity free?"
    a: "Yes, with limits. Google's pricing page, read 30 Nov 2026, lists the Individual plan at $0 a month with a \"Baseline agent quota refreshed weekly\". Google's plans post of 19 May 2026 puts Google AI Pro at $20 a month and Google AI Ultra at $100 or $200 a month."
  - q: "What is the Antigravity CLI?"
    a: "It is `agy`, the Antigravity agent in your terminal. Its README says it brings the core capabilities of Antigravity 2.0 to the terminal and that both run on the same core agent engine. On 30 Nov 2026 the latest release on GitHub was 1.5.20, published 29 Nov, and GitHub listed no licence for the repo."
  - q: "Which models does Google Antigravity offer?"
    a: "Gemini 4 Hydrogen on every plan. Google's pricing page, read 30 Nov 2026, adds Gemini 4 Neon, Gemini 4 Carbon, Orchestrator, Claude Sonnet 5.5 (thinking) and Claude Opus 5.5 (thinking) on Google AI Pro and Ultra. Gemini 4 Argon, Gemini 3.8 Flash, GPT-OSS-120b and the Claude 4.6 models carry the note \"Will be removed on November 30, 2026.\""
  - q: "Do custom agents use more Antigravity quota?"
    a: "A user reported on 26 Nov 2026, in issue 1890 on Google's antigravity-cli repo, that custom agents drew 4 times the quota per token in CLI 1.5.17 compared with 1.5.16. A repo collaborator replied on 27 Nov that custom agents \"draw quota at a higher rate than the default agent\", called it intentional and closed the issue. The reply gives no figure, and Google's plans docs did not mention the rate on 30 Nov 2026."
  - q: "Can I use Google Antigravity with a Google Workspace account?"
    a: "Not on Pro or Ultra. Google's pricing page, read 30 Nov 2026, says \"Google AI Pro and Ultra plans require a personal Google Account.\" A Workspace user can sign in with a personal account, use their own Google Cloud project, or use Gemini Enterprise."
---

Google Antigravity is Google's platform for AI agents that build software: a desktop app, a terminal CLI called `agy`, a standalone IDE, editor extensions and a Python SDK. You can start on Google's Individual plan, $0 a month on 30 Nov 2026, with a baseline agent quota that refreshes weekly. Checked 30 Nov 2026.

Below: each part, the plans and limits, and a quota report on Google's own GitHub repo. For the head to head, read [Claude Code vs Antigravity](/blog/claude-code-vs-antigravity/); to leave it, see [Antigravity alternatives](/blog/antigravity-alternatives/). More explainers sit in our [Concepts hub](/blog/topics/concepts/).

## What is Google Antigravity?

Google Antigravity is Google's set of tools for handing software work to AI agents. Its [homepage](https://antigravity.google/), read 30 Nov 2026, calls it "our agentic development platform" and lists five products: the App, CLI, IDE, SDK and Extensions for other editors.

It started as an IDE, launched on 18 Nov 2025 and "available in public preview at no charge", per Google's [launch post](https://antigravity.google/blog/introducing-google-antigravity). The [2.0 post](https://antigravity.google/blog/introducing-google-antigravity-2) of 19 May 2026 added "a new, standalone desktop application" where "there is no IDE". The homepage now calls the app "Your command center to manage multiple local agents in parallel."

<figure class="mg" data-scene="compass"><img src="/blog/assets/media/what-is-google-antigravity/compass.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a soft white compass with a yellow needle swings from a blue tile reading IDE to a sky tile reading App and on to a lilac tile reading CLI, then rests. Tap the compass to swing the needle to the next tile."><figcaption>Google's homepage, read 30 Nov 2026, lists the App, CLI and IDE among five products.</figcaption></figure>

## Which versions and platforms are there?

Each part has its own version on Google's [download page](https://antigravity.google/download), read 30 Nov 2026.

| Part | Version | Runs on |
| --- | --- | --- |
| App | v2.36.0 | macOS 13 or later, 64 bit Windows 10 or later, Linux, Googlebook |
| CLI (`agy`) | v1.5.16 here; 1.5.20 on GitHub, 29 Nov 2026 | macOS, Linux, Googlebook, Windows |
| IDE (Standalone) | v2.8.0 | macOS, Windows, Linux |
| Extensions | VS Code v1.13.0; JetBrains, Zed and Xcode v1.5.0 | Those editors, plus Eclipse and Visual Studio |
| SDK | v0.1.24 | Python; Apache-2.0 on GitHub |

## What is the Antigravity CLI?

The Antigravity CLI is `agy`, the same agent in your terminal. Its [README](https://github.com/google-antigravity/antigravity-cli), read 30 Nov 2026, says it "brings the core capabilities of Antigravity 2.0" to the terminal and that "Both interfaces run on the same core agent engine." It signs in through your system keyring or Google Sign-In. On macOS and Linux, install it and then type `agy`:

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

In Windows PowerShell the command is `irm https://antigravity.google/cli/install.ps1 | iex`.

The README warns that "AI coding agents are known to have certain security risks", and says Google collects "your Interactions data" unless you opt out in your settings. GitHub listed no licence for the repo on 30 Nov 2026. Its [releases](https://github.com/google-antigravity/antigravity-cli/releases) show 1.5.20, published 29 Nov.

## Is Google Antigravity free?

Yes, with a weekly quota. Google's [pricing page](https://antigravity.google/pricing), under "Subscription plans" on 30 Nov 2026, lists these plans.

| Plan | Price | Quota, in Google's words | Models listed (staying) |
| --- | --- | --- | --- |
| Individual | $0/month | "Baseline agent quota refreshed weekly" | Gemini 4 Hydrogen |
| Google AI Pro | $20/month (19 May 2026 post) | "Generous agent quota refreshed every 5 hours and higher weekly limits" | Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen, Orchestrator, Claude Sonnet 5.5 (thinking), Claude Opus 5.5 (thinking) |
| Google AI Ultra | $100 or $200/month (19 May 2026 post) | "Highest agent quota refreshed every 5 hours and maximum weekly limits" | The same six |
| Business, via Google Cloud | Standard or Plus from "$30 USD per seat per month" for eligible Gemini Enterprise customers (30 Nov 2026), or pay as you go | "consumption-based pricing" | Gemini models; Claude after admin opt in |

Google adds: "Free trials may receive lower quota entitlements and more limited model availability depending on capacity." The pricing page shows no Pro or Ultra price. Google's [plans post of 19 May 2026](https://antigravity.google/blog/changes-to-antigravity-plans) gives Google AI Pro at "$20/month", a new Ultra tier at "$100/month" and the top tier cut "from $250 to $200 per month". The free plan already includes "Parallel background agents, subagents, browser use, and scheduled tasks".

The model list changes today. Gemini 4 Argon, Gemini 3.8 Flash, GPT-OSS-120b and the Claude 4.6 models carry the note "Will be removed on November 30, 2026." Google's [models page](https://antigravity.google/docs/models) says Gemini 4 Hydrogen "is available on all plans and is the default model for Free, Google AI Plus, and standard Google AI Pro trial accounts." The pricing page adds that "Google AI Pro and Ultra plans require a personal Google Account", so Workspace users need a personal account, their own Google Cloud project or Gemini Enterprise.

## How do Antigravity quotas work?

By available capacity and the work the agent does. Google's [plans docs](https://antigravity.google/docs/plans), read 30 Nov 2026, say the baseline limits are "primarily determined by available capacity" and "correlate with the amount of work done by the agent", so "more complex tasks consume more quota". Free and Google AI Plus users get "A meaningful quota, refreshed weekly"; paid Pro gets "A high, generous quota, refreshed every five hours until the weekly limit is reached". The docs add: "Usage limits for this service are subject to modification."

Past the quota, Pro and Ultra users "can use purchased AI credits". There is "currently no support" for bringing your own key for more limits. In the CLI, [`/usage`](https://antigravity.google/docs/cli/commands/usage/) (alias `/quota`) shows what is left, and "The models in a group share a weekly limit and a five-hour limit."

<figure class="mg" data-scene="gauge"><img src="/blog/assets/media/what-is-google-antigravity/gauge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a soft white gauge labelled quota has a yellow needle that falls as work is done, then a mint band reading weekly and a sky band reading every 5 hours light up as it refills. Tap the gauge to switch between the two bands."><figcaption>Google's pricing page, read 30 Nov 2026: the Individual quota is refreshed weekly; Pro and Ultra are refreshed every 5 hours.</figcaption></figure>

## Do custom agents use more Antigravity quota?

A user reports they do, and a collaborator on Google's repo says a higher rate is intentional. In [issue 1890](https://github.com/google-antigravity/antigravity-cli/issues/1890), opened 26 Nov 2026, a user reports that from CLI 1.5.17, `agy acp --agent <custom-agent>` drew "exactly 4.00× Gemini weekly and 5-hour quota per token" compared with 1.5.16, with the default agent unchanged. That figure is their own measurement, and the [1.5.17 release notes](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.17) do not mention a custom agent rate.

On 27 Nov 2026 an account marked as a repo collaborator replied: "This is intentional, not a regression." Custom agents, plugin agents and their subagents "draw quota at a higher rate than the default agent"; for the standard rate, it says to run without `--agent` and put instructions in rules or skills. That account closed the issue as completed that day, with 47 comments by 04:05 UTC on 30 Nov 2026.

<figure class="mg" data-scene="hourglass"><img src="/blog/assets/media/what-is-google-antigravity/hourglass.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a soft white hourglass with yellow sand stands between a blue tag reading default agent and a lilac tag reading custom agent; the sand trickles slowly while the blue tag is lit and runs faster when the lilac tag lights. Tap a tag to switch which one is lit."><figcaption>A user reported on 26 Nov 2026 that custom agents drew more quota per token; a repo collaborator replied on 27 Nov that the higher rate is intentional.</figcaption></figure>

The reply gives no number. Google's pricing page, plans docs and [subagents docs](https://antigravity.google/docs/subagents/) did not mention a custom agent rate on 30 Nov 2026. The issue was [discussed on Hacker News](https://news.ycombinator.com/item?id=50686688), with 618 points at 04:05 UTC that day.

Our view: if you rely on custom agents, check `/usage` before and after a run.

To check a spreadsheet from chat, [connect OpenClaw to an Antigravity agent](/blog/connect-openclaw-to-antigravity/).

## Can you run Antigravity with other agents?

Yes, in an app that runs several agent CLIs side by side. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 30 Nov 2026, lists Antigravity among its engines with Claude Code, Codex and Gemini CLI, and says "Each agent picks its own, so one office can mix them." Our [install guide](/blog/how-to-install-and-use-munder-difflin/) walks through setup.

For a writing example, [connect Meta Muse to an Antigravity agent](/blog/connect-meta-muse-to-antigravity/) and turn a change in opening hours into a notice.

To send a page review from chat, [connect Grok Bot to Antigravity](/blog/connect-grok-bot-to-antigravity/).

<link rel="stylesheet" href="/blog/assets/media/what-is-google-antigravity/motion.css"><script defer src="/blog/assets/media/what-is-google-antigravity/motion.js"></script>
