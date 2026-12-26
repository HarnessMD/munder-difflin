---
title: "Claude Opus 5.6 safeguards: what gets redirected, and to which model"
seoTitle: "Claude Opus 5.6 Safeguards: Classifiers, Redirects, Trigger Rates"
description: "Claude Opus 5.6 safeguards in Anthropic's own words: which requests get redirected to an older model, why the release was held back, and trigger rates."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude opus 5.6 safeguards"
secondaryKeywords: ["opus 5.6 classifier", "opus 5.6 redirected to opus 5", "claude cb-2 threshold", "opus 5.6 cryptography classifier", "opus 5.6 pretraining classifier"]
tags: ["Concepts", "Models", "Security"]
faq:
  - q: "What happens when an Opus 5.6 safeguard triggers?"
    a: "Anthropic's launch post of 21 Dec 2026 says that in most cases 'a classifier (an automated screening system) will redirect a potentially harmful query to a less capable model and notify the user'. In the Claude apps this is automatic; API developers can enable it."
  - q: "Which model answers a blocked biology request on Opus 5.6?"
    a: "Opus 5. The launch post says 'Biology requests blocked on Opus 5.6 will be redirected to Opus 5.' Blocked Sonnet 5.6 biology requests go to Sonnet 5.5."
  - q: "Why did Anthropic hold back Claude Opus 5.6?"
    a: "To strengthen its safeguards first. The launch post says 'we held back the general release of Opus 5.6 to strengthen some of these protections in light of its capabilities'."
  - q: "How often do the Opus 5.6 safeguards trigger?"
    a: "Anthropic's testing in December 2026 puts cybersecurity and biology at under 0.5% of sessions each, and cryptanalysis, LLM pretraining research and harmful images at under 0.1% each, measured across Claude and Claude Code sessions."
  - q: "Does Sonnet 5.6 have the same safeguards as Opus 5.6?"
    a: "Mostly. It gets the biology, cryptography, cybersecurity and image classifiers. Anthropic says Sonnet 5.6 'does not have' the LLM pretraining classifier. However, Anthropic says both models are 'trained in ways that limit what they know about pretraining research, AI architectures, and writing kernels'."
---

