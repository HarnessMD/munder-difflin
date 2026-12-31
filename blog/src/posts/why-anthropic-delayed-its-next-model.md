---
title: "Why Anthropic Delayed Its Next Model: We Must Pace the Frontier"
seoTitle: "Why Anthropic Delayed Its Next Model by at Least Six Weeks"
description: "Anthropic delayed pretraining its next model by at least six weeks, from November to January, mainly to improve weight security and alignment, Amodei writes."
date: 2026-12-02
updated: 2026-12-28
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "anthropic delays next model"
secondaryKeywords: ["we must pace the frontier", "dario amodei essay", "anthropic pretraining delay", "next claude model delay", "anthropic six weeks delay", "anthropic waiting period"]
tags: ["Concepts", "Models", "Security", "Research"]
faq:
  - q: "Why did Anthropic delay its next model?"
    a: "Dario Amodei writes that Anthropic delayed pretraining its next model \"primarily in order to give us time to improve the security guarding its model weights and the quality of its alignment.\" He adds that the delay \"was not due to any safety or security incidents or a credible concern that such an incident had occurred\"."
  - q: "How long is the delay?"
    a: "The essay says \"by at least six weeks, from November to January\". It adds: \"We will extend the delay if we are not satisfied with our safety and security progress by January.\""
  - q: "Does the delay change the Claude models I use now?"
    a: "No source we read says so. The delay is to the next model's pretraining, and the essay names no current Claude model. Separately, it says Anthropic \"recently paused the general release of new frontier models (pushing back some model launches) until we can improve our misuse classifiers\"."
  - q: "What is We Must Pace the Frontier?"
    a: "Two essays by Dario Amodei. Part 1, dated September 2026, says \"We must slow the pace at which we improve the capabilities of AI models.\" Part 2, dated November 2026, outlines five principles for frontier AI legislation and the steps Anthropic says it has taken toward them."
  - q: "What is Anthropic's 14 day experiment?"
    a: "Its own version of a waiting period, which the essay calls an experiment: \"For the first 14 days after training each model that advances the frontier of capabilities, we will not apply that model to research aimed at improving the capabilities of future AI models\". Anthropic published the results of the first one on 21 Dec 2026."
---

Anthropic delayed pretraining its next model "by at least six weeks, from November to January", Dario Amodei writes in [We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2). The main reason: to improve "the security guarding its model weights and the quality of its alignment". He says no safety or security incident caused it. Checked 2 Dec 2026.

Updated 27 Dec 2026 with the results of Anthropic's first 14 day wait, below. Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on 21 Dec 2026. Our pages cover [the Opus 5.6 safeguards](/blog/claude-opus-5-6-safeguards/), [what Claude Sonnet 5.6 is](/blog/claude-sonnet-5-6/) and [Opus 5.6 for knowledge work](/blog/claude-opus-5-6-for-knowledge-work/).

Who said what: Dario Amodei, who writes as Anthropic's CEO, published the essay on his own site, dated November 2026. Quotes below are the essay's unless marked.

## What did Anthropic announce?

Anthropic pushed back its next model's pretraining. In the essay's words: "We recently decided that, to train the next generation of models, we would require a higher standard of alignment and security than we had at that time. We therefore delayed the pretraining of our next model by at least six weeks, from November to January". It adds: "We will extend the delay if we are not satisfied with our safety and security progress by January."

"A six-week delay is very substantial", the essay says, "in a race where US frontier AI companies are rarely more than a few months apart". A footnote says Anthropic has not paused "smaller-scale internal R&D, which will allow us to make up some (but far from all) of the delay."

<figure class="mg" data-scene="speedbump"><img src="/blog/assets/media/why-anthropic-delayed-its-next-model/speedbump.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky road runs from a soft white sign that reads November to a mint sign that reads January. A yellow speed bump across the middle of the road reads six weeks. A blue ball rolls along the road, slows right down at the bump, then rolls on to January. Tap the bump to roll the ball again."><figcaption>Anthropic delayed pretraining its next model "by at least six weeks, from November to January". Amodei essay, November 2026.</figcaption></figure>

## Why does Anthropic say it delayed?

To meet "a higher standard of alignment and security", the essay says, and not because something went wrong. The delay "was not due to any safety or security incidents or a credible concern that such an incident had occurred"; "we undertook it proactively, to hold ourselves to a higher standard of safety."

What the delay buys time for, in the essay's words:

