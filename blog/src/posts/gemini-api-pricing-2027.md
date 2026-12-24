---
title: "Gemini API pricing in 2027: what doubles, and when"
seoTitle: "Gemini API Pricing 2027: Flash Doubles on 1 January"
description: "Gemini API pricing changes on 1 and 12 January 2027. What doubles, what your bill does, and what a founder should change first. Checked 24 Dec 2026."
date: 2026-12-24
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "gemini api pricing"
secondaryKeywords: ["gemini flash pricing", "gemini 3.8 flash pricing", "gemini api price increase", "gemini api cost"]
tags: ["Guides", "Pricing", "Cost", "founders"]
faq:
  - q: "When does Gemini 3.8 Flash get more expensive?"
    a: "On 1 January 2027. Google's pricing page, read 24 Dec 2026, lists the Standard paid price at $0.75 input and $3.75 output per 1M tokens through 31 December 2026, then $1.50 and $7.50."
  - q: "Does the free tier of the Gemini API change?"
    a: "Google's pricing page, read 24 Dec 2026, still marks Standard input and output for Gemini 3.8 Flash and 3.6 Flash as free of charge on the Free tier, with no end date. It also says free tier content is used to improve Google's products."
  - q: "What is the 12 January 2027 change?"
    a: "Gemini 4 models start charging for cache writes, at 1.25x your service tier's base input rate. Cached reads keep their 95% discount. Google says Gemini 3 and earlier models don't change."
  - q: "Is Batch still half price in 2027?"
    a: "Yes. Google's pricing page, read 24 Dec 2026, lists Gemini 3.8 Flash on Batch at $0.75 input and $3.75 output per 1M tokens from 1 January 2027, half the new Standard price."
  - q: "Does this change the price of the Gemini app?"
    a: "This page is about the Gemini API only, which is billed by the token. Google AI plans for the Gemini app are sold separately and are not covered here."
---

Gemini API pricing changes twice in January 2027. On 1 January, Gemini 3.8 Flash and 3.6 Flash double to $1.50 input and $7.50 output per 1M tokens on Standard. On 12 January, Gemini 4 models start charging for cache writes. If you're a founder with a product built on Gemini, check your bill this week. Checked 24 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gemini-api-pricing-2027&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

