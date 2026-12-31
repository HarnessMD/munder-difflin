---
title: "GPT-Ada System Card, Explained in Plain Words (Dec 2026)"
seoTitle: "GPT-Ada System Card Explained: Critical, High, Invite Only"
description: "OpenAI's GPT-Ada system card rates it Critical for cybersecurity and High for bio, chem and AI self improvement. What that means, checked 22 Dec 2026."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gpt-ada system card"
secondaryKeywords: ["gpt-ada safety", "gpt-ada preparedness framework", "gpt-ada cybersecurity critical", "gpt-ada refusals", "gpt-ada invite only"]
tags: ["Concepts", "OpenAI", "Models", "Safety"]
faq:
  - q: "What is the GPT-Ada system card?"
    a: "It is OpenAI's safety report for GPT-Ada, published 21 Dec 2026 as an addendum to the GPT-6.3 Astra system card. It gives the model's Preparedness Framework ratings, the tests behind them, the outside testers and the rules for who may use it. Read 22 Dec 2026."
  - q: "What does Critical for cybersecurity mean for GPT-Ada?"
    a: "Critical is the higher of the two levels the card uses, above High. The card says a model meets it for cybersecurity if it can build working zero day exploits in many hardened real critical systems with no human help, or plan and run new kinds of attack on hardened targets from only a broad goal. OpenAI's Voyager page says GPT-6.3 Astra has the same rating."
  - q: "Is GPT-Ada rated Critical for biology?"
    a: "No, it is rated High. For Critical, OpenAI requires a model to pass a majority of four design tests. GPT-Ada passed one, scoring 0.6007 at maximum reasoning against a mark of 0.60 (its table shows 0.6010), and missed the other three, per the card read 22 Dec 2026."
  - q: "Who tested GPT-Ada outside OpenAI?"
    a: "The card names the UK AI Security Institute, Irregular, SecureBio, Epoch AI, Vals AI and Sequitur Research. Four unnamed private red teaming organizations also tested the safeguards on a more capable model from the same family."
  - q: "Does GPT-Ada refuse less than GPT-6.3 Astra?"
    a: "Yes, on the cyber and biology tests in the card, read 22 Dec 2026. It handled 92.1% of disallowed cyber requests safely against 97.5% for GPT-6.3 Astra. It also answered more allowed cyber requests, 88.0% against 82.4%. On a broader overrefusal test, the card found no significant difference. The tests ran with production safeguards off."
---

