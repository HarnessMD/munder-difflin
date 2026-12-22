---
title: "What Is GPT-Ada? OpenAI's Invite Only Model, Explained (Dec 2026)"
seoTitle: "GPT-Ada (Dec 2026): What It Is, Benchmarks, Release Date, Access"
description: "GPT-Ada is OpenAI's invite only model, announced 21 Dec 2026 for approved Voyager partners. What it can do, who gets it and what is still unknown."
date: 2026-12-21
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gpt-ada"
secondaryKeywords: ["gpt ada", "gpt-ada benchmarks", "gpt-ada release date", "openai gpt-ada", "what is gpt-ada"]
tags: ["Concepts", "OpenAI", "Models", "Codex"]
faq:
  - q: "What is GPT-Ada?"
    a: "GPT-Ada is an OpenAI model announced on 21 Dec 2026. It is the first model in OpenAI's Voyager program and only approved companies and research organizations can use it. OpenAI named it after Ada Lovelace."
  - q: "What is the GPT-Ada release date?"
    a: "OpenAI announced GPT-Ada on Monday 21 Dec 2026, per CNBC. That is a launch for approved Voyager partners, not for the public. OpenAI says it plans to bring many of these capabilities to its broadly available models and gives no date."
  - q: "Can I use GPT-Ada in ChatGPT?"
    a: "No. TNW reports that the public and ChatGPT subscribers will not get the model. OpenAI says approved customers will use it in Codex, through the OpenAI API and through partner platforms, read 21 Dec 2026."
  - q: "How much does GPT-Ada cost?"
    a: "No price is published as of 21 Dec 2026. StockAnalysis, citing Bloomberg, reports that Greg Brockman said OpenAI will charge for Voyager models, that the price may depend on use and that it could include a share of revenue."
  - q: "What are the GPT-Ada benchmarks?"
    a: "In OpenAI's own figures, read 21 Dec 2026: 37.1 on the GDPx chip design benchmark in persistent mode against 15.6 for Claude Fable 5.2 at max reasoning, the highest score to date on the hardest problems in Diode's PCB Gym, and passing chip core designs that averaged an estimated 5.0x the throughput of a reference core."
---

GPT-Ada is a new OpenAI model that the public cannot use. OpenAI announced it on 21 Dec 2026 as the first model in its Voyager program, open only to approved companies and research organizations. It is named after Ada Lovelace. No price or context window is published. Checked 21 Dec 2026.

