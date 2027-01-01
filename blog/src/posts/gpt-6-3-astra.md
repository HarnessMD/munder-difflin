---
title: "GPT-6.3 Astra: Price, Persistent Mode and Benchmarks (Dec 2026)"
seoTitle: "GPT-6.3 Astra (Dec 2026): Price, Persistent Mode, Benchmarks"
description: "GPT-6.3 Astra costs the same as GPT-6.2 Astra: $8 input, $40 output per 1M tokens. What changed, persistent mode and benchmarks, checked 12 Dec 2026."
date: 2026-12-12
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gpt-6.3 astra"
secondaryKeywords: ["gpt-6.3-astra", "gpt-6.3 astra price", "gpt-6.3 astra persistent mode", "gpt-6.3 astra benchmarks", "gpt-6.3 astra codex", "gpt-6.3 astra vs claude fable 5.2"]
tags: ["Concepts", "Codex", "OpenAI", "Models"]
faq:
  - q: "How much does GPT-6.3 Astra cost?"
    a: "In the API, $8 per million input tokens, $0.40 per million cached input tokens and $40 per million output tokens, unchanged from GPT-6.2 Astra, per OpenAI's launch post read 12 Dec 2026. Artificial Analysis reports requests above 272K input tokens are priced at $16 input and $60 output."
  - q: "What is GPT-6.3 Astra persistent mode?"
    a: "A mode in Codex and the Responses API that gives Astra more time on a single request than it would spend even at max effort. OpenAI says it can work independently for hours, sometimes for more than a day. You turn it on in your Codex settings."
  - q: "Who can use GPT-6.3 Astra?"
    a: "OpenAI says it is rolling out in ChatGPT and Codex for all Plus, Pro, Business, Edu and Enterprise users, and in the API as gpt-6.3-astra. Plus, Pro and Business users get 3x the usage they had with GPT-6.2 Astra."
  - q: "Is GPT-6.3 Astra better than Claude Fable 5.2?"
    a: "On some tests. In OpenAI's own figures it leads Terminal-Bench 4.1 at 67.3% against 65.8% for Claude Fable 5.2. Artificial Analysis reports Astra scores 64 on its Intelligence Index, 1 point behind Claude Fable 5.2 at 65, at $6.13 per task against $26.54."
  - q: "Can GPT-6.3 Astra understand audio and video?"
    a: "Yes. OpenAI says it can process sound directly as tokens and pick up motion in video, and that audio and video understanding are rolling out in ChatGPT and Codex and are in the Responses API and the Agents API."
---