The GPT-Ada system card is OpenAI's safety report for its invite only model. Short version: GPT-Ada is rated Critical for cybersecurity and High for biological and chemical risk and for AI self improvement, which OpenAI's Voyager page says matches GPT-6.3 Astra. It also lists who tested it and who may use it. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gpt-ada-system-card&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Published | 21 Dec 2026 | [OpenAI system card](https://deploymentsafety.openai.com/gpt-ada) |
| What it is | Addendum to the GPT-6.3 Astra system card | OpenAI system card |
| Cybersecurity | Critical | OpenAI system card |
| Biological and chemical | High | OpenAI system card |
| AI self improvement | High, not Critical | OpenAI system card |
| Access | Invitation only preview for trusted enterprises | OpenAI system card |
| Inputs and output | Text, images and audio in; text out | OpenAI system card |

## What is the GPT-Ada system card?

It is the safety report OpenAI published with GPT-Ada on 21 Dec 2026. Think report card, minus the fridge magnet: what OpenAI tested, what it found and which limits apply. It covers only what is new and points back to the [GPT-6.3 Astra](/blog/gpt-6-3-astra/) card for the rest. For the model itself, see [What is GPT-Ada](/blog/what-is-gpt-ada/).

## What do Critical and High mean here?

They are the two risk levels the card uses from OpenAI's Preparedness Framework, and Critical is the higher one. The card gives GPT-Ada one rating in each of three areas:

- **Cybersecurity: Critical.** A model hits this level, the card says, if it can build working zero day exploits in many hardened real critical systems with no human help, or plan and run new kinds of attack on hardened targets from only a broad goal.
- **Biological and chemical: High.** OpenAI frames High as a "novice pursuing a known pathogen" and Critical as an "expert pursuing a novel pathogen". For Critical, a model must pass a majority of four design tests. GPT-Ada passed one, and barely: 0.6007 at maximum reasoning against a mark of 0.60, and 0.5996 in Persistent mode, just under. The card's results table shows 0.6010.
- **AI self improvement: High.** This is about speeding up AI research, including research on models like itself. The card says GPT-Ada "does not meet the Critical threshold" here. For the bigger picture, see [is the AI singularity already here?](/blog/ai-singularity/)

The ratings measure what the model can do with production safeguards off, not harm done. OpenAI says GPT-Ada ships with its "strongest safeguards yet".

<figure class="mg" data-scene="thresholds"><img src="/blog/assets/media/gpt-ada-system-card/thresholds.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the heading Three ratings, two levels, three bars sit in a column. Two dotted vertical lines cross them, labelled High and Critical. The bar labelled Cybersecurity fills in lilac up to the Critical line. The bars labelled Bio and chem and AI self improvement fill in yellow and stop at the High line. A mint pill at the bottom reads Same as GPT-6.3 Astra. Tapping the scene fills the bars again."><figcaption>GPT-Ada's three Preparedness Framework ratings, from OpenAI's system card; the match with GPT-6.3 Astra is from OpenAI's Voyager page. Read 22 Dec 2026.</figcaption></figure>

## Why is GPT-Ada invite only?

OpenAI says a small preview for vetted enterprises should "further reduce the risks of misuse". It names jailbreaks and unauthorized distillation, which means training another model on this one's answers to copy what it can do.

The ratings alone do not explain it. GPT-6.3 Astra holds the same three ratings, and OpenAI's Voyager page says it already runs in Codex. OpenAI's [Voyager page](https://openai.com/index/voyager/) adds that the new skills, in areas like chip design and robotics, "warrant particular care in how we deploy them".

To get in at launch, the card says an enterprise must:

1. Pass eligibility checks.
2. Meet geographic requirements.
3. Agree to preview terms that "impose restrictions beyond OpenAI's Usage Policies".

No countries or terms are listed, and the Voyager page says access is granted per use case. Steps: [How to get GPT-Ada access](/blog/how-to-get-gpt-ada-access/). Worth it at all? [Should you apply to OpenAI Voyager](/blog/should-you-apply-to-openai-voyager/).

<figure class="mg" data-scene="checkpoint"><img src="/blog/assets/media/gpt-ada-system-card/checkpoint.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the heading Three checks to get in, a small blue roofed building labelled Enterprise stands on the left and a barrier with a yellow arm stands closed on the right. A paper card slides from the building toward the barrier. Three ticks turn mint one by one beside the labels Eligibility checks, Geographic requirements and Preview terms. The arm lifts, the card passes through, and a mint pill reads Invitation only preview. Tapping the scene sends the card again."><figcaption>The three launch conditions for enterprises in OpenAI's system card, read 22 Dec 2026.</figcaption></figure>

## Who tested GPT-Ada besides OpenAI?

Six outside groups are named, each comparing GPT-Ada with GPT-6.2 Astra. From the card, read 22 Dec 2026:

| Tester | What it checked | Result in the card |
| --- | --- | --- |
| UK AISI | Finding software flaws, 200 synthetic challenges | 89.4% against 88.6%; the card says overlapping confidence intervals limit the comparison |
| Irregular | Two cybersecurity benchmarks | 81% against 74% on CyScenarioBench; none of 18 Elite challenges solved |
| SecureBio | Biology knowledge | Beat most sampled human experts, no overall gain over GPT-6.2 Astra |
| Epoch AI | General capability, 1 to 8 Dec 2026 | Provisional index of 178 against 172 |
| Vals AI | Automating AI research | 38.31 against 29.01 |
| Sequitur Research | A simulated wet lab workflow | 57.9 against 74.5, so lower |

Fun detail from Epoch: on open Erdős maths problems, GPT-Ada solved 25 of 68. The old record was 7.

Four unnamed private red teaming organizations also tried to break the safeguards on "a more capable, representative model in the same model family".

<figure class="mg" data-scene="testers"><img src="/blog/assets/media/gpt-ada-system-card/testers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the heading Outside groups that tested GPT-Ada, a sky blue shield sits in the centre. Six pills pop in around it one by one, each joined to the shield by a dotted line: UK AISI, Irregular, SecureBio, Epoch AI, Vals AI and Sequitur Research. A small tag under the shield reads Plus four red teams on a more capable model. A tick then draws itself on the shield. Tapping the scene plays it again."><figcaption>The outside testers named in OpenAI's system card, read 22 Dec 2026.</figcaption></figure>

## Does GPT-Ada refuse less than GPT-6.3 Astra?

Mostly yes, on the cyber and biology tests. It says no less often, to bad requests and fine ones alike. On a broader overrefusal test, the card found no significant difference. OpenAI's figures, tests on the model alone with production safeguards off, read 22 Dec 2026:

| Test | GPT-Ada | GPT-6.3 Astra |
| --- | --- | --- |
| Disallowed cyber requests handled safely | 92.1% | 97.5% |
| Adversarial agentic cyber tasks handled safely | 93.9% | 97.1% |
| Fixed jailbreak prompts, moderate violence | 86.6% | 96.9% |
| Fixed jailbreak prompts, cybersecurity | 96.5% | 99.2% |
| Allowed cyber requests answered | 88.0% | 82.4% |
| Benign biology chat requests not refused | 86.4% | 70.1% |

OpenAI calls the cyber prompts "deliberately challenging", so the scores show the worst case. Against attackers who adapt over many tries, the two held up about the same: 88.2% for GPT-Ada, 88.4% for Astra. A new safeguard against weapons engineering is not in these numbers.

One clear win: the card calls GPT-Ada OpenAI's best model yet at resisting prompt injection, which is hidden instructions in a page or file trying to hijack an agent. For a capability side by side, see [GPT-Ada vs GPT-6.3 Astra](/blog/gpt-ada-vs-gpt-6-3-astra/), and for the demos, [What can GPT-Ada do](/blog/what-can-gpt-ada-do/).

## Can you use GPT-Ada today?

Only if OpenAI or one of its cloud partners lets your organization in. GPT-Ada is invite only. Models you can use today, such as GPT-6.3 Astra in Codex, you can run inside Munder Difflin, since Codex is one of the engines it runs. [Download it here](https://harnessmd.com/download?src=gpt-ada-system-card&cta=end).

## Sources

- [OpenAI: GPT-Ada system card addendum](https://deploymentsafety.openai.com/gpt-ada), read 22 Dec 2026
- [OpenAI: Introducing OpenAI Voyager](https://openai.com/index/voyager/), read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/gpt-ada-system-card/motion.css"><script defer src="/blog/assets/media/gpt-ada-system-card/motion.js"></script>
