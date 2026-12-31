---
title: "What Is AI Distillation? The Claude and Grok Report, Explained"
seoTitle: "What Is AI Distillation? The Claude and Grok Report"
description: "AI distillation trains one model on another's answers. How it works, what was reported about Grok and Claude, and whose answers your company may train on."
date: 2026-12-31
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "ai distillation"
secondaryKeywords: ["what is ai distillation", "model distillation", "llm distillation", "distillation attack", "was grok trained on claude"]
tags: ["Concepts", "Claude", "Anthropic"]
faq:
  - q: "Is AI distillation illegal?"
    a: "There is no single answer. TechCrunch wrote in April 2026 that it isn't clear distillation is explicitly illegal, but that it may break the terms a user agreed to. If your product depends on it, ask a lawyer."
  - q: "What is a distillation attack?"
    a: "Anthropic uses the term for distillation that breaks its rules: collecting a model's answers in bulk to train another model, for example through fraudulent accounts."
  - q: "Is Grok a copy of Claude?"
    a: "The New York Times reports that SpaceX used Claude's answers to help train Grok. Elon Musk disputes the report and calls the number of examples microscopic. Even as reported, that does not show the models are identical. Learning from answers does not transfer code or weights, the numbers a model learns in training."
  - q: "Can I use Claude's answers in my own product?"
    a: "Yes, within Anthropic's terms. Its help center says answers can power features in your product, create content for your customers and help analyze your data. Get Anthropic's written permission before training an AI model. Its help center also bans training general purpose chatbots and using Claude's answers as training targets."
  - q: "Is a distilled model as good as its teacher?"
    a: "Don't count on it. Amazon describes the aim as a smaller model that gets better at one specific use case. Test it on your own examples, next to the teacher, before you rely on it."
---

AI distillation means training one AI model on the answers of another. It's a normal way to make small, cheap models. Some providers restrict distillation. The New York Times reported on 30 December 2026 that SpaceX used Claude to train Grok. Elon Musk disputed the report but did not deny that SpaceX used Claude's answers. Checked 31 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-ai-distillation&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## How does AI distillation work?

A large model plays the teacher, and a smaller one plays the student:

1. **Ask.** You send the teacher many questions.
2. **Save.** You keep each question together with the teacher's answer.
3. **Train.** The student practices on those pairs until its own answers come closer to the teacher's.

