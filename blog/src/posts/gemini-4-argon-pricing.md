---
title: "Gemini 4 Argon Pricing: Now Billed as Gemini 4 Carbon"
seoTitle: "Gemini 4 Argon Pricing: Now Billed as Gemini 4 Carbon"
description: "Gemini 4 Argon pricing, checked 24 Dec 2026: Argon is off the Gemini API, and calls to it now bill as Gemini 4 Carbon at $4 input and $20 output per 1M tokens."
date: 2026-10-13
updated: 2026-12-24
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "gemini 4 pricing"
secondaryKeywords: ["gemini 4 argon pricing", "gemini 4 api pricing", "gemini 4 argon cost", "is gemini 4 free", "gemini 4 argon price per token", "google antigravity pricing"]
tags: ["Guides", "Pricing", "Cost", "Engines"]
faq:
  - q: "Can I still use Gemini 4 Argon?"
    a: "Not in a new Gemini API project. Google's deprecations page, read 24 Dec 2026, says new projects cannot call gemini-4-argon and that it can't be selected in Google AI Studio. Calls from existing projects have gone to Gemini 4 Carbon since 15 December 2026. Antigravity's models page still lists Argon for Enterprise only, and Google Cloud's model page still lists it too."
  - q: "How much does Gemini 4 Argon cost per token?"
    a: "On the Gemini API, the Gemini 4 Carbon rate. Google's pricing page, read 24 Dec 2026, lists Carbon at $4.00 input and $20.00 output per 1M tokens on Standard, thinking tokens included. Argon's launch price of $2.00 and $10.00 ended on 30 November 2026."
  - q: "Is there a free tier for Gemini 4 Argon?"
    a: "No. On 13 Oct 2026 Google's pricing page marked every Free Tier cell for Argon as not available. On 24 Dec 2026 it says Gemini Carbon, which now answers Argon calls, is not available on the Free tier either."
  - q: "When did the Gemini 4 Argon launch price end?"
    a: "On 30 November 2026. Google's release notes of 1 December 2026 say the introductory period for Carbon and Argon had ended, and give standard rates of $4.00 per 1M input tokens and $20.00 per 1M output tokens."
  - q: "Is Gemini 4 Argon cheaper than Claude Opus 5.5?"
    a: "No, not any more. On 24 Dec 2026 Google bills Gemini API calls to Argon at Gemini 4 Carbon's $4.00 input and $20.00 output per 1M tokens, and Anthropic lists Claude Opus 5.5 at $4 and $20 per MTok. Until 30 November 2026 Argon cost half that."
  - q: "Does Gemini 4 Argon have a batch discount?"
    a: "Yes, at the Carbon rate. Google's pricing page, read 24 Dec 2026, lists Gemini Carbon on Batch at $2.00 input and $10.00 output per 1M tokens, half the Standard price."
---

Gemini 4 Argon is deprecated on the Gemini API. Since 15 December 2026, calls to it go to Gemini 4 Carbon at Carbon rates: $4.00 input and $20.00 output per 1M tokens. New projects can't call it. For Argon users, Gemini 4 pricing now means Carbon's price, or a cheaper model instead. Checked 24 Dec 2026.

Model prices decide what a team of agents costs to run. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, the [Guides hub](/blog/topics/guides/) has more price pages, and our [Gemini 4 Carbon page](/blog/gemini-4-carbon/) covers the model that now answers its calls.

## What does Gemini 4 Argon cost through the API?

It costs what Gemini 4 Carbon costs: $4.00 input and $20.00 output per 1M tokens, on Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing) as read on 24 Dec 2026. Google's [release notes](https://ai.google.dev/gemini-api/docs/changelog) of 1 December 2026 say the two models' rates match, on Standard, Batch, Flex and Priority.

The output price includes thinking tokens. The same release notes warn that Carbon can spend more of them than Argon on complex tasks, so your bill can rise again even if the price per token stays at $4.00 and $20.00.

| Paid tier, per 1M tokens | Through 30 Nov 2026 | From 1 Dec 2026, now billed as Carbon |
| --- | --- | --- |
| Input | $2.00 | $4.00 |
| Output, including thinking tokens | $10.00 | $20.00 |
| Context caching | $0.10 | $0.20 |
| Batch input | $1.00 | $2.00 |
| Batch output | $5.00 | $10.00 |

Caching is automatic only. The pricing page says "Implicit caching only (explicit caching is not supported)". From 12 January 2027, Gemini 4 models also charge for cache writes, which our page on [Gemini API pricing in 2027](/blog/gemini-api-pricing-2027/) explains.

## When did the launch price end?

The launch price ended on 30 November 2026. Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/) says "After the introductory period expires on November 30, 2026, the price of $4 per 1M input tokens and $20 per 1M output tokens will apply."

Every figure doubled the next day. An introductory price is a free sample with a calendar attached.

<figure class="mg" data-scene="sticker"><img src="/blog/assets/media/gemini-4-argon-pricing/sticker.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A shop window with a striped awning stands on a white wall, beside a hanging sign reading Gemini 4 Argon, per 1M tokens. A round sticker on the glass reads Through 30 Nov 2026, Input $2.00, Output $10.00. The sticker peels away at one corner and flutters down to the pavement, and the card behind it reads From 1 Dec 2026, Input $4.00, Output $20.00."><figcaption>Google's pricing page, read 13 Oct 2026, listed $2.00 input and $10.00 output per 1M tokens through 30 November 2026, then $4.00 and $20.00. The drawing shows the launch price as a sticker that peels off. Tap the window to stick it back.</figcaption></figure>

## Is there a free tier?