Update 22 Dec 2026: go deeper with [what GPT-Ada can do](/blog/what-can-gpt-ada-do/), seven demos from OpenAI, and the [GPT-Ada system card in plain words](/blog/gpt-ada-system-card/).

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-gpt-ada&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 21 Dec 2026 |
| --- | --- | --- |
| Announced | Monday 21 Dec 2026 | [CNBC](https://www.cnbc.com/2026/12/21/openai-launches-voyager-program-select-companies-researchers.html) |
| Who gets it | Approved companies and research organizations | [OpenAI Voyager page](https://openai.com/index/voyager/) |
| Where | Codex, the OpenAI API, partner platforms | OpenAI |
| In ChatGPT | No | [TNW](https://thenextweb.com/news/openai-voyager-gpt-ada-unreleased-model-partners-axios) |
| Microsoft Foundry | Private preview | [Azure blog](https://azure.microsoft.com/en-us/blog/gpt-ada-arrives-in-microsoft-foundry-in-private-preview-frontier-intelligence-for-frontier-reasoning-for-the-hardest-problems/) |
| Price | None published | [StockAnalysis](https://stockanalysis.com/news/openai-voyager-gpt-ada-select-partners/) |
| Context window, size | Not stated | OpenAI |

## What is GPT-Ada and why is it named after Ada Lovelace?

GPT-Ada is the first model OpenAI offers through [Voyager](/blog/what-is-openai-voyager/), its program for partner companies and research organizations. Microsoft calls it "a bigger model built for a harder class of problems".

On the name, the Voyager page says OpenAI chose Ada Lovelace, the mathematician "who imagined that a machine designed to do arithmetic could one day compose music".

TNW reports that [GPT-6.3 Astra](/blog/gpt-6-3-astra/) remains OpenAI's most capable public model. [GPT-Ada vs GPT-6.3 Astra](/blog/gpt-ada-vs-gpt-6-3-astra/) puts the two side by side.

## When did GPT-Ada launch and who can use it?

OpenAI announced GPT-Ada on Monday 21 Dec 2026, and only approved partners can use it. That is not a public release date. TNW reports that "The public and ChatGPT subscribers will not get the model."

OpenAI says customers "will be able to use it in Codex, through the OpenAI API, and through partner platforms", and that it grants access "on specific use cases based on the problems they want to solve". On Microsoft Foundry, the Azure blog says it is in private preview "for a select group of customers".

CNBC names five companies that tested it before launch: AMD, Epic Games, Shopify, Higgsfield AI and Diode Computers. To apply, see [How to Get GPT-Ada Access](/blog/how-to-get-gpt-ada-access/).

## What can GPT-Ada do in chip design?

It can design a working processor core from a written description, by OpenAI's account. Every figure in the next three sections is OpenAI's own, from its Voyager page, read 21 Dec 2026.

- **RISC-V core.** A core is the part of a processor that runs instructions. OpenAI gave GPT-Ada a written spec and asked for a 64 bit RISC-V core that beats a reference core. The designs that passed averaged an estimated 5.0x the reference core's throughput, against 2.1x for GPT-6.3 Astra and 1.6x for GPT-6.2 Astra. At maximum reasoning effort, 90% of designs met all three criteria.
- **GDPx.** This SemiAnalysis benchmark has a chip design portion that tests finding design flaws and improving performance within limits on power and area. GPT-Ada scored 37.1 against 15.6 for Claude Fable 5.2. The settings differ: GPT-Ada ran in persistent mode, Claude Fable 5.2 at max reasoning.

<figure class="mg" data-scene="chip"><img src="/blog/assets/media/what-is-gpt-ada/chip.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the line A chip core drawn from a written spec, a pale yellow sheet labelled Written spec sits on the left. An arrow points right to a chip outline that draws itself, grows pins and fills with a lilac core labelled RISC-V, captioned 64 bit core. Below, under the line Estimated throughput, reference core = 1x, three bars grow: a mint bar for GPT-Ada to 5.0x, a blue bar for GPT-6.3 Astra to 2.1x and a sky blue bar for GPT-6.2 Astra to 1.6x. Tapping the scene plays it again."><figcaption>Estimated throughput against the reference core, in OpenAI's own figures, read 21 Dec 2026.</figcaption></figure>

## How much could GPT-Ada cut a GPU bill?

By OpenAI's figures on 21 Dec 2026, from $100 million to as little as $28 million.

- **GPU kernel bill.** Kernels are the small programs that do the maths on a GPU. A team of GPT-Ada agents rewrote the kernels that run Moonshot AI's Kimi K3.1-Pro model on Nvidia GB300 NVL72 and AMD Instinct MI355X hardware. On 21 Dec 2026 OpenAI said this software "could cut a $100 million hardware bill to as little as $28 million for the same traffic, depending on the target generation speed". It says SemiAnalysis validated the benchmarks.
- **Codex throughput.** OpenAI says a team of GPT-Ada agents "increased throughput for GPT-6.3 Astra in Codex by more than 30% at comparable latency". In plain words, the same hardware answers more requests at about the same speed.

<figure class="mg" data-scene="bill"><img src="/blog/assets/media/what-is-gpt-ada/bill.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the line GPU kernels rewritten by GPT-Ada, a paper receipt titled Hardware bill lists seven line items above the amount $100 million. Five of the line items fade one by one and the amount changes to $28 million. Beside it, a yellow column inside a dashed outline labelled $100 million shrinks to a short mint block labelled $28 million. A soft lilac tag below reads Same traffic. Tapping the scene plays it again."><figcaption>A $100 million hardware bill cut to as little as $28 million, in OpenAI's own figures, read 21 Dec 2026.</figcaption></figure>

## What else did OpenAI show?

Four more results, two of them from a model OpenAI does not name.

- **Mazda drag.** Drag is the air resistance on a moving car. OpenAI says "a candidate model for Voyager identified a design that reduced CX-5 simulated drag by 9.3%". It does not say that candidate is GPT-Ada.
- **PCB Gym.** This Diode benchmark tests placing parts on a circuit board and routing the tracks between them. On its hardest problems GPT-Ada got "the highest score to date, more than double that of competitor frontier models".
- **ForecastBench.** This tests predicting real events. On 824 questions, a candidate Voyager model had 14.5% lower forecast error than the consensus of prediction markets and forecasting communities.
- **JavaScript engine.** One engineer on the Codex team used GPT-Ada agents to build a JavaScript engine in two days. It passed over 98% of the tests the engineer chose. OpenAI notes that "The final result includes work with several models."

<figure class="mg" data-scene="drag"><img src="/blog/assets/media/what-is-gpt-ada/drag.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the line Mazda CX-5, simulated drag, three blue dashed air lines flow from left to right over the outline of a car with sky blue windows. Behind the car, three ink arrows labelled Drag appear and then shorten slightly, leaving dashed marks at their first length. Below, a pale bar labelled Before stays full while a mint bar labelled After grows and then shrinks a little, and a mint tag reads 9.3% lower. Tapping the scene plays it again."><figcaption>CX-5 simulated drag, 9.3% lower with a candidate Voyager model, per OpenAI, read 21 Dec 2026.</figcaption></figure>

## What is not known about GPT-Ada?

Price, context window and model size are all unpublished as of 21 Dec 2026.

- **Price.** StockAnalysis, citing Bloomberg, reports that OpenAI President Greg Brockman said OpenAI will charge. The price may depend on use and could include a share of revenue. "It certainly is not our cheapest model to serve," Brockman said.
- **Context window and size.** The Voyager page gives no context window and no parameter count.
- **Public release.** OpenAI says it plans to bring "many of these capabilities" to its broadly available models. It gives no date.
- **Outside tests.** Every result above is reported by OpenAI itself.

## How safe is GPT-Ada?

OpenAI puts it at the same risk levels as GPT-6.3 Astra. The Voyager page says GPT-Ada meets the Critical threshold for cybersecurity, and the High thresholds for biological and chemical capabilities and for AI self improvement, under OpenAI's Preparedness Framework. OpenAI gives the new capabilities as a reason for the limited release: they "warrant particular care in how we deploy them". The full test results are in OpenAI's [system card](https://deploymentsafety.openai.com/gpt-ada).

## Can you try GPT-Ada today?

Not unless OpenAI or Microsoft approves your organization. GPT-Ada is invite only. Models you can use today, such as GPT-6.3 Astra in Codex, you can run inside Munder Difflin, since Codex is one of the engines it runs. [Download Munder Difflin](https://harnessmd.com/download?src=what-is-gpt-ada&cta=end).

## Sources

- [OpenAI: Introducing OpenAI Voyager](https://openai.com/index/voyager/), read 21 Dec 2026
- [OpenAI: GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada), read 21 Dec 2026
- [Azure blog: GPT-Ada in Microsoft Foundry](https://azure.microsoft.com/en-us/blog/gpt-ada-arrives-in-microsoft-foundry-in-private-preview-frontier-intelligence-for-frontier-reasoning-for-the-hardest-problems/), read 21 Dec 2026
- [CNBC on the Voyager launch](https://www.cnbc.com/2026/12/21/openai-launches-voyager-program-select-companies-researchers.html), read 21 Dec 2026
- [TNW on Voyager and GPT-Ada](https://thenextweb.com/news/openai-voyager-gpt-ada-unreleased-model-partners-axios), read 21 Dec 2026
- [StockAnalysis on Voyager, citing Bloomberg](https://stockanalysis.com/news/openai-voyager-gpt-ada-select-partners/), read 21 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-gpt-ada/motion.css"><script defer src="/blog/assets/media/what-is-gpt-ada/motion.js"></script>
