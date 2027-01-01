---
title: "Gemini Helium: price, what it is for, and when to use it as a subagent"
seoTitle: "Gemini Helium: Price and When to Use It as a Subagent"
description: "Gemini Helium costs $1.50 in and $7.50 out per 1M tokens. A routing table for agents: which jobs go to Helium, and which need a bigger model."
date: 2026-12-26
updated: 2027-01-01
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "gemini helium"
secondaryKeywords: ["gemini 4 helium", "gemini helium price", "gemini-helium", "gemini helium vs neon", "gemini helium subagent"]
tags: ["Guides", "Models", "Model Routing", "Gemini"]
faq:
  - q: "Is it called Gemini Helium or Gemini 4 Helium?"
    a: "Gemini Helium. That is the name in Google's launch post of 18 Dec 2026, and the model ID in the Gemini API is gemini-helium."
  - q: "How much does Gemini Helium cost?"
    a: "Google's Gemini API pricing page, read 26 Dec 2026, lists $1.50 per million input tokens and $7.50 per million output tokens on the Standard paid tier, thinking tokens included. Batch and Flex are $0.75 and $3.75. From 12 January 2027, cache writes cost 1.25 times the input rate, except in Batch jobs."
  - q: "Is Gemini Helium free?"
    a: "It has a free tier in the Gemini API. The pricing page, read 26 Dec 2026, lists Standard input and output there as free of charge, and marks free tier content as used to improve Google's products. Google's terms exempt you if you're in the European Economic Area, Switzerland or the UK."
  - q: "How big is Gemini Helium's context window?"
    a: "1,048,576 tokens, shared by input and output, per Google's model page read 26 Dec 2026. Output is 65,536 tokens per request by default, or up to 1,048,576. In Google Antigravity, the models page gives up to 512K tokens."
  - q: "Can I use Gemini Helium in Google Antigravity?"
    a: "Yes. Antigravity's models page, read 26 Dec 2026, lists it on every plan, Free included, with four thinking levels: Low, Medium, High and Extra."
---

Gemini Helium is Google's fast model for parallel subagents, at $1.50 per million input tokens and $7.50 per million output on the Gemini API's paid tier. If you're an engineer wiring up agents, give it lookups, scoped edits and tests, and keep planning and long, hard jobs on a bigger model. The routing table is below. Checked 26 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gemini-helium&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

If you searched for "Gemini 4 Helium", this is the model. Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) of 18 Dec 2026 calls it Gemini Helium, and the model ID is `gemini-helium`.

## Which jobs go to Helium, and which to a bigger model?

Small, clear jobs go to Helium; planning, wide refactors and long investigations go to Gemini Neon or Gemini Carbon. Prices are Standard API rates per 1M tokens, input / output, from each maker's own pages, read 26 Dec 2026. OpenAI's are for requests up to 272,000 input tokens, Claude Haiku 5.5's for prompts up to 100,000. Longer ones cost more.

| Job | Model to use | Why, per its maker |
| --- | --- | --- |
| Plan the work, review the result | Gemini Neon, $3.00 / $15.00 | Google pairs Neon as planner with Helium for edits and test runs. |
| Look up files, research in parallel | Gemini Helium, $1.50 / $7.50 | Google names both as Helium's subagent work. |
| Fix a bug, make a scoped edit, write unit tests | Gemini Helium | Listed use cases in Google Cloud's Helium guide. |
| Read long documents or video | Gemini Helium | Google recommends it for document and video pipelines. |
| Refactor many files while you wait | Gemini Neon | Deeper reasoning than Helium, faster than Carbon. |
| Security audit, deep research, runs of several hours | Gemini Carbon, $4.00 / $20.00 | Built for long work and deep verification. |
| Translate or extract data in bulk | Gemini 3.5 Flash-Lite, $0.30 / $2.50 | Google calls it its fastest, lowest cost general model. |
| Worker agent on the Claude API | Claude Sonnet 5.6, $2.00 / $10.00 | Built for well scoped coding and agent work. |
| Worker agent on the OpenAI API | GPT-6.2 Sol, $2.00 / $10.00 | For everyday work, "from coding to powering agents at scale". |
| Sort or label short text | Claude Haiku 5.5 or GPT-6 Luna, from $0.10 / $0.50 | Both are aimed at high volume work. |

**Our opinion:** starting Gemini workers on Helium, and the choice of model in the last three rows. The prices and reasons are the makers'.

To use the Gemini rows, paste this into your planner's instructions:

```text
Model routing rules
- Plan, split and review work: gemini-4-neon
- File lookups, research, scoped edits, unit tests: gemini-helium
- Long documents and video: gemini-helium
- Refactors across many files: gemini-4-neon
- Security audits, deep research, long runs: gemini-4-carbon
- Bulk translation or data extraction: gemini-3.5-flash-lite
- If a gemini-helium job fails its check twice, send it back
  to gemini-4-neon with the error.
```

<figure class="mg" data-scene="route"><img src="/blog/assets/media/gemini-helium/route.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent stands at a mail sorting desk with three pigeonholes named Gemini Helium, Gemini Neon and Gemini Carbon. Envelopes slide in one at a time. Look up files and write unit tests fly to Helium, plan the work flies to Neon and security audit flies to Carbon. Each pigeonhole lights up as its envelope lands. Tapping the scene plays it again."><figcaption>Four jobs, three models. Based on Google's model guides, read 26 Dec 2026.</figcaption></figure>

## What does Gemini Helium cost?

