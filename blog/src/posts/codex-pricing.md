---
title: "Codex Pricing: Every Plan, Usage Limit and API Rate (Dec 2026)"
description: "Codex pricing, updated 27 Dec 2026: which ChatGPT plans include Codex, US prices from $0 to $500, the allowance it shares with ChatGPT, credits and API rates."
date: 2026-10-05
updated: 2026-12-27
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "codex pricing"
secondaryKeywords: ["openai codex pricing", "codex plan", "codex plans", "codex usage limits", "is codex free", "codex api pricing"]
tags: ["Guides", "Codex", "Pricing", "Cost", "Engines"]
faq:
  - q: "How much does Codex cost?"
    a: "Codex has no price of its own. It comes with every ChatGPT plan: Free at $0, Go at $8, Plus at $20 and Pro at $100, $200 or $500 a month, plus Business seats from $20 per user a month billed annually ($25 monthly). You can also pay per token with an API key. These are US prices from OpenAI's pricing pages, checked 27 Dec 2026."
  - q: "Is Codex free?"
    a: "Yes, with limits. OpenAI's help centre says Codex is included across ChatGPT plans, including Free and Go, and the ChatGPT pricing page lists limited Codex access on Free. Codex Cloud is not included with Free or Go. Checked 27 Dec 2026."
  - q: "What are the Codex usage limits on Plus?"
    a: "OpenAI publishes estimates, not fixed caps. On 27 Dec 2026 the Codex pricing page estimated 17 to 180 local messages per five hours on GPT-6.2 Sol, 18 to 150 on GPT-6.3 Astra and 350 to 3,000 on GPT-6 Luna for Plus. It says weekly limits may also apply. On Plus accounts with shared usage, the same allowance also covers ChatGPT."
  - q: "Is it cheaper to use Codex with an API key or a ChatGPT plan?"
    a: "It depends on how you use it. OpenAI's Codex pricing page says API key sessions use separate API pricing and that API prices don't estimate included tasks. An API key suits automation such as CI, where you pay only for what runs. A plan suits daily interactive work."
  - q: "What happens when I hit my Codex limit?"
    a: "On Plus and Pro, eligible requests can use credits you already have, and eligible users can buy more without changing plans. Or wait for the reset time shown on the usage page. If you use up a shared allowance, you can still start a text chat on Instant in ChatGPT. That is from OpenAI's Codex pricing page and help centre on 27 Dec 2026."
---

Codex has no price of its own. It comes with every ChatGPT plan, from Free at $0 to Pro at $500 a month, or you pay per token with an API key. Our view: Plus is the right first plan for most developers. Prices, limits, credits and API rates checked 27 Dec 2026.