This is about the Gemini API, which your product calls and you pay for by the token. It isn't about the Gemini app. Prices come from Google's [pricing page](https://aistudio.google.com/docs/pricing), paid tier, read 24 Dec 2026.

## What changes on 1 January 2027?

Two Flash models double in price, on every paid service tier. The figures are the same for Gemini 3.8 Flash and Gemini 3.6 Flash. If your team never set a service tier, you're on Standard:

| Per 1M tokens, read 24 Dec 2026 | Through 31 Dec 2026 | From 1 Jan 2027 |
| --- | --- | --- |
| Standard input | $0.75 | $1.50 |
| Standard output, thinking included | $3.75 | $7.50 |
| Standard cached input | $0.075 | $0.15 |
| Batch or Flex input | $0.375 | $0.75 |
| Batch or Flex output | $1.875 | $3.75 |
| Priority input | $1.35 | $2.70 |
| Priority output | $6.75 | $13.50 |

Two speech models, Gemini 3.8 Flash TTS and 3.8 Flash-Lite TTS, also double that day.

You could be on this bill under an old name. Google's [deprecations page](https://aistudio.google.com/docs/deprecations), read 24 Dec 2026, says calls to `gemini-3.7-flash` and `gemini-2.5-pro` now go to 3.8 Flash, and calls to `gemini-3.5-flash` go to 3.6 Flash.

## What will your bill do?

The token part doubles, if your usage stays the same and runs on those two models. Here's a made up product that sends 100M tokens in and gets 20M tokens out each month, on Standard:

| Example month | Through 31 Dec 2026 | From 1 Jan 2027 |
| --- | --- | --- |
| Input | 100 x $0.75 = $75 | 100 x $1.50 = $150 |
| Output | 20 x $3.75 = $75 | 20 x $7.50 = $150 |
| Total | $150 | $300 |

To redo it, put your own millions of tokens in place of 100 and 20.

Then check your cap, because this is where a price rise can stop your product. Google's [billing page](https://aistudio.google.com/docs/billing), read 24 Dec 2026, gives Tier 1 accounts a maximum monthly spend of $250. At the cap, service is paused for every project on that billing account until the 1st, when a new month starts. A $300 month is over that. The same page says an account moves to Tier 2, with a $2,000 cap, once it has paid $100 (on Postpay, also three days after the first payment), so check which tier you're on.

<figure class="mg" data-scene="cap"><img src="/blog/assets/media/gemini-api-pricing-2027/cap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A glass jar on an office desk has a blue line labelled Tier 1 cap: $250. Coins fill it to December, $150, below the line, while a monitor labelled your product stays lit. The calendar flips, the jar empties, and coins rise past the line to January, $300, and the monitor goes grey with a card reading paused. Tapping the scene plays it again."><figcaption>The example bill passes the Tier 1 cap after the price doubles, if the account is still on Tier 1. Prices and cap from Google's pages, read 24 Dec 2026.</figcaption></figure>

Google lets you ask for a higher cap. Ask before you need it.

## What changes on 12 January 2027?

Gemini 4 models start charging for cache writes, at 1.25x your service tier's base input rate. A cache write is Google saving the opening of your prompt; a cached read is reusing it for less. Google's [caching page](https://aistudio.google.com/docs/caching), read 24 Dec 2026, sets out who wins:

* **Prompts used again and again**, as in chats and agents. A read stays 95% off, and from 12 January 2027 a saved opening is kept for at least five minutes by default.
* **Prompts used once.** You pay the extra for nothing, unless you turn cache writes off with `cache_control` set to `{"mode": "off"}`. Your developers can add that now. On the Interactions API, it has to go on every turn.
* **Gemini 3 and earlier.** Nothing changes on this date, so 3.8 Flash has only the 1 January rise.
* **Batch jobs.** No cache write charge "for now".

<figure class="mg" data-scene="cabinet"><img src="/blog/assets/media/gemini-api-pricing-2027/cabinet.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left, labelled used again and again, an office worker files one folder with a tag reading write, 1.25x, and a colleague pulls it out three times with a tag reading read, 95% off. On the right, labelled used once, a worker flips a switch, the cabinet turns grey and the folder skips it, tagged cache writes off. Tapping the scene plays it again."><figcaption>Paying to save a prompt makes sense when you reuse it. Google's caching page, read 24 Dec 2026.</figcaption></figure>

## How can you cut the bill?

Start with Batch: it halves the price of work that can wait. Each option below is from Google's own docs, read 24 Dec 2026, with its catch:

| Option | What you save | The condition |
| --- | --- | --- |
| [Batch](https://aistudio.google.com/docs/batch-api) | 50% of Standard | The target is 24 hours; a job still going after 48 hours expires with no results; `generateContent` API only |
| Caching on 3.8 or 3.6 Flash | 90% off the repeated part of your input | On by default, for the same opening of 4,096 tokens or more; a hit is not guaranteed |
| Gemini 3.5 Flash-Lite | $0.30 in, $2.50 out on Standard | Google suggests it for high volume agent tasks, translation and simple data processing |

From 1 January 2027, 3.8 Flash on Batch costs $0.75 in and $3.75 out, against $1.50 in and $7.50 out on Standard. Half price then is the full price of December 2026, so the example month is back to $150 if all of it can wait. Reports and overnight summaries usually can wait. A customer in a chat needs an answer now.

<figure class="mg" data-scene="batch"><img src="/blog/assets/media/gemini-api-pricing-2027/batch.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two trays sit on an office counter. A chat bubble reading answer now drops into the Standard tray, priced $1.50 in, $7.50 out. A stack of reports reading can wait slides into the Batch tray, priced $0.75 in, $3.75 out. A clock turns and the reports come out finished, tagged target: 24 hours. Tapping the scene plays it again."><figcaption>Gemini 3.8 Flash prices per 1M tokens from 1 January 2027. Google's pricing and batch pages, read 24 Dec 2026.</figcaption></figure>

A cheaper model only saves money if its answers are good enough, so run your own prompts through it first. If you send long files, our guide to [Gemini API file slicing](/blog/gemini-api-file-slicing/) shows how to send only the pages you need.

## Should you move to a Gemini 4 model instead?

Maybe, because the price gap disappears. Google's pricing page, read 24 Dec 2026, lists Gemini Helium and Gemini Hydrogen at $1.50 input and $7.50 output on Standard: the same as 3.8 Flash from 1 January. The difference is caching, since the 12 January charge applies to Gemini 4. Run the same prompts on both and compare total tokens, because thinking is billed as output. Our [Gemini 4 Hydrogen page](/blog/gemini-4-hydrogen/) covers that model.

## What should you do this week?

Five jobs, in this order:

1. Search your code for the model names above, old ones included.
2. Take last month's input and output tokens and redo the example.
3. Compare the January total with your tier's cap.
4. Move work that can wait to Batch.
5. On Gemini 4, turn cache writes off for one time prompts.

It has happened before: Gemini 4 Argon doubled on 1 December 2026, as our [Gemini 4 Argon pricing](/blog/gemini-4-argon-pricing/) page records. More price pages are in the [Guides hub](/blog/topics/guides/).

## If agents do your work too

[Munder Difflin](https://harnessmd.com/download?src=gemini-api-pricing-2027&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. It won't lower your product's API price, but its agents can help with the code search and the sums above.

## Sources

* Google, [Gemini Developer API pricing](https://aistudio.google.com/docs/pricing), read 24 Dec 2026
* Google, [Context caching](https://aistudio.google.com/docs/caching), read 24 Dec 2026
* Google, [Batch API](https://aistudio.google.com/docs/batch-api), read 24 Dec 2026
* Google, [Billing](https://aistudio.google.com/docs/billing), read 24 Dec 2026
* Google, [Gemini deprecations](https://aistudio.google.com/docs/deprecations), read 24 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/gemini-api-pricing-2027/motion.css"><script defer src="/blog/assets/media/gemini-api-pricing-2027/motion.js"></script>
