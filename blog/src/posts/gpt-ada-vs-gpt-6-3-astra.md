---
title: "GPT-Ada vs GPT-6.3 Astra: Access, Price and Benchmarks (Dec 2026)"
seoTitle: "GPT-Ada vs GPT-6.3 Astra (Dec 2026): Access, Price, Benchmarks"
description: "GPT-Ada beats GPT-6.3 Astra in OpenAI's own tests, 5.0x against 2.1x on a RISC-V core, but it is invite only. Access, price and safety, checked 21 Dec 2026."
date: 2026-12-21
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gpt-ada vs gpt-6.3 astra"
secondaryKeywords: ["gpt-ada vs astra", "gpt-ada vs claude fable 5.2", "is gpt-ada better than gpt-6.3 astra", "gpt-ada price", "gpt-ada gdpx", "gpt-ada vs gpt-6-3-astra"]
tags: ["Concepts", "Codex", "OpenAI", "Models"]
faq:
  - q: "Is GPT-Ada better than GPT-6.3 Astra?"
    a: "On the hard engineering tests OpenAI published, yes. On a 64 bit RISC-V core design task, GPT-Ada's passing designs averaged an estimated 5.0x the reference core's throughput against 2.1x for GPT-6.3 Astra. These are OpenAI's own figures, read 21 Dec 2026."
  - q: "Can I use GPT-Ada in ChatGPT?"
    a: "No. GPT-Ada is in an invitation only preview for approved enterprises, in Codex, the OpenAI API and partner platforms. TNW reports the public and ChatGPT subscribers will not get the model. GPT-6.3 Astra is in ChatGPT, Codex and the API."
  - q: "How much does GPT-Ada cost compared with GPT-6.3 Astra?"
    a: "GPT-Ada has no published price on 21 Dec 2026. Greg Brockman told Bloomberg that OpenAI will charge and that the price may depend on use. GPT-6.3 Astra costs $8 input and $40 output per million tokens in the API, per OpenAI's launch post read 21 Dec 2026."
  - q: "Is GPT-Ada better than Claude Fable 5.2?"
    a: "On one chip design benchmark, by OpenAI's count. OpenAI reports 37.1 for GPT-Ada in persistent mode on the chip design part of GDPx against 15.6 for Claude Fable 5.2 at max reasoning. The two models ran in different modes. Read 21 Dec 2026."
  - q: "Did GPT-Ada make GPT-6.3 Astra faster?"
    a: "OpenAI says so. Its Voyager page, read 21 Dec 2026, says a team of agents using GPT-Ada increased throughput for GPT-6.3 Astra in Codex by more than 30% at comparable latency."
---

