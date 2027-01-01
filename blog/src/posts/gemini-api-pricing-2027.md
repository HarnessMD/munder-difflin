---
title: "Gemini API Pricing 2027: 11 Models and What Doubled"
seoTitle: "Gemini API Pricing (January 2027): 11 Models Compared"
description: "Gemini API pricing per 1M tokens for 11 text models, which ones have a free tier, what doubled on 1 January 2027 and what changes on 12 January."
date: 2026-12-24
updated: 2027-01-01
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "gemini api pricing"
secondaryKeywords: ["gemini flash pricing", "gemini 3.8 flash pricing", "gemini api cost", "gemini api free tier"]
tags: ["Guides", "Pricing", "Cost", "founders"]
faq:
  - q: "Is the Gemini API free or paid?"
    a: "Both. Google's pricing page, read 1 Jan 2027, lists 8 of the 11 models on this page as free of charge on the Free tier, within its rate limits. Gemini 4 Carbon, Gemini 4 Neon and Gemini 3.1 Pro Preview are paid only. Google uses free tier prompts and replies to improve products unless you're in the European Economic Area, Switzerland or the UK. To serve users there through your app, you need paid API access."
  - q: "How much does Gemini 3.8 Flash cost in 2027?"
    a: "Since 1 January 2027, $1.50 per 1M input tokens and $7.50 per 1M output tokens on the Standard paid tier, twice the December price. On Batch it's $0.75 and $3.75. Google's pricing page, read 1 Jan 2027."
  - q: "What is the cheapest Gemini API model?"
    a: "Google's lowest paid Standard rates for these 11 models on 1 Jan 2027 are $0.10 in and $0.40 out per 1M text tokens for Gemini 2.5 Flash-Lite. It requires prior use of a Gemini 2.5 model. Next is Gemini 3.1 Flash-Lite at $0.25 and $1.50. Its earliest possible shutdown is 7 May 2027."
  - q: "Is the Gemini API cheaper than the OpenAI API?"
    a: "It depends on the models you compare. Read 1 Jan 2027, per 1M tokens on Standard: OpenAI lists GPT-6 Luna at $0.10 in and $0.50 out, and GPT-6.2 Sol at $2 and $10 for requests with up to 272,000 input tokens. Above that, the rates for the whole request rise to $0.20 and $0.75 for Luna or $4 and $15 for Sol. Google lists Gemini 3.5 Flash-Lite at $0.30 and $2.50, and Gemini 3.8 Flash at $1.50 and $7.50. The same job can use a different number of tokens on each, so compare the cost of a whole job."
  - q: "Does this change the price of the Gemini app?"
    a: "This page is about the Gemini API only, which is billed by the token. Google AI plans for the Gemini app are sold separately and are not covered here."
---

Gemini API pricing on the Standard tier runs from $0.10 to $4 per 1M input tokens and from $0.40 to $20 per 1M output tokens for the 11 text models below, read 1 Jan 2027. Gemini 3.8 Flash and 3.6 Flash doubled that day. From 12 January, Gemini 4 models also charge for cache writes.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gemini-api-pricing-2027&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

It's for founders and developers whose product calls the Gemini API. The Gemini app is something else.

## How much does each Gemini model cost?

From $0.10 in and $0.40 out up to $4 in and $20 out. These are the paid Standard prices for text, per 1M tokens, on Google's [pricing page](https://aistudio.google.com/docs/pricing), read 1 Jan 2027. Output includes the model's thinking. The example month is our own sum for 100M tokens in and 20M out, without caching or paid tools such as Google Search.

