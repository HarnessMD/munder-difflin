---
title: "Claude Opus 5.6 vs Opus 5.5: benchmarks, price and should you upgrade"
seoTitle: "Opus 5.6 vs Opus 5.5: Benchmarks, Same Price, Should You Upgrade"
description: "Opus 5.6 vs Opus 5.5: same $4 and $20 price on 22 Dec 2026, higher scores on Anthropic's figures, and a few behaviour changes to check before you switch."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "opus 5.6 vs opus 5.5"
secondaryKeywords: ["claude opus 5.6 vs opus 5.5", "upgrade to opus 5.6", "opus 5.6 benchmarks", "is opus 5.6 better than opus 5.5", "opus 5.6 price vs opus 5.5"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "Is Opus 5.6 better than Opus 5.5?"
    a: "On Anthropic's own figures of 21 Dec 2026, yes. It scores higher on every benchmark in this comparison, for example 57.6% against 47.3% on FrontierCode 2.0 Main and 63.0% against 27.0% on AutomationBench 1.5."
  - q: "Does Opus 5.6 cost more than Opus 5.5?"
    a: "No. Anthropic's pricing page, read 22 Dec 2026, lists both at $4 per million input tokens and $20 per million output tokens, with the same cache and batch prices. Fast mode is also $8 and $40 on both, but on 22 Dec 2026 Opus 5.6 has fast mode only on Claude Models on Google Cloud."
  - q: "Can I switch from Opus 5.5 by changing the model ID?"
    a: "Usually, but check first. Anthropic's migration guide says Opus 5.6 needs data retention of 30 days unless your organization is eligible for zero data retention, and that code which edits earlier turns can return a 400 error."
  - q: "Does Opus 5.6 refuse more than Opus 5.5?"
    a: "In some fields. The migration guide says it can decline more requests in LLM development and in cryptography and math research, and might decline some biology requests that Opus 5.5 answers."
---

Upgrade for most work. Opus 5.6 costs the same as Opus 5.5, $4 per million input tokens and $20 per million output tokens on 22 Dec 2026, and scores higher on every benchmark below from Anthropic's launch of 21 Dec 2026. Check data retention and refusals in your field before you switch. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-vs-opus-5-5&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Opus 5.6 | Opus 5.5 | Source (read 22 Dec 2026) |
| --- | --- | --- | --- |
| Price per million tokens | $4 input, $20 output | $4 input, $20 output | Pricing page |
| Context window | 1M tokens | 1M tokens | Models page |
| Max output | 128K tokens | 128K tokens | Models page |
| FrontierCode 2.0 Main | 57.6% | 47.3% | Announcement |
| Rate limits on the Claude API | Shared with Opus 5.5 | Shared with Opus 5.6 | Migration guide |

## Is Opus 5.6 better than Opus 5.5?

Yes, on every benchmark in this table. These are Anthropic's figures from its [announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) of 21 Dec 2026, scored at each model's highest effort setting where reported.

| Benchmark, 21 Dec 2026 | Opus 5.6 | Opus 5.5 |
| --- | --- | --- |
| FrontierCode 2.0 Main | 57.6% | 47.3% |
| Terminal-Bench 4.1 | 73.0% | 69.2% |
| Harvey LAB 2.0, legal, Elo | 2219 | 2031 |
| AA Intelligence Index v5.1 | 65 | 55 |
| AutomationBench 1.5 | 63.0% | 27.0% |
| HealthBench Professional | 76.7% | 71.4% |
| BenchCAD 2.1, with tools | 91.4% | 65.3% |

The biggest jumps are on AutomationBench 1.5, which more than doubles, and BenchCAD 2.1. Terminal-Bench 4.1 moves under four points.

The gap is wider at medium effort, the Opus 5.6 default. Anthropic says: "At Medium effort, Opus 5.6 scores 56% to Opus 5.5’s 31% at a lower cost per rollout." That is on FrontierCode. On the AA Intelligence Index at medium effort it reports 59 against 45.

Customers say similar things. Igor Slutskii of Klarna replayed nine past production investigations: "At Medium effort it beat Opus 5.5 on all nine cases, with about a third of the false or unsupported claims."

<figure class="mg" data-scene="bars"><img src="/blog/assets/media/claude-opus-5-6-vs-opus-5-5/bars.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Four pairs of horizontal bars grow from the left, one pair at a time. Each pair has a sky blue bar for Opus 5.5 and a mint bar for Opus 5.6. FrontierCode 2.0 Main reads 47.3% and 57.6%. Terminal-Bench 4.1 reads 69.2% and 73.0%. AutomationBench 1.5 reads 27.0% and 63.0%. BenchCAD 2.1 reads 65.3% and 91.4%. A footer reads Anthropic's figures, 21 Dec 2026. Tapping replays it."><figcaption>Opus 5.6 and Opus 5.5 side by side on four of Anthropic's benchmarks. Announcement of 21 Dec 2026.</figcaption></figure>

## Does Opus 5.6 cost more than Opus 5.5?

No. As of 22 Dec 2026, every line on Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) is the same for both models.