A 2015 [paper](https://arxiv.org/abs/1503.02531) moved the knowledge of a group of models into one that is easier to use. Today, AI labs routinely distill their own models into smaller, cheaper versions, [writes Anthropic](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks), which calls the method widely used and legitimate.

<figure class="mg" data-scene="byear"><img src="/blog/assets/media/what-is-ai-distillation/byear.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Behind a closed blue curtain labelled big model someone plays a grand piano. Bright notes float over the top. A small agent on the other side catches them in a book labelled saved answers. Then it plays the tune on a toy piano labelled small model, one note a little off, and the cat stays to listen. Tapping the scene plays it again."><figcaption>The student learns by ear. It hears the tune and never sees the hands.</figcaption></figure>

## Did SpaceX train Grok on Claude?

The New York Times reports that it did, after interviews with more than a dozen current and former SpaceX employees. Before publication, SpaceX didn't respond and Anthropic declined to comment.

Musk disputed the report on X the same day. "Some microscopic number of Anthropic coding examples is irrelevant," Musk wrote about Grok's training. By Musk's account, Anthropic didn't cut SpaceX off: Musk did, in a dispute over data, and restored access within days. Musk did not deny that Claude's answers were used, [TNW](https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation) and [Stock Analysis](https://stockanalysis.com/news/musk-says-he-cut-off-anthropic-claude/) write.

The table follows three summaries of the report, by [Engadget](https://www.engadget.com/2360256/spacex-reportedly-used-anthropics-ai-models-to-train-grok/), [Stock Analysis](https://stockanalysis.com/news/spacex-trained-grok-anthropic-claude/) and [AOL](https://www.aol.com/articles/elon-musks-spacex-tesla-lost-171818000.html).

| Question | What the report of 30 December 2026 says |
| --- | --- |
| For how long? | More than a year |
| What was collected? | One project aimed for 1 million step by step examples of Claude doing coding tasks. It stopped at 100,000 |
| What did Anthropic do? | Its leaders complained to SpaceX's leaders in November 2026 |
| What happened then? | AOL says SpaceX cut staff access to Claude and closed projects where hundreds trained Grok on Claude. Those directly involved reportedly lost access for good |
| And now? | Some other SpaceX engineers have Claude back. Anthropic may audit how SpaceX uses its models |

Much of this comes from unnamed people, so read it as reported, not proven.

In court on 30 April 2026, Musk called distillation common when asked whether xAI used it on OpenAI models to train [Grok](/blog/grok-4-8/). Asked if that meant yes, Musk said "Partly," [TechCrunch](https://techcrunch.com/2026/04/30/elon-musk-testifies-that-xai-trained-grok-on-openai-models/) reports.

## Whose answers may you train on?

That depends on the model and on your contract. The table sums up the makers' own pages, read on 31 December 2026. It isn't legal advice.

| Teacher | What the maker's page says |
| --- | --- |
| Claude | Anthropic's [help center](https://support.claude.com/en/articles/12326764-can-i-use-my-outputs-to-train-an-ai-model) allows training noncompeting tools such as sentiment classifiers. It also requires written permission for AI training and bans general chatbots and using answers as training targets. Get written confirmation from Anthropic first |
| OpenAI's models, business terms | The [Services Agreement](https://openai.com/policies/services-agreement/) bars using answers to develop models that compete with OpenAI products or services. The exception covers models mainly for classifying or organizing data if you neither distribute them nor offer them commercially to others. It also covers fine tuning or customizing models provided through services on OpenAI's pricing page |
| Grok, business terms | SpaceXSI's [enterprise terms](https://spacexsi.com/legal/terms-of-service-enterprise) bar you from training AI systems on answers or letting others do so unless your order form expressly allows it |
| DeepSeek R1, a model with open weights | Distillation is allowed, says its [license note](https://github.com/deepseek-ai/DeepSeek-R1#7-license). The Llama versions started from Llama 3.1 (8B) and 3.3 (70B), each under its own license |

<figure class="mg" data-scene="cuttings"><img src="/blog/assets/media/what-is-ai-distillation/cuttings.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person with a small empty pot visits two sunny gardens. At the first gate a sign reads license allows it, and the person takes a small cutting and plants it in the pot. At the second gate a sign reads ask first, so the person rings the bell and waits with the pot. Tapping the scene plays it again."><figcaption>Some models may be used as teachers. For others you need a yes first.</figcaption></figure>

## How do AI makers notice it?

They look for patterns across many requests. In February 2026, Anthropic [accused](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks) three Chinese AI labs, DeepSeek, Moonshot AI and MiniMax, of distilling Claude without permission. By its own count, that took over 16 million exchanges through about 24,000 fraudulent accounts.

A single prompt can look harmless, Anthropic writes. What gives a campaign away is the mass: tens of thousands of versions of the same request, across hundreds of accounts, all after the same skill.

<figure class="mg" data-scene="yellowhats"><img src="/blog/assets/media/what-is-ai-distillation/yellowhats.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At a bright information desk a visitor in a yellow hat asks one question and gets an answer. Then a line of visitors in the same yellow hat reaches out of the door, all with the same question card. The agent at the desk looks at the cards side by side and lifts one eyebrow. Tapping the scene plays it again."><figcaption>One question is normal. The same one from a whole line of yellow hats is a pattern.</figcaption></figure>

## What should your company do?

Nothing new, if nobody on your team trains a model. Using an AI's answers in your work isn't distillation. Training another model on them is.

If somebody does train one:

1. **Ask where the examples come from.** Bought data can hold AI answers too.
2. **Read the terms for your plan.** Personal and business terms can differ.
3. **Try a small model as it is.** If it does the job, there is nothing to train.
4. **Pick a teacher that allows it.** That can be a model whose license permits it, or a cloud service made for this. [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prequisites-model-distillation.html), for example, lists which teachers and students it supports. Anthropic's models aren't available there for distillation at the moment.

Older guides may be out of date: OpenAI [shut down](https://developers.openai.com/api/docs/deprecations) its self serve fine tuning on 15 December 2026.

### A record for every model you train

```text
Model we trained: [name, date]
What it is for: [one job]
Where the examples came from:
[our team / our records / an AI model / bought data]
If an AI model: [which one, which plan or contract]
Its terms on training: [link, date read, exact sentence]
Allowed for this purpose: [yes / no / pending, link to written approval if required]
Personal or customer data in it: [yes / no, who checked]
Approved by: [name]
```

## Is this the same as an AI training on your chats?

No. Whether a maker trains on what you type is a separate question: see [does Claude train on your data?](/blog/does-claude-train-on-your-data/) More explainers are in our [Concepts hub](/blog/topics/concepts/).

More: [AI guides for founders](/blog/for/founders/).

[Munder Difflin](https://harnessmd.com/download?src=what-is-ai-distillation&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* Engadget, [SpaceX reportedly used Anthropic's AI models to train Grok](https://www.engadget.com/2360256/spacex-reportedly-used-anthropics-ai-models-to-train-grok/), 30 Dec 2026
* Stock Analysis, [SpaceX engineers secretly trained Grok on Anthropic's Claude until access was cut off](https://stockanalysis.com/news/spacex-trained-grok-anthropic-claude/) and [Musk's answer](https://stockanalysis.com/news/musk-says-he-cut-off-anthropic-claude/), read 31 Dec 2026
* TNW, [Musk disputes report on SpaceX's use of Claude to train Grok](https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation), 30 Dec 2026
* AOL, [Elon Musk's SpaceX and Tesla lost Claude access](https://www.aol.com/articles/elon-musks-spacex-tesla-lost-171818000.html), 30 Dec 2026
* TechCrunch, [Elon Musk testifies that xAI trained Grok on OpenAI models](https://techcrunch.com/2026/04/30/elon-musk-testifies-that-xai-trained-grok-on-openai-models/), 30 Apr 2026
* Anthropic, [Detecting and preventing distillation attacks](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks), Feb 2026, and [Can I use my Outputs to train an AI model?](https://support.claude.com/en/articles/12326764-can-i-use-my-outputs-to-train-an-ai-model), read 31 Dec 2026
* Hinton, Vinyals and Dean, [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531), 2015
* OpenAI, [Services Agreement](https://openai.com/policies/services-agreement/) and [Deprecations](https://developers.openai.com/api/docs/deprecations), read 31 Dec 2026
* SpaceXSI, [Enterprise terms](https://spacexsi.com/legal/terms-of-service-enterprise), read 31 Dec 2026
* DeepSeek, [DeepSeek R1 license note](https://github.com/deepseek-ai/DeepSeek-R1#7-license), read 31 Dec 2026
* Amazon Web Services, [Choose teacher and student models for distillation](https://docs.aws.amazon.com/bedrock/latest/userguide/prequisites-model-distillation.html), read 31 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-ai-distillation/motion.css"><script defer src="/blog/assets/media/what-is-ai-distillation/motion.js"></script>