| Model | Input | Output | Example month | Free tier? |
| --- | --- | --- | --- | --- |
| Gemini 4 Carbon | $4.00 | $20.00 | $800 | No |
| Gemini 4 Neon | $3.00 | $15.00 | $600 | No |
| Gemini 3.1 Pro Preview, prompts up to 200k tokens | $2.00 | $12.00 | $440 | No |
| Gemini 3.1 Pro Preview, longer prompts | $4.00 | $18.00 | $760 | No |
| Gemini Helium | $1.50 | $7.50 | $300 | Yes |
| Gemini 4 Hydrogen | $1.50 | $7.50 | $300 | Yes |
| **Gemini 3.8 Flash** (doubled) | $1.50 | $7.50 | $300 | Yes |
| **Gemini 3.6 Flash** (doubled) | $1.50 | $7.50 | $300 | Yes |
| Gemini 3 Flash Preview | $0.50 | $3.00 | $110 | Yes |
| Gemini 3.5 Flash-Lite | $0.30 | $2.50 | $80 | Yes |
| Gemini 3.1 Flash-Lite | $0.25 | $1.50 | $55 | Yes |
| Gemini 2.5 Flash-Lite | $0.10 | $0.40 | $18 | Yes |

* **Cached input** costs 5% of the input price on Gemini 4 models, Helium included, and 10% on the others.
* **Gemini 2.5 Flash-Lite** is only for people who already used a Gemini 2.5 model, and the earliest possible shutdown for **3.1 Flash-Lite** is 7 May 2027.
* **Other prices:** images, live voice, music and embeddings are listed separately on the same page. So is audio input on some of these models.

**You may be paying for another model than the name in your code.** Google's [deprecations page](https://aistudio.google.com/docs/deprecations), read 1 Jan 2027, says these old names now go to a newer model:

* `gemini-3.7-flash` and `gemini-2.5-pro` go to 3.8 Flash.
* `gemini-3.5-flash` goes to 3.6 Flash.
* `gemini-2.5-flash` goes to 3.5 Flash-Lite.
* `gemini-4-argon` goes to Gemini 4 Carbon, for existing projects.

## What doubled on 1 January 2027?

Gemini 3.8 Flash and 3.6 Flash, on every paid service tier. If your team never set a service tier, you're on Standard:

| Per 1M tokens | Until 31 Dec 2026 | Since 1 Jan 2027 |
| --- | --- | --- |
| Standard, input / output | $0.75 / $3.75 | $1.50 / $7.50 |
| Batch or Flex, input / output | $0.375 / $1.875 | $0.75 / $3.75 |
| Priority, input / output | $1.35 / $6.75 | $2.70 / $13.50 |

Cached input doubled too, and so did two speech models, Gemini 3.8 Flash TTS and 3.8 Flash-Lite TTS.

## What will your bill do?

The token part doubles, if your usage stays the same and runs on those two models. Here's the example month again, a made up product on Standard:

| Example month | December 2026 | January 2027 |
| --- | --- | --- |
| Input | 100 x $0.75 = $75 | 100 x $1.50 = $150 |
| Output | 20 x $3.75 = $75 | 20 x $7.50 = $150 |
| Total | $150 | $300 |

To redo it, put your own millions of tokens in place of 100 and 20.

Then check your cap, because this is where a price rise can stop your product. Google's [billing page](https://aistudio.google.com/docs/billing), read 1 Jan 2027, gives Tier 1 accounts a maximum monthly spend of $250, and this example is over that. At the cap, service is paused for every project on that billing account until the 1st, when a new month starts. Tier 2 caps spending at $2,000. On Prepay, you qualify when cleared credit purchases total $100. On Postpay, you need $100 in Google Cloud payments and three days since your first successful payment. Google lets you ask for a higher cap. Ask before you need it.

<figure class="mg" data-scene="cap"><img src="/blog/assets/media/gemini-api-pricing-2027/cap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A glass jar on an office desk has a blue line labelled Tier 1 cap: $250. Coins fill it to December, $150, below the line, while a monitor labelled your product stays lit. The calendar flips, the jar empties, and coins rise past the line to January, $300, and the monitor goes grey with a card reading paused. Tapping the scene plays it again."><figcaption>The example bill passes the Tier 1 cap after the price doubles, if the account is still on Tier 1. Prices and cap from Google's pages, read 1 Jan 2027.</figcaption></figure>

## What changes on 12 January 2027?