- **People.** In recent months Anthropic "moved dozens of technical employees, primarily from RL, pretraining, and inference (the key capability teams)" to alignment, security, monitoring and safeguards projects "for the indefinite future", and is "now moving over 100 more." Staff move from capability teams to safety work.
- **Restricted clusters.** "We have set up highly restricted computing clusters", which "are designed to make model weights much harder to steal." Tighter locks on the model.
- **Security fixes.** "We have found and fixed over 18,000 security issues in Anthropic's internal systems." Holes found and closed.
- **Own software.** "We are currently working to replace as many third-party dependencies as we can with internally built software". Less outside code to trust.
- **Cleaner training data.** "We have a rapidly growing effort dedicated to cleaning up our RL environments and pretraining data to improve the resulting models' alignment." Better inputs for better behaviour.
- **Checks before new methods.** "We have started efforts to make alignment and monitorability safety assessments of every new significant algorithmic advance before including it in model training." Each new training method gets a safety check first.

<figure class="mg" data-scene="padlock"><img src="/blog/assets/media/why-anthropic-delayed-its-next-model/padlock.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white padlock hangs open on a lilac box labelled model weights. A blue key turns in the lock once, then a second time, and the padlock clicks shut. A yellow tag beside the box reads alignment and gets a mint tick. Tap the padlock to open it and watch the key check it twice again."><figcaption>The delay gives time to improve "the security guarding its model weights and the quality of its alignment". Amodei essay, November 2026.</figcaption></figure>

## What does "pace the frontier" ask of other labs and governments?

Laws that bind every frontier lab, the essay says. It offers "an early outline of possible frontier AI legislation focused on five principles: risk assessment requirements, testing and auditing, embedded evaluators, speed limits to prevent full recursive self-improvement, and pacing the frontier of AI." Why law: "But no one should trust self-regulation by large tech companies as a complete solution."

On pacing, he repeats his September suggestion that "legislation should moderate the rate at which AI capabilities advance across the industry", through "(a) limiting the amount of compute that can be used for AI capabilities R&D and (b) blocking the training or deployment of models that reach certain capability thresholds without corresponding improvements in safety and security." He is "currently more enthusiastic about (b)".

On speed limits, the essay backs a "waiting period", "set at perhaps 60 to 90 days initially", during which a frontier model with "significantly greater capabilities cannot be used to enhance the capabilities of future frontier AI models". An agency could lengthen it. Anthropic's own version, "as an experiment": "For the first 14 days after training each model that advances the frontier of capabilities, we will not apply that model to research aimed at improving the capabilities of future AI models".

<figure class="mg" data-scene="kitchentimer"><img src="/blog/assets/media/why-anthropic-delayed-its-next-model/kitchentimer.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac kitchen timer with a soft white dial reads 14 days, and its blue hand sweeps slowly round as the days count down. A sky tag under the timer reads waiting period. When the count ends, a mint light beside the timer switches on. Tap the timer to wind it back to 14 days and start the count again."><figcaption>Anthropic will not use a new frontier model on capabilities research for its first 14 days, as an experiment. Amodei essay, November 2026.</figcaption></figure>

[Part 1](https://darioamodei.com/post/we-must-pace-the-frontier), dated September 2026, made the first ask: "We must slow the pace at which we improve the capabilities of AI models."

## What happened in the first 14 day wait?

Almost none of the new model's use went to the work that had to wait, by Anthropic's own preliminary estimate. In [its report of 21 Dec 2026](https://www.anthropic.com/news/piloting-a-speed-limit), it says it finished training a model it calls Model 8 on 3 Dec. By those dates, it is not the model whose pretraining moved to January. For 14 days staff could use it for safety work and for tasks such as math and security fixes, but not to make future models more capable.

* **Result:** about 0.3% of its use, measured by compute, went to that paused work in December 2026, against about 12% in the first 14 days of the model before it.
* **Slips:** the violations Anthropic found were "generally minor and unintentional".
* **Open problem:** keeping results from the new model, such as math and science work, out of later training. Anthropic says it can't yet enforce that rule reliably, so it lifted it after the wait.

Anthropic calls it "a small first test, covering one model for 14 days under rules we wrote and interpreted ourselves".

## Does this change Claude today?

No source we read says it does. The delay is to the next model's pretraining, and the essay names no current Claude model. Separately, as an example of costly delays, it says Anthropic "recently paused the general release of new frontier models (pushing back some model launches) until we can improve our misuse classifiers", which "were not yet at the standard that we believe more capable models require." It also "delayed full internal deployment of a frontier model". It names no model and no date.

Our view: plan around the models you can use today. The essay dates the start of a training run, not a release, and says the delay could be extended. For more from a current plan, see [Claude Code Max plan tips](/blog/claude-code-max-plan-tips/). For another Anthropic research story, see [Anthropic's lattice cryptography papers](/blog/anthropic-lattice-cryptography-ml-kem/).

## What can you do with today's models?

Put them to work now. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. It runs engines such as Claude Code and Codex on subscriptions you already pay for. Setup: [the install guide](/blog/how-to-install-and-use-munder-difflin/).

<link rel="stylesheet" href="/blog/assets/media/why-anthropic-delayed-its-next-model/motion.css"><script defer src="/blog/assets/media/why-anthropic-delayed-its-next-model/motion.js"></script>
