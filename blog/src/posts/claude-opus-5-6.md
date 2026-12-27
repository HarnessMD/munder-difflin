---
title: "Claude Opus 5.6: what is new, price, model IDs and who should use it"
seoTitle: "Claude Opus 5.6: What Is New, Price, Model IDs and Who It Suits"
description: "Claude Opus 5.6 came out on 21 Dec 2026 at $4 input and $20 output per million tokens. What changed, the model IDs and who should start with it."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude opus 5.6"
secondaryKeywords: ["claude-opus-5-6", "claude opus 5.6 price", "claude opus 5.6 release date", "claude opus 5.6 model id", "what is new in claude opus 5.6"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "How much does Claude Opus 5.6 cost?"
    a: "Anthropic's pricing page, read 22 Dec 2026, lists $4 per million input tokens and $20 per million output tokens, the same as Opus 5.5. The Batch API halves that to $2 and $10."
  - q: "When was Claude Opus 5.6 released?"
    a: "On 21 December 2026, together with Claude Sonnet 5.6. Anthropic's model page says it will not be retired sooner than 21 December 2027."
  - q: "What is the model ID for Claude Opus 5.6?"
    a: "It is claude-opus-5-6 on the Claude API, Google Cloud, Microsoft Foundry and Claude Platform on AWS, and global.anthropic.claude-opus-5-6 on Amazon Bedrock, per the model page read 22 Dec 2026."
  - q: "Is Claude Opus 5.6 better than Opus 5.5?"
    a: "On Anthropic's own figures of 21 Dec 2026, yes. It scores 57.6% on FrontierCode 2.0 Main against 47.3% for Opus 5.5, at the same price per token."
  - q: "How big is the Claude Opus 5.6 context window?"
    a: "It has a 1M token context window and up to 128K tokens of output per reply, per Anthropic's model page read 22 Dec 2026."
---

Claude Opus 5.6 is Anthropic's newest Opus model, released 21 Dec 2026. On 22 Dec 2026 it costs $4 per million input tokens and $20 per million output tokens, the same as Opus 5.5, and Anthropic calls it "the model to start with for most workloads". The API ID is `claude-opus-5-6`. Checked 22 Dec 2026.

Just want the highlights? See [what Claude Opus 5.6 is really good at](/blog/what-is-claude-opus-5-6-good-at/), nine strengths in one short list.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source (read 22 Dec 2026) |
| --- | --- | --- |
| Released | 21 Dec 2026 | Opus 5.6 model page |
| API ID | `claude-opus-5-6` | Opus 5.6 model page |
| Price per million tokens | $4 input, $20 output | Pricing page |
| Context window | 1M tokens | Opus 5.6 model page |
| Max output | 128K tokens | Opus 5.6 model page |
| Thinking | Adaptive, always on; default effort medium | Opus 5.6 model page |
| Knowledge cutoff | Oct 2026 | Opus 5.6 model page |
| Retirement | Not sooner than 21 Dec 2027 | Opus 5.6 model page |

## What is Claude Opus 5.6?

It is Anthropic's main model for long running agent work, in coding and in knowledge work. The [model page](https://platform.claude.com/docs/en/models/opus-5-6/overview) lists typical uses: autonomous coding agents that run for hours, large refactors, complex systems engineering, work that leans on images, and computer use.

Thinking is always on. Anthropic calls it adaptive: the model decides how much to think, and you steer the depth with an effort setting. The default is medium. Our page on [Opus 5.6 effort levels](/blog/claude-opus-5-6-effort-levels/) explains each level.

The 1M token context window is "roughly 555k words", per the [models page](https://platform.claude.com/docs/en/models/overview) read 22 Dec 2026.

## What is new in Claude Opus 5.6?

It is stronger and more careful than Opus 5.5, and much better with images. The [announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) of 21 Dec 2026 calls it "a substantial improvement on Claude Opus 5.5" and says "It’s more conscientious than Opus 5.5, reading sources deeply and doing more to check its work."

Anthropic says it is much better at "reading dense charts and documents, producing 3D models, and creating its own images and videos", and at front end web work. Its showcase is a jigsaw puzzle test with the same time limit and no guide image: Opus 5.6 finished all five runs in 13 to 17 minutes, and Opus 5.5 finished none.

A few of Anthropic's figures from 21 Dec 2026, at each model's highest effort where reported:

* **FrontierCode 2.0 Main:** 57.6%, against 47.3% for Opus 5.5.
* **AutomationBench 1.5:** 63.0%, against 27.0% for Opus 5.5.
* **BenchCAD 2.1, with tools:** 91.4%, against 65.3% for Opus 5.5.

The full side by side table is on our [Opus 5.6 vs Opus 5.5](/blog/claude-opus-5-6-vs-opus-5-5/) page. Christian Holler of Mozilla says: "Claude Opus 5.6 found new security bugs in Firefox code we had already extensively scanned."

<figure class="mg" data-scene="jigsaw"><img src="/blog/assets/media/claude-opus-5-6/jigsaw.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two rows of five small jigsaw frames. The top row reads Opus 5.6 and each frame fills with pieces and gets a green tick, while a tag reads 13 to 17 minutes. The bottom row reads Opus 5.5 and its frames stay half empty, with a tag that reads 0 of 5 finished. A line under both reads same time limit, no guide image. Tapping replays it."><figcaption>Anthropic's jigsaw test: Opus 5.6 finished all five runs, Opus 5.5 finished none. Announcement of 21 Dec 2026.</figcaption></figure>

## How much does Claude Opus 5.6 cost?

It costs $4 per million input tokens and $20 per million output tokens on Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing), read 22 Dec 2026, exactly what Opus 5.5 costs.

| Per million tokens, pricing page, 22 Dec 2026 | Opus 5.6 |
| --- | --- |
| Input | $4 |
| Output | $20 |
| Cache write, 5 minutes | $5 |
| Cache write, 1 hour | $8 |
| Cache read | $0.20 |
| Batch API | $2 input, $10 output |
| Fast mode | $8 input, $40 output, on Claude Models on Google Cloud (Anthropic managed) only as of 22 Dec 2026 (coming soon to the Claude API) |

The full 1M token context is billed at the standard rate, per the same page. It also says the tokenizer used since Claude 4.7 "produces approximately 30% more tokens for the same text", which matters only if you are moving from an older model. Every price, with a worked example, is on our [Opus 5.6 pricing page](/blog/claude-opus-5-6-pricing/).

## What is the model ID for Claude Opus 5.6?

It is `claude-opus-5-6` on the Claude API, and `global.anthropic.claude-opus-5-6` on Amazon Bedrock. Google Cloud, Microsoft Foundry and Claude Platform on AWS use the plain ID. On Foundry the model needs the Hosted on Anthropic option.

The [migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) calls it "a fixed model ID with no date suffix and no separate alias". It also warns: "If you change only the model ID, requests that work on your current model can return a 400 error on Claude Opus 5.6." One reason is data retention. The model page says Opus 5.6 needs data retention of 30 days unless your organization can use it with zero data retention. Our [migration guide](/blog/claude-opus-5-6-migration-guide/) lists the settings to fix first.

<figure class="mg" data-scene="badge"><img src="/blog/assets/media/claude-opus-5-6/badge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A white name badge on a lanyard reads claude-opus-5-6. Platform tags slide in under it one by one: Claude API, Google Cloud, Microsoft Foundry, Claude Platform on AWS. A last tag reads Amazon Bedrock and the badge text changes to global.anthropic.claude-opus-5-6. A small chip reads no date suffix. Tapping replays it."><figcaption>Opus 5.6 model IDs by platform, from Anthropic's model page and migration guide, read 22 Dec 2026.</figcaption></figure>

## Who should use Claude Opus 5.6?

Most people building with Claude should start here. Anthropic's models page says: "If you’re unsure which model to use, start with Claude Opus 5.6 for most workloads."

Move down to Sonnet 5.6 when the job is well scoped and speed or cost matters. Sonnet 5.6 is half the price per token, at $2 input and $10 output as of 22 Dec 2026. See the [Sonnet 5.6 page](/blog/claude-sonnet-5-6/). Move up to [Claude Fable 5.2](/blog/claude-fable-5-2/), at $8 and $40 on 22 Dec 2026, when in the models page's words "your evals on Claude Opus 5.6 at higher effort still fall short."

Anthropic also says a classifier "will redirect a potentially harmful query to a less capable model", and that it "held back the general release of Opus 5.6 to strengthen some of these protections". The migration guide adds that Opus 5.6 can decline more requests than Opus 5.5 in LLM development and in cryptography and math research. If that is your work, read our [safeguards page](/blog/claude-opus-5-6-safeguards/) first.

<figure class="mg" data-scene="signpost"><img src="/blog/assets/media/claude-opus-5-6/signpost.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A signpost with three arms rises from the ground. The middle arm reads Opus 5.6, start here, $4 and $20. The lower arm reads Sonnet 5.6, well scoped jobs, $2 and $10. The upper arm reads Fable 5.2, when Opus at higher effort falls short, $8 and $40. A small walker stops by the post and points up, and the Opus 5.6 arm turns mint. Tapping replays it."><figcaption>Anthropic's advice on which model to start with, from its models page and pricing page, read 22 Dec 2026.</figcaption></figure>

## Where can you use Claude Opus 5.6?

On every platform Anthropic sells through. The model page lists the Claude API, Amazon Bedrock, Claude Models on Google Cloud, Microsoft Foundry and Claude Platform on AWS.

In the Claude apps, the announcement says "both models are available on all paid plans and surfaces". Computer use is on Pro, Max and Ultra in the Claude desktop app and in Claude Code, and in beta on Team and Enterprise once the organization owner turns it on. For the holidays, Anthropic is "increasing usage limits up to 2x for customers on eligible paid plans from December 21 to January 3."

For prompt changes, see our guide to [prompting Claude Opus 5.6](/blog/prompting-claude-opus-5-6/).

If your work needs more than one agent at a time, [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6&cta=end) runs engines such as Claude Code, Codex and Gemini CLI on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* Anthropic, Introducing Claude Opus 5.6 and Claude Sonnet 5.6, 21 Dec 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
* Claude Opus 5.6 model page, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/overview
* Models overview, read 22 Dec 2026: https://platform.claude.com/docs/en/models/overview
* Pricing, read 22 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing
* Opus 5.6 migration guide, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/migration-guide
* Claude Opus 5.6 and Sonnet 5.6 system card: https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6/motion.js"></script>