You can run Codex on its own, or inside [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and the [Guides hub](/blog/topics/guides/) has our other Codex walkthroughs.

## How much does Codex cost?

Codex costs whatever your ChatGPT plan costs, because it comes with the plan. The exception is a legacy Codex seat, which some older Business workspaces can keep and which runs on workspace credits. Here is what OpenAI lists, in US dollars:

| Plan | US price (checked 27 Dec 2026) | What OpenAI lists for Codex |
| --- | --- | --- |
| Free | $0 | Limited Codex access in the desktop app, no Codex Cloud |
| Go | $8 a month | Same Codex access as Free, no Codex Cloud |
| Plus | $20 a month | Web, CLI, IDE extension and iOS, Codex Cloud, automatic code review, Slack |
| Pro 100 | $100 a month | Everything in Plus, no five hour limit on the shared allowance |
| Pro 200 | $200 a month | More usage than Pro 100, Ultrafast on GPT-6.2 Sol only |
| Pro 500 | $500 a month | Highest included usage, Ultrafast on more models |
| Business, Standard seat | $20 per user a month billed annually, $25 monthly | Desktop and mobile apps, larger cloud machines, admin controls |
| Business, Premium seat | $100 per user a month billed annually, $125 monthly | More usage than a Standard seat, no five hour limit |
| API key | API token rates | Local work in the desktop app, CLI, SDK and IDE extension; no cloud features |

Sources: OpenAI's [Codex pricing page](https://learn.chatgpt.com/docs/pricing), the [ChatGPT pricing page](https://chatgpt.com/pricing), the [business pricing page](https://openai.com/business/pricing/) and the [Pro tiers article](https://help.openai.com/en/articles/9793128). A new Business workspace can start with [one paid seat](https://help.openai.com/en/articles/8792828). Pro is billed monthly only, according to the Pro article.

## Which ChatGPT plans include Codex?

All of them. OpenAI's [help centre](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) says "Codex is included across ChatGPT plans, including Free and Go". The plan decides where you can use it and how much.

The Free and Go cards on the Codex pricing page list the desktop app only, "subject to rollout". Plus is the first card that lists the web, the CLI, the IDE extension and iOS. Codex Cloud, which runs tasks on OpenAI's machines, is for eligible Plus, Pro, Business, Enterprise, Healthcare and Education accounts, subject to rollout and workspace settings, and the help centre says it is not included with Free or Go. [What Codex is](/blog/what-is-codex/) explains each surface. [What Codex Cloud is](/blog/what-is-codex-cloud/) covers the cloud part.

{% img "note-1" %}

## What are the Codex usage limits?

There is no fixed message count. OpenAI publishes estimates of local messages per five hour period for Plus and Standard Business seats:

| Model | Estimated local messages per five hours (checked 27 Dec 2026) |
| --- | --- |
| GPT-6.3 Astra | 18 to 150 |
| GPT-6.2 Astra | 6 to 50 |
| GPT-6.2 Sol | 17 to 180 |
| GPT-6 Astra | 5 to 45 |
| GPT-6.1 Sol | 15 to 160 |
| GPT-6.1 Terra | 35 to 285 |
| GPT-6 Sol | 15 to 150 |
| GPT-6 Luna | 350 to 3,000 |

Three more rules:

* **Weekly limits may also apply.** On Plus accounts with shared usage and on Business Standard seats, you need room in both the five hour and the weekly limit. OpenAI says the percentage left on your usage page does not translate to a fixed number of messages.
* **Pro and Business Premium have a weekly limit only.** OpenAI's [usage limits article](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) lists a weekly limit for them, and the Codex pricing page says Pro currently has no five hour limit.
* **Speed costs extra.** Fast mode uses included usage at 2x the Standard rate on GPT-6.3 Astra, GPT-6.2 Astra and GPT-6.2 Sol, and 2.5x on the GPT-6.1 and GPT-6 models. On ChatGPT Business, Fast uses the Standard rate through 31 Dec 2026.

To see where you stand, type `/status` in a Codex CLI session or open the usage dashboard. See our [Codex plan tips](/blog/codex-max-plan-tips/) and [limits compared](/blog/codex-vs-claude-code-usage-limits/).

## Does ChatGPT now share the Codex allowance?

Yes, on many accounts. OpenAI's [help page](https://help.openai.com/en/articles/20001733), read 27 Dec 2026, says ChatGPT and Codex share one included allowance on Pro, on Standard and Premium seats in eligible self serve Business workspaces, and on Plus accounts with shared usage.

* **Counts:** Codex, higher reasoning or advanced models, Voice and image generation.
* **Doesn't count:** text chats on Instant, which stay unlimited subject to abuse safeguards.

Open **Settings**, then **Usage**, to see what is left. [ChatGPT usage limits](/blog/chatgpt-usage-limits/) goes through each plan.

## What happens when you hit the limit?

You wait for the reset or use credits. On Plus and Pro, eligible requests can use credits you already have, and eligible users can buy more without changing plans. Any user can also run extra local chats with an API key.

Credits are charged per million tokens at Standard speed (checked 27 Dec 2026):

| Model | Input | Cached input | Output |
| --- | --- | --- | --- |
| GPT-6.3 Astra | 200 credits | 10 credits | 1,000 credits |
| GPT-6.2 Sol | 50 credits | 2.5 credits | 250 credits |
| GPT-6.1 Terra | 25 credits | 1.25 credits | 125 credits |
| GPT-6 Luna | 2.5 credits | 0.25 credits | 12.5 credits |

OpenAI says a typical Codex task with GPT-6.2 Sol may use 2 to 15 credits. Its [credits article](https://help.openai.com/en/articles/12642688) lists more models. The Codex pricing page says credit purchase prices depend on your plan or agreement.

## What does Codex cost with an API key?

With an API key you pay per token and skip the subscription. OpenAI's [API pricing page](https://developers.openai.com/api/docs/pricing) lists these Standard rates per million tokens, short context, checked 27 Dec 2026:

| Model | Input | Cached input | Output |
| --- | --- | --- | --- |
| `gpt-6.3-astra` | $8.00 | $0.40 | $40.00 |
| `gpt-6.2-sol` | $2.00 | $0.10 | $10.00 |
| `gpt-6.1-terra` | $1.00 | $0.05 | $5.00 |
| `gpt-6-luna` | $0.10 | $0.01 | $0.50 |

Long context requests cost more: `gpt-6.2-sol` rises to $4.00 input and $15.00 output. An API key runs local Codex work in the desktop app, the CLI, the SDK and the IDE extension, with no cloud features such as GitHub code review or Slack.

{% img "note-2" %}

## Is Codex free?

Yes, with limits. The ChatGPT pricing page lists "Limited Codex access" on the $0 plan, without Codex Cloud. The message estimates on the Codex pricing page are for Plus and Standard Business. To set up the terminal client, see our [Codex CLI install guide](/blog/how-to-install-codex-cli/).

## Which Codex plan should you buy?

Buy the smallest plan that covers your week.

* **Solo, trying it out.** Start on Free in the desktop app. Move to Plus at $20 when you want Codex Cloud. Plus is also the first plan whose card lists the CLI.
* **Solo, a few focused sessions a week.** Plus.
* **Heavy daily use.** Pro 100 first, since it drops the five hour limit. Step up to Pro 200 only if the weekly limit still stops you. Pro 500 has the highest included usage, and Ultrafast on more than GPT-6.2 Sol.
* **A team.** Business Standard seats, with Premium seats for the heaviest users.
* **CI and scripts.** An API key, so the pipeline never eats a person's allowance.

Still deciding between tools? Our [Codex vs Claude Code comparison](/blog/codex-cli-vs-claude-code/) puts the plans side by side.