| Per million tokens, 22 Dec 2026 | Opus 5.6 | Opus 5.5 |
| --- | --- | --- |
| Input | $4 | $4 |
| Output | $20 | $20 |
| Cache write, 5 minutes | $5 | $5 |
| Cache write, 1 hour | $8 | $8 |
| Cache read | $0.20 | $0.20 |
| Batch API | $2 and $10 | $2 and $10 |
| Fast mode | $8 and $40, on Google Cloud only (Anthropic managed; Google prices its own version) | $8 and $40 |

The [migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) says the same: "Claude Opus 5.6 has the same prices as Claude Opus 5.5, and your settings for thinking and tool choice carry over." Per task, the medium effort result above suggests the newer model can cost less, but that is Anthropic's measure, not yours. Our [Opus 5.6 pricing page](/blog/claude-opus-5-6-pricing/) has a worked example.

<figure class="mg" data-scene="scales"><img src="/blog/assets/media/claude-opus-5-6-vs-opus-5-5/scales.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A balance scale with two pans. A block that reads Opus 5.5, $4 and $20 drops onto the left pan and the beam tips. A block that reads Opus 5.6, $4 and $20 drops onto the right pan and the beam settles level. A tag under the stand reads same price, 22 Dec 2026. Tapping replays it."><figcaption>Opus 5.6 and Opus 5.5 cost the same per million tokens. Anthropic's pricing page, read 22 Dec 2026.</figcaption></figure>

## What behaves differently in Opus 5.6?

It works more thoroughly, talks less, and declines more requests in a few fields, most of all cryptography and related math, where Anthropic says its classifiers trigger for most research. The announcement says it is "more conscientious than Opus 5.5, reading sources deeply and doing more to check its work."

The migration guide lists the changes to plan for:

* **Shorter answers, more reading.** It "writes more concisely and can read more on research tasks", and can start calling tools before it states a plan.
* **Mixed tool calls.** It calls server and client tools together more often than Opus 5.5. Reply to those turns with only `tool_result` blocks, or the request returns a 400 error.
* **More refusals in some areas.** "In LLM development and in cryptography and math research, Claude Opus 5.6 can decline more requests than Claude Opus 5.5." It might also decline some biology requests that Opus 5.5 answers. For how Claude is meant to weigh a request, see the [Claude constitution in plain words](/blog/claude-constitution/).

In the apps, a classifier "will redirect a potentially harmful query to a less capable model". For some cryptography queries that model is Opus 5.5 itself. Our [safeguards page](/blog/claude-opus-5-6-safeguards/) has Anthropic's exact wording.

## Should you switch from Opus 5.5 now?

Yes for most teams, after two checks. The migration guide says: "Check two things first: the data retention requirement, and whether your code edits earlier turns."

Data retention: Opus 5.6 needs retention of 30 days unless your organization is eligible to use it with zero data retention. On the Claude API, a request that does not meet this returns a 400 error.

Rate limits: "On the Claude API, Claude Opus 5.6 shares its rate limits with Claude Opus 5.5, including any custom limits. It has its own ramp limit, so move heavy traffic gradually." Also check batch jobs, which on Opus 5.6 error above 128,000 output tokens even with the extended output beta header, and computer use on Amazon Bedrock, which needs the new toolset. If you use fast mode on the Claude API, keep that traffic on Opus 5.5 or move it to standard speed: on 22 Dec 2026 Opus 5.6 has fast mode only on Claude Models on Google Cloud, and `speed: "fast"` returns an error elsewhere.

The step by step list is on our [migration guide](/blog/claude-opus-5-6-migration-guide/). If Opus 5.6 at higher effort still falls short, Anthropic points to [Claude Fable 5.2](/blog/claude-fable-5-2/).

<figure class="mg" data-scene="checklist"><img src="/blog/assets/media/claude-opus-5-6-vs-opus-5-5/checklist.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A clipboard with three lines. A green tick draws itself beside each line in turn: data retention, 30 days; earlier turns unchanged; move traffic gradually. A tag at the top reads Opus 5.5 to Opus 5.6. Tapping replays it."><figcaption>Three checks before moving from Opus 5.5, from Anthropic's migration guide, read 22 Dec 2026.</figcaption></figure>

If you run more than one agent, [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-vs-opus-5-5&cta=end) runs engines such as Claude Code and Codex on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* Anthropic, Introducing Claude Opus 5.6 and Claude Sonnet 5.6, 21 Dec 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
* Opus 5.6 migration guide, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/migration-guide
* Pricing, read 22 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing
* Models overview, read 22 Dec 2026: https://platform.claude.com/docs/en/models/overview
* Claude Opus 5.6 model page, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/overview

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-vs-opus-5-5/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-vs-opus-5-5/motion.js"></script>