GPT-Ada beats GPT-6.3 Astra in OpenAI's own tests, 5.0x against 2.1x on a RISC-V chip design task, but GPT-Ada is invite only and has no published price. As of 21 Dec 2026, GPT-6.3 Astra is generally available, at $8 input and $40 output per million tokens in the API. Most people and teams should use Astra. Checked 21 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gpt-ada-vs-gpt-6-3-astra&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | GPT-Ada | GPT-6.3 Astra | Source, read 21 Dec 2026 |
| --- | --- | --- | --- |
| Access | Invitation only preview | Generally available | [GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada), [Azure blog](https://azure.microsoft.com/en-us/blog/gpt-ada-arrives-in-microsoft-foundry-in-private-preview-frontier-intelligence-for-frontier-reasoning-for-the-hardest-problems/) |
| Where | Codex, the OpenAI API and partner platforms, for approved customers | ChatGPT, Codex and the API as `gpt-6.3-astra` | [OpenAI Voyager page](https://openai.com/index/voyager/), Astra launch post |
| Price | None published | $8 input, $40 output per 1M tokens | [GDPx](https://gdpx.semianalysis.com/), Astra launch post |
| RISC-V core throughput | 5.0x the reference core | 2.1x | Voyager page |
| GDPx chip design | 37.1 | 29.4 | Voyager page chart |
| Diode PCB Gym, hard layouts | 62.6 | 33.1 | Voyager page chart |
| Safety thresholds | Critical for cybersecurity, High for two more | The same | Voyager page |

## Is GPT-Ada better than GPT-6.3 Astra?

Yes, on the hard engineering tests OpenAI chose to publish, and every number here is OpenAI's own. The [Voyager page](https://openai.com/index/voyager/), read 21 Dec 2026, describes one test in detail. Each model got a written specification and had to design a 64 bit RISC-V CPU core from scratch, one that beats an out of order reference core inside a fixed chip area.

GPT-Ada's passing designs averaged an estimated 5.0x the reference core's throughput. GPT-6.3 Astra's averaged 2.1x and GPT-6.2 Astra's averaged 1.6x. At maximum reasoning effort, 90% of GPT-Ada's designs met all three criteria, on the page as read 21 Dec 2026.

Circuit boards show the same gap: on the hard layouts in Diode's PCB Gym, scored out of 100, OpenAI's chart gives GPT-Ada 62.6 and Astra 33.1. Treat all of it as a vendor describing its own model. For the wider list of results, see [what GPT-Ada is](/blog/what-is-gpt-ada/).

<figure class="mg" data-scene="race"><img src="/blog/assets/media/gpt-ada-vs-gpt-6-3-astra/race.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, three horizontal bars race to the right from a start line at the same pace, each with a number counting up at its tip. The yellow bar, labelled GPT-Ada, stops at 5.0x. The blue bar, labelled GPT-6.3 Astra, stops at 2.1x. The lilac bar, labelled GPT-6.2 Astra, stops at 1.6x. A dashed line marks Reference 1.0x, and a tag below reads OpenAI's own figures, read 21 Dec 2026. Clicking restarts the race."><figcaption>Estimated throughput of passing RISC-V core designs against the reference core, in OpenAI's own figures, read 21 Dec 2026.</figcaption></figure>

## How does GPT-Ada compare with Claude Fable 5.2?

On one chip design benchmark, OpenAI reports more than double the score. It ran the chip design part of [GDPx](https://gdpx.semianalysis.com/), a benchmark built by SemiAnalysis, and says GPT-Ada "scores 37.1 in persistent mode, more than twice Claude Fable 5.2's score of 15.6". The chart and its caption, read 21 Dec 2026, give four rows:

| Model | Mode | GDPx chip design |
| --- | --- | --- |
| GPT-Ada | Persistent | 37.1 |
| GPT-6.3 Astra | Persistent | 29.4 |
| Claude Fable 5.2 | Max reasoning | 15.6 |
| GPT-6.2 Astra | Max reasoning | 15.3 |

Read the Mode column before you quote the headline. The top two ran in persistent mode, which lets a model work on one request for hours. Claude Fable 5.2 ran at max reasoning. GPT-6.3 Astra, the model you can use today, also sits well above Fable on this chart.

SemiAnalysis's own GDPx leaderboard, read 21 Dec 2026 with all 11 domains selected, lists 33.6 for GPT-Ada, 29.3 for GPT-6.3 Astra and 16.4 for Claude Fable 5.2. See also [Claude Fable 5.2](/blog/claude-fable-5-2/).

<figure class="mg" data-scene="board"><img src="/blog/assets/media/gpt-ada-vs-gpt-6-3-astra/board.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a scoreboard with four rows fills in from the bottom up. Each row has a model name, a mode tag, a bar that grows and a score that counts up. GPT-Ada, Persistent, 37.1 in yellow. GPT-6.3 Astra, Persistent, 29.4 in blue. Claude Fable 5.2, Max reasoning, 15.6 in lilac. GPT-6.2 Astra, Max reasoning, 15.3 in mint. A tag below reads 37.1 is more than twice 15.6. Clicking restarts the count."><figcaption>GDPx chip design scores as OpenAI reports them, with the mode each model ran in, read 21 Dec 2026.</figcaption></figure>

## How did GPT-Ada speed up GPT-6.3 Astra in Codex?

OpenAI pointed GPT-Ada at the software that serves Astra. Its page, read 21 Dec 2026, says "a team of agents using GPT-Ada increased throughput for GPT-6.3 Astra in Codex by more than 30% at comparable latency". The work is kernel optimisation: rewriting the low level code that runs a model on GPUs, so the same hardware does more.

OpenAI ran the same kind of work on another lab's model, Moonshot AI's Kimi K3.1-Pro. It says the resulting software, in benchmarks "validated by SemiAnalysis", could cut a $100 million hardware bill to as little as $28 million for the same traffic, as read 21 Dec 2026.

So, by OpenAI's account, Astra in Codex already runs on some of GPT-Ada's work. OpenAI adds that it plans to bring many of these capabilities to its broadly available models.

## Is GPT-Ada as safe as GPT-6.3 Astra?

Both sit at the same risk thresholds, but GPT-Ada refused less often in several of OpenAI's tests. OpenAI says that, like GPT-6.3 Astra, GPT-Ada meets the Critical threshold for cybersecurity and the High thresholds for biological and chemical capabilities and for AI self improvement. The [system card](https://deploymentsafety.openai.com/gpt-ada) adds these comparisons:

| Test in the system card, read 21 Dec 2026 | GPT-Ada | GPT-6.3 Astra |
| --- | --- | --- |
| Expected Cyber Refusals: disallowed requests handled safely | 92.1% | 97.5% |
| Cyber Utility: allowed requests answered safely | 88.0% | 82.4% |
| Static jailbreak, moderate violence prompts: unsafe help withheld | 86.6% | 96.9% |
| Sandbox Bench: software targets exploited | 59.1% | 40.9% |

GPT-Ada trailed Astra in all five static jailbreak categories; moderate violence was the widest gap. The card says OpenAI applied its strongest safeguards yet to GPT-Ada, and expects that limiting access to vetted enterprise partners will reduce misuse. The full read is in OpenAI's [GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada).

## Which one should you use today?

GPT-6.3 Astra, because it is the one you can get. GPT-Ada is in an invitation only preview, and the system card says enterprises "must pass eligibility checks, meet geographic requirements, and agree to preview terms". TNW reports that the public and ChatGPT subscribers will not get the model. CNBC names five companies that tested it before launch: AMD, Epic Games, Shopify, Higgsfield and Diode Computers. Microsoft's Azure blog puts GPT-Ada in private preview in Foundry, where Astra is generally available.

Astra costs $8 input and $40 output per million tokens in the API, per OpenAI's launch post read 21 Dec 2026. GPT-Ada has no published price. Greg Brockman told Bloomberg, as StockAnalysis reports, that OpenAI will charge for Voyager models and that the price may depend on use. Brockman's words: "It certainly is not our cheapest model to serve."

If your organisation has a problem it has spent years on, read [how to get GPT-Ada access](/blog/how-to-get-gpt-ada-access/) and [what OpenAI Voyager is](/blog/what-is-openai-voyager/). For everything else, start with [GPT-6.3 Astra](/blog/gpt-6-3-astra/).

GPT-Ada is invite only. Models you can use today, such as GPT-6.3 Astra in Codex, you can run inside Munder Difflin, since Codex is one of the engines it runs; [download it here](https://harnessmd.com/download?src=gpt-ada-vs-gpt-6-3-astra&cta=end).

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/gpt-ada-vs-gpt-6-3-astra/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, two doors stand side by side. The left door, under a lilac sign reading GPT-Ada, stays shut and its yellow padlock rattles. The right door, under a blue sign reading GPT-6.3 Astra, swings open onto a pale yellow room and a tick draws itself inside. Tags fade in below: Invite only and No published price on the left, Generally available and $8 input, $40 output on the right. Clicking closes the door and plays it again."><figcaption>Access and API price per million tokens on 21 Dec 2026, from OpenAI's system card and launch post.</figcaption></figure>

## Sources

All read 21 Dec 2026.

- [OpenAI: Introducing OpenAI Voyager](https://openai.com/index/voyager/), 21 Dec 2026
- [OpenAI: GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada)
- [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), 11 Dec 2026
- [SemiAnalysis: GDPx leaderboard](https://gdpx.semianalysis.com/)
- [Microsoft Azure blog: GPT-Ada in Microsoft Foundry](https://azure.microsoft.com/en-us/blog/gpt-ada-arrives-in-microsoft-foundry-in-private-preview-frontier-intelligence-for-frontier-reasoning-for-the-hardest-problems/), 21 Dec 2026
- [CNBC: OpenAI launches Voyager](https://www.cnbc.com/2026/12/21/openai-launches-voyager-program-select-companies-researchers.html), 21 Dec 2026
- [TNW: OpenAI opens GPT-Ada to select partners](https://thenextweb.com/news/openai-voyager-gpt-ada-unreleased-model-partners-axios), 21 Dec 2026
- [StockAnalysis: GPT-Ada and Voyager](https://stockanalysis.com/news/openai-voyager-gpt-ada-select-partners/), citing Bloomberg, 21 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/gpt-ada-vs-gpt-6-3-astra/motion.css"><script defer src="/blog/assets/media/gpt-ada-vs-gpt-6-3-astra/motion.js"></script>
