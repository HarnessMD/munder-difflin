---
title: "Claude Sonnet 5.6: what is new, price and where you get it"
seoTitle: "Claude Sonnet 5.6: What Is New, Price and Where to Get It"
description: "Claude Sonnet 5.6 came out on 21 Dec 2026 at $2 input and $10 output per million tokens, and it is the Free plan default. What changed and where to get it."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude sonnet 5.6"
secondaryKeywords: ["claude-sonnet-5-6", "claude sonnet 5.6 price", "claude sonnet 5.6 release date", "claude sonnet 5.6 free", "what is new in claude sonnet 5.6"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "How much does Claude Sonnet 5.6 cost?"
    a: "Anthropic's pricing page, read 22 Dec 2026, lists $2 per million input tokens and $10 per million output tokens, the same as Sonnet 5.5. The Batch API halves that to $1 and $5."
  - q: "Is Claude Sonnet 5.6 free?"
    a: "Yes, on claude.ai. Anthropic's announcement of 21 Dec 2026 says Sonnet 5.6 is the new default model on the Free plan. API use is paid per token."
  - q: "What is the model ID for Claude Sonnet 5.6?"
    a: "It is claude-sonnet-5-6 on the Claude API, Google Cloud, Microsoft Foundry and Claude Platform on AWS, and global.anthropic.claude-sonnet-5-6 on Amazon Bedrock, per the model page read 22 Dec 2026."
  - q: "Is Claude Sonnet 5.6 better than Sonnet 5.5?"
    a: "On most of Anthropic's own figures of 21 Dec 2026, yes: 52.1% on FrontierCode 2.0 Main against 42.2%. On Terminal-Bench 4.1 it is slightly behind, at 67.9% against 68.8%."
  - q: "Does Claude Sonnet 5.6 cost more in Claude Code?"
    a: "Anthropic says it pulls more tools into its context and costs around 10% more at default levels in Claude Code, even though the price per token is unchanged. A lower effort level cuts cost."
---

Claude Sonnet 5.6 is Anthropic's faster, cheaper model, released 21 Dec 2026 alongside Opus 5.6. On 22 Dec 2026 it costs $2 per million input tokens and $10 per million output tokens, the same as Sonnet 5.5, and it is now the default model on the claude.ai Free plan. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-sonnet-5-6&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source (read 22 Dec 2026) |
| --- | --- | --- |
| Released | 21 Dec 2026 | Sonnet 5.6 model page |
| API ID | `claude-sonnet-5-6` | Sonnet 5.6 model page |
| Price per million tokens | $2 input, $10 output | Pricing page |
| Context window | 1M tokens | Sonnet 5.6 model page |
| Max output | 128K tokens | Sonnet 5.6 model page |
| Speed | Fast (Opus 5.6 is Moderate) | Models page |
| Thinking | Adaptive, always on; default effort medium | Sonnet 5.6 model page |
| Knowledge cutoff | Oct 2026 | Sonnet 5.6 model page |
| claude.ai Free plan | Default model | Announcement, 21 Dec 2026 |

## What is Claude Sonnet 5.6?

It is the middle model in Anthropic's current lineup, between Opus 5.6 and Haiku 5.5. The [model page](https://platform.claude.com/docs/en/models/sonnet-5-6/overview) calls it "The best combination of speed and intelligence" and says it is built for well scoped coding, agent and enterprise work.

Typical uses on that page: bug fixes, targeted code generation, data analysis, content creation, visual understanding and agentic tool use. Like Opus 5.6, thinking is always on and you set its depth with effort, which defaults to medium. The [models page](https://platform.claude.com/docs/en/models/overview) rates its latency as Fast, one step quicker than Opus 5.6.

## What is new in Claude Sonnet 5.6?

It is a clear step up from Sonnet 5.5, and Anthropic says it is more dependable on high volume work. The [announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) of 21 Dec 2026 says it "shows greatly improved intelligence compared with Claude Sonnet 5.5", and that it is more dependable on high volume work. Three examples from the post:

* An external tester had it audit 540 pages of company documents. It found 94% of planted errors, against 65% for Sonnet 5.5.
* In a test of Anthropic's own, it got all 1,048 edits correct. Sonnet 5.5 missed 44 of them.
* It fixed 34% more design bugs than Sonnet 5.5.

Anthropic's figures from 21 Dec 2026, at each model's highest effort where reported, mostly agree. It scores 52.1% on FrontierCode 2.0 Main against 42.2% for Sonnet 5.5, 50.0% on AutomationBench 1.5 against 35.0%, and 82.0% on BenchCAD 2.1 with tools against 60.9%. One row goes the other way: on Terminal-Bench 4.1 it scores 67.9%, slightly below Sonnet 5.5 at 68.8%. At medium effort on the AA Intelligence Index v5.1, Anthropic reports 49 for Sonnet 5.6 against 28 for Sonnet 5.5.

John Ruelas of Ramp put it plainly: "Claude Sonnet 5.6 is the first Sonnet model I’ve found usable as a daily driver."

<figure class="mg" data-scene="audit"><img src="/blog/assets/media/claude-sonnet-5-6/audit.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A tall stack of paper labelled 540 pages sits in the middle. Two magnifying glasses pass over it in turn. The first, labelled Sonnet 5.6, leaves small green flags on the edge of the stack and a counter climbs to 94% of planted errors found. The second, labelled Sonnet 5.5, leaves fewer flags and its counter stops at 65%. Tapping replays it."><figcaption>An external tester's 540 page audit, as reported in Anthropic's announcement of 21 Dec 2026.</figcaption></figure>

## How much does Claude Sonnet 5.6 cost?

It costs $2 per million input tokens and $10 per million output tokens on Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing), read 22 Dec 2026. That is half the price of Opus 5.6 and the same as Sonnet 5.5.

| Per million tokens, pricing page, 22 Dec 2026 | Sonnet 5.6 |
| --- | --- |
| Input | $2 |
| Output | $10 |
| Cache write, 5 minutes | $2.50 |
| Cache write, 1 hour | $4 |
| Cache read | $0.10 |
| Batch API | $1 input, $5 output |

The pricing page lists no fast mode price for Sonnet 5.6 as of 22 Dec 2026. The full 1M token context is billed at the standard rate.

Same price per token does not always mean the same bill. The announcement says Sonnet 5.6 "pulls more tools into its context and costs around 10% more at default levels in Claude Code." It also says that "setting Sonnet 5.6’s effort level to Low reduces costs while still producing stronger results than Sonnet 5.5." Factory reported that medium effort used about 45% fewer output tokens per run than high effort. Our [Opus 5.6 pricing page](/blog/claude-opus-5-6-pricing/) covers both models with a worked example.

<figure class="mg" data-scene="meter"><img src="/blog/assets/media/claude-sonnet-5-6/meter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two identical price tags hang side by side, reading Sonnet 5.5, $2 and $10, and Sonnet 5.6, $2 and $10, with a line under them that reads same price per token. Below, a meter labelled Claude Code, default effort, fills a little further for Sonnet 5.6 and a tag reads about 10% more. A dial then turns to Low and the meter drops, with a tag that reads Low effort, lower cost. Tapping replays it."><figcaption>Same price per token, a bit more per session in Claude Code at default effort. Pricing page read 22 Dec 2026 and announcement of 21 Dec 2026.</figcaption></figure>

## Where can you get Claude Sonnet 5.6?

Almost everywhere, including for free. The announcement says "free users have access to Sonnet 5.6 by default" on claude.ai, and that "both models are available on all paid plans and surfaces". What free users get and what needs a plan is on our [Sonnet 5.6 Free plan page](/blog/claude-sonnet-5-6-free-plan/).

On paid plans, computer use is on Pro, Max and Ultra in the Claude desktop app and in Claude Code, and in beta on Team and Enterprise once the organization owner turns it on. Anthropic is also "increasing usage limits up to 2x for customers on eligible paid plans from December 21 to January 3." Both models are rolling out in Claude Duet, which Anthropic calls "our proactive agent for everyday work".

For developers, the model page lists the Claude API, Amazon Bedrock, Claude Models on Google Cloud, Microsoft Foundry and Claude Platform on AWS. The ID is `claude-sonnet-5-6` everywhere except Bedrock, where it is `global.anthropic.claude-sonnet-5-6`. Anthropic will not retire it sooner than 21 Dec 2027.

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/claude-sonnet-5-6/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three doors in a row open one after another. The first reads Free plan and shows a card that reads default model on claude.ai. The second reads Paid plans and shows a card that reads up to 2x usage, 21 Dec to 3 Jan. The third reads API and shows a card that reads claude-sonnet-5-6. Tapping replays it."><figcaption>Where Sonnet 5.6 is available, from Anthropic's announcement of 21 Dec 2026 and the model page read 22 Dec 2026.</figcaption></figure>

## Should you use Sonnet 5.6 or Opus 5.6?

Use Sonnet 5.6 for well scoped jobs where speed and volume matter, and Opus 5.6 when you are not sure. The models page says to "start with Claude Opus 5.6 for most workloads", and to use [Claude Fable 5.2](/blog/claude-fable-5-2/) for demanding reasoning and long horizon agent work, or when your evals on Opus 5.6 at higher effort still fall short. Our [Sonnet 5.6 vs Opus 5.6](/blog/claude-sonnet-5-6-vs-opus-5-6/) page compares the two job by job.

One more difference: Anthropic now applies its biology safeguards to a Sonnet model for the first time, though it says Sonnet 5.6 does not meet the CB-2 threshold. "Requests blocked on Sonnet 5.6 will be redirected to Sonnet 5.5."

If you split work across several agents, [Munder Difflin](https://harnessmd.com/download?src=claude-sonnet-5-6&cta=end) runs engines such as Claude Code, Codex and Gemini CLI on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* Anthropic, Introducing Claude Opus 5.6 and Claude Sonnet 5.6, 21 Dec 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
* Claude Sonnet 5.6 model page, read 22 Dec 2026: https://platform.claude.com/docs/en/models/sonnet-5-6/overview
* Models overview, read 22 Dec 2026: https://platform.claude.com/docs/en/models/overview
* Pricing, read 22 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing
* Claude Opus 5.6 and Sonnet 5.6 system card: https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card

<link rel="stylesheet" href="/blog/assets/media/claude-sonnet-5-6/motion.css"><script defer src="/blog/assets/media/claude-sonnet-5-6/motion.js"></script>
