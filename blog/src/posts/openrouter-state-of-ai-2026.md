---
title: "OpenRouter State of AI 2026: Key Numbers and Top Models"
description: "OpenRouter's State of AI 2026 report in numbers: 3.13 quadrillion tokens, agents at 79% of tokens, and which models lead on tokens and on spend."
date: 2026-12-10
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "openrouter state of ai 2026"
secondaryKeywords: ["openrouter state of ai", "state of ai 2026", "most used ai models 2026", "openrouter rankings"]
tags: ["Concepts", "AI Models", "Model Routing"]
faq:
  - q: "What is the OpenRouter State of AI 2026 report?"
    a: "It is OpenRouter's yearly report on how AI was used, measured in tokens sent through its own API. It covers 3.13 quadrillion tokens and 209 billion requests from December 2025 through November 2026, with data through 30 November 2026. OpenRouter says it \"isn't the whole market\", so the numbers describe its own traffic."
  - q: "What were the most used AI models in 2026 on OpenRouter?"
    a: "By tokens, DeepSeek V4.1 Flash 1017 led 29 of 37 task categories from 1 October to 30 November 2026. By spend, Claude Opus 5.5 led all models in November at 14% and led spend in 18 task categories. These are OpenRouter's own figures from its own traffic."
  - q: "Did open weight models overtake closed models in 2026?"
    a: "On tokens, yes. OpenRouter says open weight models handled 73% of tokens in the week of 9 November 2026 and 78% by the week of 23 November, up from 31% in the week of 1 December 2025. On spend, no: closed weight models still took nearly three quarters of every dollar spent on OpenRouter."
  - q: "Why did AI token prices fall in 2026?"
    a: "OpenRouter says the blended price per million paid tokens fell 84%, from $0.88 in the first full week of January 2026 to $0.14 in the week of 23 November. It credits caching with 33 points of that drop, the move to open weight models with 28 points and more input heavy traffic with 16 points. Cheaper new models added only 3 points."
  - q: "How does OpenRouter decide what counts as an agent?"
    a: "It scores each API key from 0 to 1 with a weighted classifier of 7 signals, such as tool call rate and the time gap between requests. Keys at 0.5 or higher count as agentic and keys below 0.25 as human. OpenRouter notes the labels describe how a key behaves, not who is behind it."
---

OpenRouter's State of AI 2026 report says agents and cheap open weight models took over its traffic this year, while closed models such as Claude Opus 5.5 still earn most of the money. Tokens rose 25 times to 3.13 quadrillion. Checked 9 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Setup is in our [install guide](/blog/how-to-install-and-use-munder-difflin/).

Every number below is OpenRouter's own figure from its own traffic, taken from the [report page](https://openrouter.ai/state-of-ai/2026) and its [full text](https://openrouter.ai/state-of-ai-2026.md), both read on 9 Dec 2026. The post had more than 580 points on [Hacker News](https://news.ycombinator.com/item?id=50810899) at 19:53 UTC on 9 Dec 2026.

| Fact (read 9 Dec 2026) | OpenRouter's figure |
| --- | --- |
| Data window | December 2025 through November 2026, data through 30 Nov 2026 |
| Volume | 3.13 quadrillion tokens and 209 billion requests |
| Agentic share of tokens | 79% in November, up from 19% in December 2025 |
| Open weight share of tokens | 73% in the week of 9 Nov, 78% by the week of 23 Nov |
| Top model by spend, November | Claude Opus 5.5, at 14% |
| Blended price per million paid tokens | $0.88 in early January, $0.14 in the week of 23 Nov |

## How much did AI use grow on OpenRouter in 2026?

