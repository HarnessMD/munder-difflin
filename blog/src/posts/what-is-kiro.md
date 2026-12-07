---
title: "What Is Kiro? AWS's Agentic IDE, CLI and Plans, Explained"
seoTitle: "What Is Kiro? AWS's Agentic IDE, Plans and Credits"
description: "Kiro is AWS's agentic engineering system: an IDE, CLI, web and mobile apps. Kiro Free is $0 a month with 50 credits. Plans checked 30 Nov 2026."
date: 2026-11-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "kiro"
secondaryKeywords: ["what is kiro", "kiro ide", "kiro pricing", "kiro cli", "kiro specs", "kiro credits"]
tags: ["Concepts", "Kiro", "IDE", "CLI Agents", "Pricing"]
faq:
  - q: "Is Kiro free?"
    a: "Yes, with limits. Kiro's pricing page, read 30 Nov 2026, lists Kiro Free at $0 per month with 50 credits and \"Open-weight models and Claude Sonnet 4.5\". Paid plans run from Kiro Pro at $20 per user a month with 1,000 credits to Kiro Power at $200 per user a month with 10,000 credits."
  - q: "Who makes Kiro?"
    a: "AWS. Kiro's homepage, read 30 Nov 2026, says it is \"Built and run by AWS\", and its downloads page says that by downloading and using Kiro you agree to the AWS Customer Agreement."
  - q: "What is a Kiro credit?"
    a: "Kiro's pricing page, read 30 Nov 2026, calls a credit \"a unit of work in response to user prompts\". Simple prompts can use less than 1 credit, a spec task usually more, and models use credits at different rates. On individual plans, unused monthly credits do not roll over."
  - q: "Does Kiro have a CLI?"
    a: "Yes. Kiro CLI 3.6.2 was the version on Kiro's downloads page on 30 Nov 2026, for macOS, Windows and Linux. The page says it runs Kiro \"in any terminal, or headless in scripts and CI.\""
  - q: "What is the AWS Quick and Kiro connection?"
    a: "AWS announced it on 30 Nov 2026. AWS says Quick prepares a task brief and, with the user's approval, hands it to Kiro, which creates or updates the project's code on the user's computer. AWS lists it as in preview, and administrators register to request access."
---

Kiro is an agentic AI engineering system built and run by AWS: an IDE, a CLI, a web app, mobile apps and Kiro Crew, for planning, building and reviewing software with agents. Kiro Free costs $0 a month with 50 credits; Kiro Pro is $20 per user a month with 1,000 credits. Checked 30 Nov 2026.

Below: what Kiro is, how specs and hooks work, the plans, and this week's AWS Quick connection. To compare, read [What is Google Antigravity?](/blog/what-is-google-antigravity/) and [AWS Quick alternatives](/blog/aws-quick-alternatives/). More explainers sit in our [Concepts hub](/blog/topics/concepts/).

## What is Kiro?

Kiro is AWS's set of agent apps for software work, on your own computer or in the cloud. Its [homepage](https://kiro.dev/), read 30 Nov 2026, says Kiro agents "plan, build, review, and verify real engineering work on your local machine, or in the cloud." It calls Kiro "an agentic AI engineering system available via an IDE, CLI, web interface, mobile app, and Kiro Crew", and says it is "Built and run by AWS".

