---
title: "Claude Opus 5.6 for coding: long running agents, computer use and security"
seoTitle: "Claude Opus 5.6 Coding: Agents, Computer Use, Security"
description: "Claude Opus 5.6 coding results from Anthropic and its customers: long running agents, computer use, front end and security review. Checked 22 Dec 2026."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "claude opus 5.6 coding"
secondaryKeywords: ["claude opus 5.6 for coding", "claude opus 5.6 computer use", "claude opus 5.6 terminal-bench", "claude opus 5.6 security", "claude-opus-5-6"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "Is Claude Opus 5.6 better than Opus 5.5 at coding?"
    a: "On Anthropic's figures, yes. It scores 57.6% on FrontierCode 2.0 against 47.3% for Opus 5.5, and 73.0% on Terminal-Bench 4.1 against 69.2%, per the launch post of 21 Dec 2026."
  - q: "Does Claude Opus 5.6 support computer use?"
    a: "Yes. On the API it uses the computer_toolset_20260801 toolset, and earlier tool versions return a 400 error. In the Claude apps, computer use is on Pro, Max and Ultra in the desktop app and Claude Code, and in beta on Team and Enterprise."
  - q: "How much does Claude Opus 5.6 cost for coding?"
    a: "$4 per million input tokens and $20 per million output tokens, the same as Opus 5.5, per Anthropic's pricing page read 22 Dec 2026. Batch requests are half price."
  - q: "What is the model ID for Claude Opus 5.6?"
    a: "claude-opus-5-6 on the Claude API, Google Cloud, Microsoft Foundry and Claude Platform on AWS, and global.anthropic.claude-opus-5-6 on Amazon Bedrock."
  - q: "Should I use Opus 5.6 or Sonnet 5.6 for coding?"
    a: "Anthropic says to start with Opus 5.6 for most workloads. Sonnet 5.6 is built for well scoped coding work such as bug fixes and costs half as much per token."
---

Claude Opus 5.6 is Anthropic's model for long running agentic coding, released 21 Dec 2026. On Anthropic's figures it beats Opus 5.5 on FrontierCode 2.0 and Terminal-Bench 4.1, uses a computer better, and finds more security bugs, at the same $4 and $20 per million tokens in Dec 2026. Checked 22 Dec 2026.

For the short list of everything it does well, coding and beyond, see [what Claude Opus 5.6 is really good at](/blog/what-is-claude-opus-5-6-good-at/).

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-for-coding&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Model ID | `claude-opus-5-6` | Anthropic model page |
| FrontierCode 2.0 | 57.6% at Xhigh, Opus 5.5 47.3% | Anthropic post |
| Terminal-Bench 4.1 | 73.0%, Opus 5.5 69.2% | Anthropic post |
| Price per 1M tokens | $4 input, $20 output | Anthropic pricing page |
| Context and output | 1M tokens in, 128K tokens out | Anthropic model page |
| Computer use on the API | `computer_toolset_20260801` | Anthropic migration guide |

## Is Claude Opus 5.6 good at coding?

Yes. It leads every Claude model in Anthropic's table on both coding benchmarks below. All scores in this list are Anthropic's figures from its post of 21 Dec 2026. FrontierCode scores for Opus 5.6, Sonnet 5.6 and Fable 5.2 are at xhigh effort. The rest are at each model's highest effort setting where reported.

* **FrontierCode 2.0, Dec 2026:** 57.6% for Opus 5.6, against 52.1% for Sonnet 5.6, 50.2% for Fable 5.2 and 47.3% for Opus 5.5.
* **Terminal-Bench 4.1, Dec 2026:** 73.0%, against 69.2% for Opus 5.5 and 68.0% for Fable 5.2.

The default effort tells more. At medium, the API default, Anthropic says "Opus 5.6 scores 56% to Opus 5.5's 31% at a lower cost per rollout" on FrontierCode (21 Dec 2026). Our [effort levels page](/blog/claude-opus-5-6-effort-levels/) explains when to raise it.

## How does it do on long running coding agents?

It keeps working for hours without losing the thread, going by the examples in Anthropic's post of 21 Dec 2026.

* **iGent:** Opus 5.6 built a WebAssembly runtime with a full assembler JIT and "got it up to 2,000x", where other models iGent tried capped out at around 200x. Separately, iGent says it kept its momentum for 24 hours from a single prompt on high end creative work.
* **Virtual computer:** given 10 minutes to build a Linux desktop that runs in a browser tab, Opus 5.6 "managed to build a working (if slow) virtual computer in three out of five attempts", and Opus 5.5 did not finish. With a 12 hour limit both succeeded, and Opus 5.6's version started up in 35 seconds, against two minutes for Opus 5.5's.

<figure class="mg" data-scene="clock"><img src="/blog/assets/media/claude-opus-5-6-for-coding/clock.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A round clock face with 24 hour marks sits on a white page. A card that reads a single prompt drops in at the top, and a mint arc sweeps once around the whole dial. A label under the dial reads 24 hours from a single prompt, creative work, iGent. Clicking restarts it."><figcaption>iGent's 24 hour run from a single prompt on creative work, as reported in Anthropic's post of 21 Dec 2026.</figcaption></figure>

## Can Claude Opus 5.6 use a computer?

Yes, and much better than Opus 5.5. In Anthropic's jigsaw test, done by using a computer to point, click and adjust the pieces, Opus 5.6 finished all five runs in 13 to 17 minutes. Opus 5.5 did not finish any.

In the Claude apps, computer use "is available on Pro, Max, and Ultra plans in the Claude desktop app and in Claude Code", and in beta on Team and Enterprise once the organization owner turns it on, per the post of 21 Dec 2026.

On the API, Opus 5.6 accepts only the `computer_toolset_20260801` toolset. The migration guide says older versions such as `computer_20251124` return a 400 error.

<figure class="mg" data-scene="puzzle"><img src="/blog/assets/media/claude-opus-5-6-for-coding/puzzle.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two rows of five small jigsaw boards sit on a white page. A mouse pointer moves along the top row, labeled Opus 5.6, and all five boards fill with pieces and get a tick, with tags that read 5 of 5 finished and 13 to 17 minutes. The bottom row, labeled Opus 5.5, stays half empty with a tag that reads 0 of 5 finished. Clicking restarts it."><figcaption>Anthropic's jigsaw computer use test, from its post of 21 Dec 2026.</figcaption></figure>

## Is it better at front end work?

Yes. Anthropic says the vision gains help with front end web work, and its post shows Opus 5.6 building five design directions for a bakery website with a toggle between them.

Stripe says that while working on Harbor, its internal prototyping tool, Opus 5.6 reworked how prototypes compile, bundle and cache code, and in testing a prototype's first load dropped from 4.5 seconds to 1.3 (Dec 2026). For lighter UI fixes, Sonnet 5.6 "fixed 34% more design bugs than Sonnet 5.5" in Anthropic's testing of 21 Dec 2026.

## How good is Claude Opus 5.6 at security review?

It finds more bugs than Opus 5.5, and customers in Anthropic's Cyber Verification Program found it "on par with, or even stronger than, Claude Mythos 5.2" at finding software vulnerabilities. Mythos 5.2 is a limited availability model, per Anthropic's models page.

* **Mozilla:** Christian Holler says "Claude Opus 5.6 found new security bugs in Firefox code we had already extensively scanned."
* **Wakefield:** on known vulnerabilities, Opus 5.5 found 46% and Opus 5.6 found 75.4%, with more false positives (Dec 2026).
* **Tenable:** it ranked attack paths more accurately in 6 to 9 turns, against 16 to 24 for Opus 5.5.

Expect some refusals. The migration guide says that in LLM development and in cryptography and math research, Opus 5.6 "can decline more requests than Claude Opus 5.5." Our [safeguards page](/blog/claude-opus-5-6-safeguards/) covers the classifiers.

<figure class="mg" data-scene="scan"><img src="/blog/assets/media/claude-opus-5-6-for-coding/scan.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two progress tracks fill from left to right on a white page under the heading known vulnerabilities found, Wakefield. The top track, Opus 5.5, stops at 46%. The bottom track, Opus 5.6, keeps going to 75.4%, and a small magnifying glass slides along it as it fills. Clicking restarts it."><figcaption>Wakefield's result as reported in Anthropic's post of 21 Dec 2026.</figcaption></figure>

## What should you change in your API calls?

It depends on the model you are coming from. The migration guide warns: "If you change only the model ID, requests that work on your current model can return a 400 error on Claude Opus 5.6."

```json
{
  "model": "claude-opus-5-6",
  "max_tokens": 16000,
  "output_config": { "effort": "high" },
  "messages": [{ "role": "user", "content": "Refactor the billing module." }]
}
```

From Opus 5.5, the guide says prices are the same and "your settings for thinking and tool choice carry over." Check two things first: Opus 5.6 requires 30 day data retention unless your organization is eligible for zero data retention, and code that edits earlier turns can break.

From Opus 5 or Sonnet 5, there is more to fix: you can't disable thinking or force a tool call, and the default effort is lower. A `thinking: {"type": "disabled"}` request and the `tool_choice` types `any` and `tool` all return a 400 error. Our [migration guide](/blog/claude-opus-5-6-migration-guide/) has the full list; our [Opus 5.6 vs Opus 5.5](/blog/claude-opus-5-6-vs-opus-5-5/) page covers whether to switch.

For the hardest jobs, Anthropic's models page points to [Claude Fable 5.2](/blog/claude-fable-5-2/) when evals on Opus 5.6 at higher effort still fall short. Fable costs $8 and $40 per million tokens as of 22 Dec 2026.

## Running coding agents next to the rest of your work

Our view: long coding runs go better when one agent writes, another reviews and a third keeps notes. [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-for-coding&cta=end) runs engines such as Claude Code, Codex and Gemini CLI on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* Anthropic, "Introducing Claude Opus 5.6 and Claude Sonnet 5.6", 21 Dec 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
* Anthropic, Claude Opus 5.6 model page, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/overview
* Anthropic, Opus 5.6 migration guide, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/migration-guide
* Anthropic, models overview, read 22 Dec 2026: https://platform.claude.com/docs/en/models/overview
* Anthropic, pricing, read 22 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-for-coding/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-for-coding/motion.js"></script>
