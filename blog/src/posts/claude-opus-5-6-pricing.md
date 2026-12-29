---
title: "Claude Opus 5.6 pricing: every price for Opus 5.6 and Sonnet 5.6, with worked costs"
seoTitle: "Claude Opus 5.6 Price: $4 In, $20 Out, Pro $20 a Month"
description: "Claude Opus 5.6 costs $4 per million tokens in and $20 out on the API, or comes with Claude Pro at $20 a month. Batch, cache and fast mode prices too."
date: 2026-12-22
updated: 2026-12-29
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude opus 5.6 pricing"
secondaryKeywords: ["claude sonnet 5.6 pricing", "claude opus 5.6 api price", "claude opus 5.6 fast mode price", "claude opus 5.6 batch pricing", "claude opus 5.6 cost"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "How much does Claude Opus 5.6 cost?"
    a: "Anthropic's pricing page, read 22 Dec 2026, lists $4 per million input tokens and $20 per million output tokens, the same as Opus 5.5."
  - q: "What is the Claude Opus 5.6 subscription price?"
    a: "The cheapest personal plan with Opus 5.6 is Claude Pro: $20 a month, or $200 up front for a year. US prices before tax, from Anthropic's plans page, read 27 Dec 2026. The Free plan has no Opus."
  - q: "How much does Claude Sonnet 5.6 cost?"
    a: "$2 per million input tokens and $10 per million output tokens on 22 Dec 2026. Through the Batch API it is $1 and $5, and cache reads cost $0.10 per million tokens."
  - q: "Is there a fast mode for Opus 5.6, and what does it cost?"
    a: "Yes, on Google Cloud for now. The pricing page lists $8 per million input tokens and $40 per million output tokens on Claude Models on Google Cloud (Anthropic managed), for up to 2.5x higher output speed, as of 22 Dec 2026. The launch post says it is coming soon to the Claude Platform. It does not work with the Batch API."
  - q: "Does the 1M token context window cost extra on Opus 5.6?"
    a: "No. Anthropic's pricing page says Claude 4.6 and later models, except Haiku 5.5, include the full 1M token context window at standard pricing."
  - q: "Does US only inference cost more?"
    a: "Yes. Setting inference_geo to us applies a 1.1x multiplier to every token price on Claude 4.6 and later models, per the pricing page read 22 Dec 2026."
---

Claude Opus 5.6 costs $4 per million input tokens and $20 per million output tokens on the Claude API on 22 Dec 2026, the same as Opus 5.5. Claude Sonnet 5.6 costs $2 and $10 on 22 Dec 2026. The Batch API halves both, and the full 1M token context comes at the standard rate. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-pricing&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Read from Anthropic's pages on 22 Dec 2026:

| Fact | Value | Source |
| --- | --- | --- |
| Opus 5.6, input and output, 22 Dec 2026 | $4 and $20 per 1M tokens | Pricing page |
| Sonnet 5.6, input and output, 22 Dec 2026 | $2 and $10 per 1M tokens | Pricing page |
| Opus 5.6 by subscription, 27 Dec 2026 | From Pro, $20 a month in the US; [not on Free](/blog/is-claude-opus-5-6-free/) | Plans page |
| Batch API | 50% off input and output | Pricing page |
| Opus 5.6 fast mode, Google Cloud (Anthropic managed), 22 Dec 2026 | $8 and $40 per 1M tokens | Pricing page |
| 1M token context | Standard pricing | Pricing page |
| US only inference | 1.1x on every token category | Pricing page |
| Change from the 5.5 models | None per token | Launch post |

## What does Claude Opus 5.6 cost per token?

Opus 5.6 costs $4 per million input tokens and $20 per million output tokens as of 22 Dec 2026, and Sonnet 5.6 costs exactly half on every line. The full list from Anthropic's pricing page, in US dollars:

| Per 1M tokens, 22 Dec 2026 | Opus 5.6 | Sonnet 5.6 |
| --- | --- | --- |
| Input | $4 | $2 |
| Output | $20 | $10 |
| 5 minute cache write | $5 | $2.50 |
| 1 hour cache write | $8 | $4 |
| Cache read | $0.20 | $0.10 |
| Batch input | $2 | $1 |
| Batch output | $10 | $5 |
| Fast mode input and output, Google Cloud (Anthropic managed) | $8 and $40 | not listed |

The launch post of 21 Dec 2026 says Opus 5.6 "is available at the same price" as Opus 5.5, and that Sonnet 5.6 "is priced the same per token" as Sonnet 5.5. For scale, the pricing page lists Fable 5.2 at $8 input and $40 output on 22 Dec 2026. The [Claude Fable 5.2 page](/blog/claude-fable-5-2/) covers that model.

<figure class="mg" data-scene="board"><img src="/blog/assets/media/claude-opus-5-6-pricing/board.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A split flap price board on a white page flips its rows into place one by one. Under the headings Opus 5.6 and Sonnet 5.6 it reads Input $4 and $2, Output $20 and $10, Cache read $0.20 and $0.10, and Batch output $10 and $5. A yellow strip along the bottom reads per 1M tokens, 22 Dec 2026. Clicking restarts it."><figcaption>Standard, cache and batch prices per million tokens from Anthropic's pricing page, read 22 Dec 2026.</figcaption></figure>

## What does a typical job cost?

A job with 200,000 input tokens and 20,000 output tokens costs $1.20 on Opus 5.6 and $0.60 on Sonnet 5.6 at standard prices on 22 Dec 2026. The arithmetic:

* Opus 5.6 input: 200,000 × $4 ÷ 1,000,000 = $0.80
* Opus 5.6 output: 20,000 × $20 ÷ 1,000,000 = $0.40
* Opus 5.6 total: $0.80 + $0.40 = $1.20
* Sonnet 5.6: 200,000 × $2 ÷ 1,000,000 = $0.40, plus 20,000 × $10 ÷ 1,000,000 = $0.20, total $0.60
* Opus 5.6 on the Batch API: 200,000 × $2 ÷ 1,000,000 = $0.40, plus 20,000 × $10 ÷ 1,000,000 = $0.20, total $0.60

So on 22 Dec 2026 prices, batch Opus 5.6 costs the same as standard Sonnet 5.6, if the answer can wait. Anthropic's pricing page suggests the Batch API for work that is not time sensitive.

<figure class="mg" data-scene="receipt"><img src="/blog/assets/media/claude-opus-5-6-pricing/receipt.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A paper receipt headed Opus 5.6 prints line by line on a white page. It reads 200,000 in × $4 = $0.80, then 20,000 out × $20 = $0.40, then Opus 5.6 total $1.20. A second, shorter receipt headed Batch API prints beside it and reads Batch total $0.60, with a green tag under it that reads half price. Clicking restarts it."><figcaption>The worked example at Anthropic's listed prices, read 22 Dec 2026.</figcaption></figure>

## How much does prompt caching save?

A lot, when the same long prompt repeats. On 22 Dec 2026 the pricing page prices Opus 5.6 cache reads at 0.05x base input, $0.20 per million tokens, a 5 minute write at 1.25x ($5) and a 1 hour write at 2x ($8). It says the 5 minute cache pays for itself after one read and the 1 hour cache after two.

Worked example: ten Opus 5.6 calls within five minutes, each sending the same 100,000 token document plus 2,000 new tokens, each returning 1,000 tokens.

| Line, 22 Dec 2026 prices | Arithmetic | Cost |
| --- | --- | --- |
| No cache: input | 10 × 102,000 = 1,020,000 × $4 ÷ 1,000,000 | $4.08 |
| No cache: output | 10 × 1,000 = 10,000 × $20 ÷ 1,000,000 | $0.20 |
| **No cache: total** | $4.08 + $0.20 | **$4.28** |
| Cache: one 5 minute write | 100,000 × $5 ÷ 1,000,000 | $0.50 |
| Cache: nine reads | 9 × 100,000 = 900,000 × $0.20 ÷ 1,000,000 | $0.18 |
| Cache: new input | 10 × 2,000 = 20,000 × $4 ÷ 1,000,000 | $0.08 |
| Cache: output | 10,000 × $20 ÷ 1,000,000 | $0.20 |
| **Cache: total** | $0.50 + $0.18 + $0.08 + $0.20 | **$0.96** |

Cache multipliers also stack with the batch discount and data residency pricing, the page says.

<figure class="mg" data-scene="cache"><img src="/blog/assets/media/claude-opus-5-6-pricing/cache.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Under the heading 10 calls, 100,000 token prompt, a tall yellow column labelled No cache, $4.28 stands on a white page. Beside it a stack of ten small cards builds up, the first one blue and labelled write, the other nine green and labelled read, and a short green column rises next to them labelled 5 minute cache, $0.96. Clicking restarts it."><figcaption>Ten Opus 5.6 calls sharing a 100,000 token prompt, at Anthropic's listed prices read 22 Dec 2026.</figcaption></figure>

## What does fast mode cost?

Fast mode on Opus 5.6 costs $8 per million input tokens and $40 per million output tokens, on Claude Models on Google Cloud (Anthropic managed) as of 28 Dec 2026, double the standard rate, for "up to 2.5x higher output tokens per second". On the version Google manages, Google sets the price. The pricing page also says that fast mode does not work with the Batch API, and that caching and data residency multipliers apply on top. The page lists no fast mode price for Sonnet 5.6.

The 200,000 in, 20,000 out job in fast mode on Google Cloud (Anthropic managed), at 22 Dec 2026 prices: 200,000 × $8 ÷ 1,000,000 = $1.60, plus 20,000 × $40 ÷ 1,000,000 = $0.80, total $2.40.

## Does the 1M token context cost extra?

No. The pricing page, read 22 Dec 2026, says Claude 4.6 and later models, except Haiku 5.5, "include the full 1M token context window at standard pricing". A 900,000 token request pays the same rate per token as a 9,000 token one, and caching and batch discounts apply across the whole window.

## What does US only inference add?

It adds a tenth to every line of the bill. Setting `inference_geo` to `"us"` applies a 1.1x multiplier to input, output, cache writes and cache reads on Claude 4.6 and later models, per the pricing page on 22 Dec 2026. The global default uses standard prices. The 200,000 in, 20,000 out Opus 5.6 job at 22 Dec 2026 prices: $1.20 × 1.1 = $1.32. The multiplier applies on the Claude API, Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed); Amazon Bedrock and the Google managed option set their own regional prices.

## Why can a bill rise at the same price?

Tokens and behaviour can both change. The pricing page, read 22 Dec 2026, says models from Claude 4.7 on use a tokenizer that "produces approximately 30% more tokens for the same text", so this matters if you move from Sonnet 4.6 or older. The launch post of 21 Dec 2026 says Sonnet 5.6 "costs around 10% more at default levels in Claude Code" because it pulls more tools into context, and that setting its effort to Low reduces costs. Effort settings are in our [effort levels guide](/blog/claude-opus-5-6-effort-levels/), and which model to pick is in [Sonnet 5.6 vs Opus 5.6](/blog/claude-sonnet-5-6-vs-opus-5-6/).

## Not every job needs the API

[Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-pricing&cta=end) runs engines such as Claude Code and Codex on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), Anthropic, read 22 Dec 2026
* [Plans and pricing](https://claude.com/pricing), Anthropic, read 27 Dec 2026
* [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), Anthropic, 21 Dec 2026
* [Claude Opus 5.6 model page](https://platform.claude.com/docs/en/models/opus-5-6/overview), read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-pricing/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-pricing/motion.js"></script>