The [Kiro Crew repo](https://github.com/kirodotdev/KiroCrew) has an Apache 2.0 licence file. The main [Kiro repo](https://github.com/kirodotdev/Kiro) has no licence file; its README calls it "the public issue and feedback tracker for Kiro" and says "The Kiro product source code is not hosted here."

| Fact | On 30 Nov 2026 | Page |
| --- | --- | --- |
| Maker | "Built and run by AWS" | [Homepage](https://kiro.dev/) |
| Platforms | IDE, CLI and Crew for macOS, Windows and Linux; Web; Mobile | [Downloads](https://kiro.dev/downloads/) |
| Latest CLI | Kiro CLI 3.6.2, dated 25 Nov 2026 | [Changelog](https://kiro.dev/changelog/) |
| Free plan | Kiro Free, $0 per month, 50 credits | [Pricing](https://kiro.dev/pricing/) |
| Paid plans | $20, $40, $100 or $200 per user / month | [Pricing](https://kiro.dev/pricing/) |
| Teams | $20 per seat / month, 500 included credits per seat each month | [Pricing](https://kiro.dev/pricing/) |
| Licence | Main repo: no licence file. Kiro Crew: Apache 2.0 | [GitHub](https://github.com/kirodotdev) |

By default, the pricing page says, prompts go to "Auto, an agent that uses a mix of different frontier models". You can also pick a model, "including OpenAI's GPT-5.6 (Sol, Terra, and Luna), Anthropic's Claude models (Opus 5.5, Opus 5, Sonnet 5.5, and Haiku 5.5), xAI's Grok 4.7, and open weight models such as Kimi K3, DeepSeek 3.2, MiniMax M2.5, GLM-5, and Qwen3 Coder Next." The [models page](https://kiro.dev/docs/models/) lists GPT 6 Luna, GPT 6.2 Astra and Claude Fable 5.2 in Preview for Kiro Enterprise organizations.

## What are Kiro specs, steering and hooks?

They are three ways to shape agent work: specs plan it, steering files hold your rules, and hooks run actions when events happen. Kiro's [specs docs](https://kiro.dev/docs/specs/), read 30 Nov 2026, call specs "structured artifacts that formalize the development process for features and bug fixes". Every spec generates three files: `requirements.md` (or `bugfix.md` for a bug), `design.md` and `tasks.md`. When you run all tasks, the docs say Kiro "runs independent tasks concurrently".

<figure class="mg" data-scene="blueprint"><img src="/blog/assets/media/what-is-kiro/blueprint.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a sky blueprint roll unrolls into three soft white sheets in a row, reading requirements, design and tasks, and a yellow pencil ticks each sheet in turn while a mint check appears on it. Tap the roll to roll it up and unroll it again."><figcaption>Kiro's specs docs, read 30 Nov 2026: every spec generates three files, for requirements, design and tasks.</figcaption></figure>

The [steering docs](https://kiro.dev/docs/steering/) say: "Steering gives Kiro persistent knowledge about your project through markdown files." Workspace steering lives in `.kiro/steering/`.

The [hooks docs](https://kiro.dev/docs/hooks/) say: "Hooks run shell commands or agent prompts automatically when specific events happen in your session". Their example is a `PostFileSave` hook named "Lint on save" that runs ESLint "whenever the agent saves or edits a TypeScript file", stored in `.kiro/hooks/`. Kiro CLI 3.6.0, dated 23 Nov 2026 on the [changelog](https://kiro.dev/changelog/), added SubagentStop hooks.

<figure class="mg" data-scene="jackinthebox"><img src="/blog/assets/media/what-is-kiro/jackinthebox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a soft white file card reading PostFileSave slides into a blue box with a yellow crank; the crank turns, the lid pops and a lilac spring lifts a mint flag reading Lint on save. Tap the box to save the file again and pop the flag."><figcaption>Kiro's hooks docs, read 30 Nov 2026: a PostFileSave hook named Lint on save runs ESLint when the agent saves or edits a TypeScript file.</figcaption></figure>

## Is Kiro free?

Yes: Kiro Free is $0 per month with 50 credits, and paid plans add more credits and models. Kiro's [pricing page](https://kiro.dev/pricing/), read 30 Nov 2026, lists:

| Plan | Price | Credits | Models, in Kiro's words |
| --- | --- | --- | --- |
| Kiro Free | $0 per month | 50 credits | "Open-weight models and Claude Sonnet 4.5" |
| Kiro Pro | $20 per user / month | 1,000 credits | "Premium models" |
| Kiro Pro+ | $40 per user / month | 2,000 credits | "Premium models" |
| Kiro Pro Max | $100 per user / month | 5,000 credits | "Premium models" |
| Kiro Power | $200 per user / month | 10,000 credits | "Premium models" |
| Teams of 2 or more | $20 per seat / month | 500 included credits per seat per month | Credit pooling |

Paid plans can buy "Add-on credits ($0.04/credit)". The page says: "when you first upgrade to Pro, you'll get the rest of the month free, plus 500 trial credits to use within 12 months." On individual plans, "Unused credits do not roll over to the next month"; extra credits you buy "expire 12 months from the date of purchase". Kiro Web is "Available to Kiro Pro, Pro+, Pro Max, and Power users."

A credit is "a unit of work in response to user prompts". Simple prompts can use less than 1 credit and a spec task usually more. The page's example: a task that costs X credits in Auto costs "1.3X credits" with Sonnet 4.6.

<figure class="mg" data-scene="coinpurse"><img src="/blog/assets/media/what-is-kiro/coinpurse.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a yellow coin purse opens and soft white coins drop in under a sky label reading Kiro Free 50 credits; the label then turns mint and reads Kiro Pro 1,000 credits as more coins fall. Tap the purse to switch between the two labels."><figcaption>Kiro's pricing page, read 30 Nov 2026: Kiro Free has 50 credits a month; Kiro Pro has 1,000 credits.</figcaption></figure>

## What is new in Kiro this week?

AWS announced a Kiro connection for AWS Quick, its AI workspace, on 30 Nov 2026, the first day of [AWS re:Invent](https://aws.amazon.com/events/reinvent/) (Nov 30 to Dec 4). In [AWS's post](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work), AWS says "Quick connects with Kiro, the agentic engineering system, helping teams turn research and plans into software without leaving Quick." AWS says Quick "prepares a task brief and, with the user's approval, hands it to Kiro", and "Kiro creates or updates the project's code on the user's computer" while users steer from Quick. The post lists it under "Now in preview".

AWS's [What's New note](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-kiro-integration-shared-license/) of 30 Nov adds a shared license: "Each $20-per-month Kiro seat adds 500 monthly credits to a pool shared within your AWS account and Region." It says: "This will be available in the following AWS Regions: US East (N. Virginia), and Europe (Frankfurt)." Administrators register "To request access to preview".

Kiro's own changelog for the week before: Kiro CLI 3.6.0 on 23 Nov, Kiro Enterprise for iPhone on 24 Nov, and GPT 6.2 Astra (25 Nov) and GPT 6 Luna (27 Nov) rolling out in Preview to Kiro Enterprise.

## Can you run Kiro with other agents?

Kiro's pricing page allows its subscriptions in Kiro's own apps and ACP compatible IDEs, but not through outside automation harnesses. It lists Kiro IDE, Kiro CLI, Kiro Web, the iOS and Android apps, Kiro Crew, "ACP compatible IDEs" and CI/CD automation, and says use through "third-party automation harnesses (such as OpenClaw) that route requests outside of Kiro's native interfaces is not permitted."

For a team of agents on other engines, [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 30 Nov 2026, lists engines such as Claude Code, Codex and Gemini CLI, and says "Each agent picks its own, so one office can mix them." Kiro is not on that list. Our [install guide](/blog/how-to-install-and-use-munder-difflin/) walks through setup.

<link rel="stylesheet" href="/blog/assets/media/what-is-kiro/motion.css"><script defer src="/blog/assets/media/what-is-kiro/motion.js"></script>