It costs half of Gemini Neon and the same as [Gemini Hydrogen](/blog/gemini-4-hydrogen/), the model it succeeds. Google's [pricing page](https://aistudio.google.com/docs/pricing), read 26 Dec 2026, counts thinking tokens as output.

<figure class="mg" data-scene="price"><img src="/blog/assets/media/gemini-helium/price.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Three identical paper rolls on a counter, labelled 1M output tokens. A stack of coins grows beside each one and stops at a different height. Price tags drop: Gemini Helium $7.50, Gemini Neon $15.00 and Gemini Carbon $20.00. Tapping the scene plays it again."><figcaption>Standard paid tier output prices per 1M tokens. Google's pricing page, read 26 Dec 2026.</figcaption></figure>

The same page lists:

* **Batch and Flex:** $0.75 input and $3.75 output.
* **Cached input:** $0.075. From 12 January 2027, cache writes on all Gemini 4 models cost 1.25 times the input rate, except in Batch jobs or when you turn them off, says the [caching page](https://aistudio.google.com/docs/caching). Google's model guide counts Helium as one.
* **Free tier (Neon and Carbon have none):** free of charge on Standard, but content is used to improve Google's products (Google's [terms](https://aistudio.google.com/docs/terms) exempt the EEA, Switzerland and the UK). We'd keep client code off it.

A worked example at those 26 Dec 2026 prices: 20 lookup workers, each reading 100,000 tokens and writing 3,000, cost $3.45 on Helium, $6.90 on Neon and $9.20 on Carbon, before caching.

Helium isn't the cheapest worker per token. OpenAI's [pricing page](https://developers.openai.com/api/docs/pricing), read 26 Dec 2026, lists GPT-6.1 Terra at $1.00 and $5.00 for requests up to 272,000 input tokens, and $2.00 and $7.50 above that. Compare the cost of a finished job, not of a token.

## How do you run Helium as a subagent?

Let a bigger model write the plan, then hand each step to `gemini-helium`. This is adapted from Google's [model guide](https://aistudio.google.com/docs/choosing-a-model), read 26 Dec 2026:

```python
from google import genai

client = genai.Client()
plan = client.interactions.create(
    model="gemini-4-neon",
    input="Plan our REST to gRPC migration in small steps.",
)
step = client.interactions.create(
    model="gemini-helium",
    previous_interaction_id=plan.id,
    input="Write the .proto file for step 1.",
)
print(step.output_text)
```

For subagents, Google Cloud's [Helium guide](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium) recommends the `HIGH` or `MEDIUM` thinking level. `HIGH` is the default. In the call above, set it with `generation_config={"thinking_level": "medium"}`.

In Google Antigravity the pairing is built in. Its Orchestrator option, on Google AI Ultra, paid Google AI Pro and business plans, uses Neon as the default planner and Helium as the default executor where Helium is available. On business plans, your admin's model list sets both. If verification fails twice, control returns to the planner, says the [models page](https://antigravity.google/docs/models/), read 26 Dec 2026.

<figure class="mg" data-scene="handoff"><img src="/blog/assets/media/gemini-helium/handoff.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent at a whiteboard, labelled planner: Gemini Neon, tears off a card and slides it to an agent at a workbench, labelled executor: Gemini Helium. A test lamp blinks and a counter reads failed twice. The card goes back, the planner draws a new plan, and this time the lamp turns green with a tick. Tapping the scene plays it again."><figcaption>Orchestrator's default pair and its way back. Antigravity's models page, read 26 Dec 2026.</figcaption></figure>

## When should a job skip Helium?

When a wrong answer costs more than the tokens you save. That rule is ours; these come from Google's pages, read 26 Dec 2026:

* **Complex architecture, deep research, intricate debugging.** The Cloud guide sends these to Neon or Carbon when quality matters more than latency.
* **Neon is stuck.** Google's model guide says to move up to Carbon. See our [Gemini 4 Neon page](/blog/gemini-4-neon/).
* **You need Google Cloud's `eu` endpoint.** Helium doesn't support it; Hydrogen and Neon do.
* **You only need a label or a score.** The model guide points to `gemini-decision-2`.

Google's pages differ on one job. [What's new in Gemini Helium](https://aistudio.google.com/docs/whats-new-gemini-helium) keeps high volume classification and routing on Flash-Lite; the Cloud guide lists both under Helium at `MINIMAL` or `LOW`. We'd start with the cheaper Flash-Lite.

Review Helium's larger fixes too. In Google's own launch figures of 18 Dec 2026, it reached 18.9% on SWE-sweep, a test of finding and fixing bugs across a repository, at `xhigh` with parallel subagents in Antigravity CLI.

## Running planners and workers together

[Munder Difflin](https://harnessmd.com/download?src=gemini-helium&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Each engine has its own model list, so check yours before you plan around Helium. More in [all guides](/blog/topics/guides/).

## Sources

All read 26 Dec 2026.

* Google, [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/), [pricing](https://aistudio.google.com/docs/pricing), [choosing a model](https://aistudio.google.com/docs/choosing-a-model) and [model page](https://aistudio.google.com/docs/models/gemini-helium)
* Google Cloud, [developer's guide to Gemini Helium](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium)
* Google Antigravity, [choose a model](https://antigravity.google/docs/models/)
* Anthropic, [models overview](https://platform.claude.com/docs/en/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)
* OpenAI, [models](https://developers.openai.com/api/docs/models) and [pricing](https://developers.openai.com/api/docs/pricing)

<link rel="stylesheet" href="/blog/assets/media/gemini-helium/motion.css"><script defer src="/blog/assets/media/gemini-helium/motion.js"></script>