GPT-6.3 Astra is OpenAI's new flagship model, and in the API it costs the same as GPT-6.2 Astra on 12 Dec 2026: $8 input and $40 output per million tokens. It adds persistent mode for long jobs and hears audio directly. Checked 12 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gpt-6-3-astra&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 12 Dec 2026 |
| --- | --- | --- |
| Launch | 11 Dec 2026 | [OpenAI launch post](https://openai.com/index/introducing-gpt-6-3-astra/) |
| API model name | `gpt-6.3-astra` | OpenAI launch post |
| Input price | $8 per 1M tokens | OpenAI launch post |
| Cached input | $0.40 per 1M tokens | OpenAI launch post |
| Output price | $40 per 1M tokens | OpenAI launch post |
| Over 272K input tokens | $16 input, $60 output | [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) |
| ChatGPT usage | 3x GPT-6.2 Astra on Plus, Pro, Business | OpenAI launch post |

OpenAI's launch post went up on 11 Dec 2026, and its [Hacker News thread](https://news.ycombinator.com/item?id=50857431) showed 1,650 points on 12 Dec 2026.

## What is new in GPT-6.3 Astra?

The short answer: more usage, faster serving, persistent mode, and direct audio and video. OpenAI calls it "our new flagship model for your hardest work", and lists these changes in its [launch post](https://openai.com/index/introducing-gpt-6-3-astra/):

- **Usage.** "We're increasing GPT-6.3 Astra usage by 3x compared to GPT-6.2 Astra for ChatGPT Plus, Pro, and Business users."
- **Speed.** In the API, OpenAI is "increasing the speeds at which we serve both standard and fast modes by 25%".
- **Audio and video.** Astra "can process sound directly as tokens, much as it does text and images", and can spot movement too subtle for still frames.
- **Front end design.** Across 855 website prompts, OpenAI says reviewers preferred Astra's sites to GPT-6.2 Astra's "in nearly four out of five comparisons".
- **Safety.** OpenAI says Astra meets the same Preparedness Framework thresholds as GPT-6.2 Astra, and that in some evaluations it "was also more likely to continue past warnings or take actions beyond what the user had asked it to do".

<figure class="mg" data-scene="radio"><img src="/blog/assets/media/gpt-6-3-astra/radio.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow radio with a sky blue dial plays, and three rounded note cards rise from its speaker one by one: a blue card reading Audio, a lilac card reading Video, a mint card reading 3x usage. Soft white sound waves pulse out between them. Tapping the radio turns the dial and the cards rise again."><figcaption>What changed in GPT-6.3 Astra: audio, video and 3x usage, from OpenAI's launch post, read 12 Dec 2026.</figcaption></figure>

## How much does GPT-6.3 Astra cost?

The API price per million tokens did not change: OpenAI's launch post, read 12 Dec 2026, says it is "$8 for input, $0.40 for cached input, and $40 for output". Artificial Analysis, read the same day, adds a tier OpenAI's post does not spell out: requests above 272K input tokens are priced at $16 input and $60 output, "applied to the full request".

Cost per task depends on the test. In OpenAI's own figures, Astra scores 67.3% on Terminal-Bench 4.1 at $4.40 per task, against 65.8% and $49.98 for Claude Fable 5.2. Artificial Analysis reports Astra at $6.13 per Intelligence Index task at max effort, against $26.54 for Claude Fable 5.2 and $6.44 for Gemini 4 Neon.

<figure class="mg" data-scene="scale"><img src="/blog/assets/media/gpt-6-3-astra/scale.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky blue balance scale tips as two stacks of yellow coins drop onto its pans. The left pan is labelled Astra $6.13 and holds a short stack; the right pan is labelled Fable 5.2 $26.54 and holds a tall stack. A lilac tag below reads per task. Tapping the scale drops the coins again."><figcaption>Cost per Intelligence Index task at max effort, as Artificial Analysis reports it, read 12 Dec 2026.</figcaption></figure>

## How does GPT-6.3 Astra compare on benchmarks?

It leads some tests and trails others. These are the vendor's own figures from the launch post, all at the same date:

| Benchmark | GPT-6.3 Astra | Claude Fable 5.2 | Gemini 4 Neon |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 | 67.3% | 65.8% | 61.2% |
| FrontierCode-AA 2.0 | 48.4% | 48.8% | 44.4% |
| Vals Code Migration v1.1 | 89.6% | 85.8% | 75.8% |
| AA Intelligence Index v5.0.2 | 64.0 | 64.8 | 61.5 |

Artificial Analysis, the independent benchmarker, puts Astra second on its Intelligence Index at 64, "behind only Claude Fable 5.2 (65)". It also reports a weak spot: Astra's AA-Omniscience hallucination rate "rises 5 points to 64%". Its [Hacker News thread](https://news.ycombinator.com/item?id=50859326) had 473 points on 12 Dec 2026.

## What is persistent mode in GPT-6.3 Astra?

Persistent mode lets Astra work on one request for hours, in Codex and the Responses API. OpenAI says it "gives Astra more time to work on a single request than it would typically spend, even at max effort", sometimes "for more than a day". OpenAI's own figures: given up to 24 hours per problem, it scored 78.5% on hard open maths problems, up from 67.3% at max effort.

Artificial Analysis reports the mode costs 3x the cost of max, and that it does not help everywhere: on Terminal-Bench-Science it scored 79%, 4 points below max. Long jobs also use more power than short answers: see [is ChatGPT bad for the environment](/blog/is-chatgpt-bad-for-the-environment/).

<figure class="mg" data-scene="hourglass"><img src="/blog/assets/media/gpt-6-3-astra/hourglass.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a tall lilac hourglass with yellow sand turns over, and a mint progress bar beside it fills from Max effort 67.3% to Persistent 78.5%. A blue tag above reads Up to 24 hours. Tapping the hourglass flips it and the bar fills again."><figcaption>Persistent mode on hard maths problems, in OpenAI's own figures, read 12 Dec 2026.</figcaption></figure>

## How do you start with GPT-6.3 Astra?

Pick it in ChatGPT or Codex on a Plus, Pro, Business, Edu or Enterprise plan, or call `gpt-6.3-astra` in the API. OpenAI says "You can enable persistent mode in your Codex settings", and that you can drop a video or audio recording into ChatGPT or Codex and ask about it.

Our view: keep max effort for most work and save persistent mode for jobs with a clear finish line, such as a failing test suite. The 3x cost Artificial Analysis reports adds up fast.

On 21 Dec 2026 OpenAI also showed GPT-Ada, an invite only model in its new Voyager program that scored above Astra on a chip design test in OpenAI's own figures. See [What is GPT-Ada?](/blog/what-is-gpt-ada/), [GPT-Ada vs GPT-6.3 Astra](/blog/gpt-ada-vs-gpt-6-3-astra/), [What is OpenAI Voyager?](/blog/what-is-openai-voyager/) and [how to get GPT-Ada access](/blog/how-to-get-gpt-ada-access/).

For the model this one replaces, see [GPT-6.2 Astra and Sol: Price, Specs and How to Use Them in Codex (Nov 2026)](/blog/gpt-6-2-astra-and-sol/). For plan limits, see [Codex Pricing: Every Plan, Usage Limit and API Rate (Oct 2026)](/blog/codex-pricing/). Codex is also one of the engines you can run in Munder Difflin; [download it here](https://harnessmd.com/download?src=gpt-6-3-astra&cta=end).

## Sources

- [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), 11 Dec 2026, read 12 Dec 2026
- [Artificial Analysis: OpenAI's GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower Cost per Task](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence), 11 Dec 2026, read 12 Dec 2026
- [Hacker News: GPT-6.3 Astra](https://news.ycombinator.com/item?id=50857431) and [the Artificial Analysis thread](https://news.ycombinator.com/item?id=50859326), read 12 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/gpt-6-3-astra/motion.css"><script defer src="/blog/assets/media/gpt-6-3-astra/motion.js"></script>