No. Argon had none on 13 Oct 2026, and Google's pricing page, read 24 Dec 2026, says Gemini Carbon "is not available on the Free tier".

Subscriptions are a separate route. Google's [plans page](https://one.google.com/about/google-ai-plans/), read 24 Dec 2026, names Gemini Neon on Google AI Pro, plus Gemini Carbon in AI Mode in Search, and gives Google AI Ultra higher access to both. It doesn't mention Argon.

## What would a real job cost?

A job that reads 500,000 tokens and writes 50,000 cost $1.50 at the launch price and costs $3.00 since 1 December 2026. This is our arithmetic on Google's listed prices, with thinking tokens counted inside the output figure. If Carbon thinks for longer on your job, it costs more.

| Job | Through 30 Nov 2026 | From 1 Dec 2026 |
| --- | --- | --- |
| 500,000 tokens in, 50,000 out | $1.50 | $3.00 |
| 900,000 tokens in, 100,000 out | $2.80 | $5.60 |
| The same two jobs by batch | $0.75 and $1.40 | $1.50 and $2.80 |

One agent run is cheap. A team of agents running all night is the same sum with more zeros.

<figure class="mg" data-scene="basket"><img src="/blog/assets/media/gemini-4-argon-pricing/basket.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A wire shopping basket sits on a white counter. Two boxes drop into it, labelled 500,000 tokens in and 50,000 out. A card beside the basket fills in two lines: Through 30 Nov 2026, $1.50, and From 1 Dec 2026, $3.00."><figcaption>By arithmetic on Google's listed prices, read 13 Oct 2026, a job of 500,000 tokens in and 50,000 out cost $1.50 through 30 November 2026 and costs $3.00 from 1 December 2026. The drawing shows the job as a basket. Tap the basket to add it up again.</figcaption></figure>

## How did it compare with Claude Opus 5.5 and GPT-6 Astra?

Gemini 4 Argon was the cheapest of the three on list price through 30 November 2026. Since then the price matches what Anthropic lists for Claude Opus 5.5: still $4 and $20 on its page, read 24 Dec 2026. The table below is a record of 13 Oct 2026, so check each vendor's page before you use the other rows.

| Per 1M tokens, read 13 Oct 2026 | Input | Output |
| --- | --- | --- |
| Gemini 4 Argon, through 30 Nov 2026 | $2.00 | $10.00 |
| Gemini 4 Argon, from 1 Dec 2026 | $4.00 | $20.00 |
| Muse Wonder | $4.00 | $20.00 |
| Claude Opus 5.5 | $4 | $20 |
| GPT-6 Astra, short context | $10.00 | $50.00 |

The other rows come from Meta's model page, as the [Muse Wonder page](/blog/muse-wonder/) records, Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) and OpenAI's [pricing page](https://developers.openai.com/api/docs/pricing). On 13 Oct 2026 OpenAI also listed a higher long context rate of $20.00 and $75.00.

<figure class="mg" data-scene="gumballs"><img src="/blog/assets/media/gemini-4-argon-pricing/gumballs.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Four gumball machines stand in a row on a white counter, with plates reading Gemini 4 Argon, Muse Wonder, Claude Opus 5.5 and GPT-6 Astra. A price card pops up above each one for input and output per 1M tokens: $4.00 and $20.00 from 1 Dec 2026, $4.00 and $20.00, $4 and $20, $10.00 and $50.00 short context. The first three cards then turn yellow, since they show the same price."><figcaption>List prices per 1M tokens, read 13 Oct 2026: Gemini 4 Argon $4.00 input and $20.00 output from 1 December 2026, Muse Wonder $4.00 and $20.00, Claude Opus 5.5 $4 and $20, GPT-6 Astra $10.00 and $50.00 for short context. Gemini API calls to Argon now go to Carbon. The drawing shows the four models as gumball machines. Tap a machine to turn its handle.</figcaption></figure>

## What else is on the bill?

Search grounding is the main extra. Google's pricing page, read 24 Dec 2026, lists for Carbon "5,000 free search requests per month (shared across all Gemini 3 and newer models), then $14 per 1,000 requests".

Antigravity still lists Argon, but only for Enterprise. Its [models page](https://antigravity.google/docs/models), read 24 Dec 2026, leaves it off the Free, Plus, Pro and Ultra plans.

## What should you use instead of Argon?

Use Gemini 4 Carbon if you need the same kind of deep work, and budget at $4.00 and $20.00. Google's [Carbon migration guide](https://ai.google.dev/gemini-api/docs/whats-new-gemini-4-carbon), read 24 Dec 2026, says the request format stays the same, so you change the model name to `gemini-4-carbon`. It also says to raise `max_output_tokens` to at least 32,768 and allow longer timeouts, because Carbon thinks for longer.

Google Cloud is the exception. Its [model page](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon), read 24 Dec 2026, still lists Argon as generally available, with a retirement date of 13 October 2027 or later.

Two cheaper Gemini 4 models are on the same pricing page, read 24 Dec 2026:

* **Gemini Neon** at $3.00 input and $15.00 output per 1M tokens, which Google suggests for faster responses. See our [Gemini 4 Neon page](/blog/gemini-4-neon/).
* **Gemini Helium** at $1.50 and $7.50, which Google describes as built for high volume workloads.

Run long jobs by batch where a delay is fine, since batch is half price. For other tools, see [Codex pricing](/blog/codex-pricing/) and [how much Claude Code costs](/blog/how-much-does-claude-code-cost/).

<link rel="stylesheet" href="/blog/assets/media/gemini-4-argon-pricing/motion.css"><script defer src="/blog/assets/media/gemini-4-argon-pricing/motion.js"></script>