Gemini 4 models start charging for cache writes, at 1.25x your service tier's base input rate. A cache write is Google saving the opening of your prompt; a cached read is reusing it for less. Google's [caching page](https://aistudio.google.com/docs/caching), read 1 Jan 2027, sets out who wins:

* **Prompts used again and again**, as in chats and agents. A read stays 95% off, and a saved opening is kept for at least five minutes by default.
* **Prompts used once.** Gemini 4 only charges extra for tokens it saves. Caching requires at least 4,096 input tokens. Batch rejects requests that disable writes. Elsewhere you can turn writes off with `cache_control` set to `{"mode": "off"}`. Your developers can add that now. On the Interactions API, it has to go on every turn.
* **Gemini 3 and earlier.** Nothing changes on this date.
* **Batch jobs.** No cache write charge "for now".

<figure class="mg" data-scene="cabinet"><img src="/blog/assets/media/gemini-api-pricing-2027/cabinet.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left, labelled used again and again, an office worker files one folder with a tag reading write, 1.25x, and a colleague pulls it out three times with a tag reading read, 95% off. On the right, labelled used once, a worker flips a switch, the cabinet turns grey and the folder skips it, tagged cache writes off. Tapping the scene plays it again."><figcaption>Paying to save a prompt makes sense when you reuse it. Google's caching page, read 1 Jan 2027.</figcaption></figure>

## How can you cut the bill?

Start with [Batch](https://aistudio.google.com/docs/batch-api): it halves the price of work that can wait. The target is 24 hours, and a job still going after 48 hours expires with no results. With Batch, the example month is back to $150 if all of it can wait. Reports and overnight summaries usually can. A customer in a chat needs an answer now.

<figure class="mg" data-scene="batch"><img src="/blog/assets/media/gemini-api-pricing-2027/batch.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two trays sit on an office counter. A chat bubble reading answer now drops into the Standard tray, priced $1.50 in, $7.50 out. A stack of reports reading can wait slides into the Batch tray, priced $0.75 in, $3.75 out. A clock turns and the reports come out finished, tagged target: 24 hours. Tapping the scene plays it again."><figcaption>Gemini 3.8 Flash prices per 1M tokens since 1 January 2027. Google's pricing and batch pages, read 1 Jan 2027.</figcaption></figure>

Then try a cheaper model. Gemini 3.5 Flash-Lite costs a fifth of 3.8 Flash for input and a third for output. That only saves money if its answers are good enough, so run your own prompts through it first.

Gemini Helium and [Gemini 4 Hydrogen](/blog/gemini-4-hydrogen/) now cost the same as 3.8 Flash, and their cached input is half the price, but from 12 January they charge for cache writes. Run the same prompts on each and compare total tokens, because thinking is billed as output.

If you send long files, our guide to [Gemini API file slicing](/blog/gemini-api-file-slicing/) shows how to send only the pages you need. More price pages are in the [Guides hub](/blog/topics/guides/).

## If agents do your work too

[Munder Difflin](https://harnessmd.com/download?src=gemini-api-pricing-2027&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. It won't lower your product's API price, but its agents can help you find old model names in your code and redo the sums above.

## Sources

* Google, [Gemini Developer API pricing](https://aistudio.google.com/docs/pricing), read 1 Jan 2027
* Google, [Context caching](https://aistudio.google.com/docs/caching), read 1 Jan 2027
* Google, [Batch API](https://aistudio.google.com/docs/batch-api), read 1 Jan 2027
* Google, [Billing](https://aistudio.google.com/docs/billing), read 1 Jan 2027
* Google, [Gemini deprecations](https://aistudio.google.com/docs/deprecations), read 1 Jan 2027
* OpenAI, [API pricing](https://developers.openai.com/api/docs/pricing), read 1 Jan 2027

<link rel="stylesheet" href="/blog/assets/media/gemini-api-pricing-2027/motion.css"><script defer src="/blog/assets/media/gemini-api-pricing-2027/motion.js"></script>