Total tokens rose 25 times, from 127 trillion to 3.13 quadrillion, according to [OpenRouter's report](https://openrouter.ai/state-of-ai/2026). In the week of 1 Dec 2025 it processed 5.4 trillion tokens; in the last full week of November 2026, 250 trillion. The report's [reading guide](https://openrouter.ai/state-of-ai/2026/llms.txt) warns that the second year is partial, so any year on year comparison stops at 30 November. The report adds: "While OpenRouter isn't the whole market, we see a broad, cross-model swath of AI usage."

Agents drove most of it. OpenRouter scores each API key from 0 to 1 with a weighted classifier of 7 signals, including tool call rate and the gap between requests. Keys at 0.5 or higher count as agentic, keys below 0.25 as human. By that measure, the November split was agents 79% of tokens and 54% of spend, on just 21% of request generations. In October the average agentic request carried 86,200 tokens against about 3,500 for a human one, and in the week of 9 Nov, 91% of agentic input tokens were read from cache.

<figure class="mg" data-scene="abacus"><img src="/blog/assets/media/openrouter-state-of-ai-2026/abacus.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A yellow abacus on a white background slides its blue beads from a short row labelled 127 trillion to a long row labelled 3.13 quadrillion, while a soft white card above it reads 25 times. A tap moves the mint beads to a row labelled agents 79%, and a sky frame holds the abacus steady."><figcaption>Tokens rose 25 times, from 127 trillion to 3.13 quadrillion, and agents sent 79% of them in November. OpenRouter's report, read 9 Dec 2026.</figcaption></figure>

## Which models and labs lead the OpenRouter rankings?

Open weight models lead on tokens and closed models lead on spend. OpenRouter says open weight models handled 73% of tokens in the week of 9 Nov and 78% by the week of 23 Nov, up from 31% in the week of 1 Dec 2025, yet closed models "still take nearly three-quarters of every dollar spent on OpenRouter." Its earlier report had put open weight models at an equilibrium of roughly 30% of tokens. This one says: "That didn't last."

From 1 Oct to 30 Nov, DeepSeek V4.1 Flash 1017 led tokens in 29 of 37 tasks, while Claude Opus 5.5 led spend in 18 tasks. Opus 5.5 led all models in November with 14% of spend. Over December 2025 to November 2026, DeepSeek led open weight models with 46% of their tokens and 31% of their spend, and seven of the top ten open weight labs by tokens are based in China.

Among the four closed frontier labs, Anthropic held 68% of spend in June. GPT-6 Astra narrowed that after 3 September, and Opus 5.5 lifted Anthropic back to 52% in October. Then Google rose from 19% of the four labs' spend in the week of 9 Nov to 34% two weeks later, with Gemini 4 Neon alone at 12%. Our [Gemini 4 Neon vs Claude Opus 5.5: Price and Limits (Nov 2026)](/blog/gemini-4-neon-vs-claude-opus-5-5/) compares those two.

In coding, DeepSeek went from 3% to 36% of coding tokens, while Anthropic held 39% of coding spend in the week of 9 Nov. Leaders also fade fast: in October, 82% of tokens went to models less than three months old, up from 52% in November 2025.

<figure class="mg" data-scene="trophy"><img src="/blog/assets/media/openrouter-state-of-ai-2026/trophy.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A yellow trophy on a white background turns slowly between two lilac plates. The left plate reads tokens: DeepSeek V4.1 Flash 1017, 29 of 37 tasks. The right plate reads spend: Claude Opus 5.5, 18 tasks. A tap lifts a sky ribbon that reads 14% of spend, on a soft white stand."><figcaption>DeepSeek V4.1 Flash 1017 led tokens in 29 of 37 tasks and Claude Opus 5.5 led spend in 18, 1 Oct to 30 Nov. OpenRouter's report, read 9 Dec 2026.</figcaption></figure>

## Why did prices fall, and what does it mean for picking models?

Prices fell mostly because of how people used models, not because of list price cuts. The blended price per million paid tokens fell 84%, from $0.88 in the first full week of January 2026 to $0.14 in the week of 23 Nov. OpenRouter splits the drop into percentage points: caching 33, open weight 28 and input heavy 16. Caching led as the cached share of paid input rose from 28% to 85% between January and November 2026; the open weight part is traffic moving to open weight models, and the input heavy part is a traffic mix with more input per output token. Newer models launching at lower prices took just 3 points.

The gap between models is wide. At blended effective rates, the report (read 9 Dec 2026) puts DeepSeek V4.1 Flash 1017 at $0.02 per million tokens against $0.59 for Opus 5.5, about 30 times apart. Paid tokens grew 52 times from January to late November while paid spend grew 8.4 times. Big buyers spread out: in October, accounts spending at least $10,000 a month used an average of 44 models, up from 23 in June.

OpenRouter also says it rebuilt its default router in late October to rank providers by a Routing Cost that covers effective price including cache hits, speed, reliability, rate limits and output quality, not sticker price alone.

<figure class="mg" data-scene="signpost"><img src="/blog/assets/media/openrouter-state-of-ai-2026/signpost.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A blue signpost on a white background grows three arms one by one: a yellow arm reads caching 33, a mint arm reads open weight 28 and a lilac arm reads input heavy 16. A soft white sign at the top counts down from $0.88 to $0.14. A tap spins the arms and a sky arrow points to 84%."><figcaption>OpenRouter's report, read 9 Dec 2026, says the blended price per million paid tokens fell 84% in 2026, from $0.88 in January to $0.14 in late November, led by caching.</figcaption></figure>

Our view: pick models by the cost of a finished task, not the list price. Caching and an input heavy agent loop moved prices more than any price cut did, so a model that caches well can beat a cheaper one. We think most teams should keep a strong closed model for hard work and route routine steps to a cheap open weight one, as our [Do More With Less: Smart Model Routing Across Agents](/blog/do-more-with-less-model-routing/) describes. With leaders lasting weeks rather than years, we would recheck the choice every month.

For one lab's own usage data, see our [What Is the Anthropic Economic Index? The Dec 2026 Report](/blog/what-is-the-anthropic-economic-index/).

## Sources

- [OpenRouter, State of AI 2026](https://openrouter.ai/state-of-ai/2026), read 9 Dec 2026
- [OpenRouter, State of AI 2026 full text](https://openrouter.ai/state-of-ai-2026.md), read 9 Dec 2026
- [OpenRouter, State of AI 2026 reading guide](https://openrouter.ai/state-of-ai/2026/llms.txt), read 9 Dec 2026
- [Hacker News, State of AI, 2026](https://news.ycombinator.com/item?id=50810899), read 9 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/openrouter-state-of-ai-2026/motion.css"><script defer src="/blog/assets/media/openrouter-state-of-ai-2026/motion.js"></script>