Claude Opus 5.6 ships with classifiers that, in Anthropic's words, "will redirect a potentially harmful query to a less capable model and notify the user." They cover biology, cybersecurity, cryptography and LLM pretraining research, plus an image classifier in the apps. Anthropic held back the general release of Opus 5.6 to strengthen some of them. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-safeguards&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Quotes are from Anthropic's [launch post](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) of 21 Dec 2026, read 22 Dec 2026, because press reports disagree. For the model itself, see our [Claude Opus 5.6 overview](/blog/claude-opus-5-6/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Areas covered | Biology, cybersecurity, LLM pretraining, cryptography | Launch post |
| Biology, Opus 5.6 | "redirected to Opus 5" | Launch post |
| Biology, Sonnet 5.6 | "redirected to Sonnet 5.5" | Launch post |
| Cryptography | "redirect some queries to Opus 5.5 and Sonnet 5.5, respectively" | Launch post |
| LLM pretraining | Opus 5.6 only, "reroute the request to Opus 5.5" | Launch post |
| Harmful images | "does not redirect to a different model" | Launch post |
| API fallback models | `claude-opus-5-5`, `claude-opus-5`, `claude-opus-4-8` | [Migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) |

## What do the Opus 5.6 safeguards do?

They screen requests in a few high risk areas and usually hand a flagged one to an earlier model. Anthropic's words: "our safety mechanisms block certain categories of activity."

The redirect and notice "happens automatically in our apps and can be enabled by developers using our API". The scope: "These safeguards cover biology, cybersecurity, a narrow slice of AI research (LLM pretraining, not everyday coding or machine learning), and cryptography". If one of your own chats stopped or changed model, see [why Claude Opus 5.6 stops and what to do](/blog/claude-opus-5-6-keeps-stopping/). If a file came back with edits you didn't ask for, see [how to catch Claude changing your data](/blog/claude-changing-your-data/).

<figure class="mg" data-scene="redirect"><img src="/blog/assets/media/claude-opus-5-6-safeguards/redirect.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A request card slides toward a box that reads Opus 5.6. A small gate that reads classifier drops in front of the box, and the card follows a curved arrow down to a second box that reads earlier model. A tag pops up beside it that reads notify the user. Tapping the scene plays it again."><figcaption>In most cases a classifier redirects a flagged query to a less capable model and notifies the user. Anthropic launch post, 21 Dec 2026.</figcaption></figure>

## Which model gets a redirected request?

It depends on the topic and the model you asked.

* **Biology:** "Biology requests blocked on Opus 5.6 will be redirected to Opus 5." And: "Requests blocked on Sonnet 5.6 will be redirected to Sonnet 5.5."
* **Cryptography and advanced mathematics:** Anthropic has "implemented classifiers on Opus 5.6 and Sonnet 5.6 that will redirect some queries to Opus 5.5 and Sonnet 5.5, respectively. They will trigger for most research on cryptography, number theory, complexity theory, and quantum algorithms, and some research in adjacent fields like algebraic geometry and combinatorics."
* **LLM pretraining research:** "Opus 5.6's classifier will trigger on work involving pretraining data, tokenizers, architectures, optimizers, and scaling" and will "reroute the request to Opus 5.5 instead." Anthropic adds that "Sonnet 5.6, which is less capable at AI research, does not have this classifier."
* **Cybersecurity:** "We've therefore applied the same classifiers as we did to previous models (including Opus 5.5 and Sonnet 5.5), designed to prevent them from engaging in tasks like writing software exploits."
* **Images:** Anthropic launched both models with "a classifier in our apps that blocks images that include adult content, nonconsensual intimate imagery, and images that sexualize children. When a block occurs, this classifier does not redirect to a different model."

For background on Anthropic's earlier cryptography research, see our page on its [lattice cryptography papers](/blog/anthropic-lattice-cryptography-ml-kem/).

<figure class="mg" data-scene="routes"><img src="/blog/assets/media/claude-opus-5-6-safeguards/routes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Four labelled lanes run from a box that reads Opus 5.6. One by one an arrow runs down each lane to its end card: biology to Opus 5, cryptography to Opus 5.5, LLM pretraining to Opus 5.5, and images to a card that reads blocked, no redirect. Tapping the scene plays it again."><figcaption>Where Opus 5.6 sends a blocked request, by area. Anthropic launch post, 21 Dec 2026.</figcaption></figure>

## Why did Anthropic hold back Opus 5.6?

It wanted stronger biology protections first. Anthropic says that this fall it "concluded that the coverage of these safeguards needed to improve even further before we could release Claude Opus 5.6". The post also covers a Responsible Scaling Policy threshold called CB-2, which "applies when a model without safeguards could provide the scarce expertise a well-resourced team would need to build a novel chemical or biological weapon." Anthropic's verdict: "We have now determined that, without safeguards, Opus 5.6 meets this threshold." And on the smaller model: "Sonnet 5.6 does not meet the CB-2 threshold, but it is capable enough in biology that we are applying the same safeguards to a Sonnet model for the first time." The full reasoning is in the [system card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card).

This is a different delay from the one in our piece on [why Anthropic delayed its next model](/blog/why-anthropic-delayed-its-next-model/), which was about a pretraining run.

## How often do the safeguards trigger?

Rarely, in Anthropic's December 2026 testing: under 0.5% of sessions for cybersecurity and biology, and under 0.1% for the other three. These figures come from the post's safeguards graphic, titled "Safeguard trigger rates in testing, December 2026".

| Area | Sessions affected | What is flagged | What "should work as usual" |
| --- | --- | --- | --- |
| Cybersecurity | under 0.5% | "most cybersecurity work, like malware analysis, red teaming, reverse engineering, and penetration testing, is flagged" | "secure software development" |
| Biology | under 0.5% | "some advanced biology research, such as virology, toxicology, and molecular design, is flagged" | "everyday biology, medicine, and health questions" |
| Cryptanalysis | under 0.1% | "most research in cryptography, number theory, complexity theory, and quantum algorithms, and some in fields like algebraic geometry and combinatorics, is flagged" | "math coursework, applied math, and routine cryptography engineering" |
| LLM pretraining research | under 0.1% | "work on data, architectures, and optimizers (Opus 5.6 only), and kernel development for certain nonstandard chips, is flagged" | "everyday coding, AI, and machine learning work" |
| Harmful images | under 0.1% | "adult content, sexual content involving minors, and intimate images made without consent are not allowed" | "everyday image creation and editing" |

The graphic adds: "Measured across Claude and Claude Code sessions; rates may vary for specialized products." Mistakes will happen. On biology, Anthropic says "Blocks for both models will include some seemingly unrelated work while we work to reduce false positives". Its safeguards graphic adds that "Everyday work and scientific research can sometimes be flagged by mistake," and asks you to report it "so we can keep improving."

<figure class="mg" data-scene="rates"><img src="/blog/assets/media/claude-opus-5-6-safeguards/rates.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Five short bars grow from a left axis. Cybersecurity and biology stop at a line that reads under 0.5%. Cryptanalysis, LLM pretraining and harmful images stop at a lower line that reads under 0.1%. A caption under them reads sessions affected in testing, December 2026. Tapping the scene plays it again."><figcaption>Safeguard trigger rates in testing, December 2026, measured across Claude and Claude Code sessions. Anthropic launch post.</figcaption></figure>

## What does this mean if you build on the API?

Your code should expect refusals. The [migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) says a declined response has `stop_reason: "refusal"`, with a category in `stop_details.category`. It names the permitted fallback models as `claude-opus-5-5`, `claude-opus-5` and `claude-opus-4-8`. Our [migration guide for Opus 5.6](/blog/claude-opus-5-6-migration-guide/) covers the code changes.

On alignment, the post says both models "matched or improved on our recent models on most measures of misaligned behavior." Opus 5.6 was also tested by outside evaluators, including the UK AI Security Institute and METR.

## Running agents with this in mind

A redirect changes which model answers, so keep an eye on where your agents send sensitive work. [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-safeguards&cta=end) runs engines such as Claude Code, Codex and Gemini CLI on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* Anthropic, [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), 21 Dec 2026
* Anthropic, [Claude Opus 5.6 migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide), read 22 Dec 2026
* Anthropic, [Claude Opus 5.6 and Sonnet 5.6 system card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card), linked, not quoted

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-safeguards/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-safeguards/motion.js"></script>
