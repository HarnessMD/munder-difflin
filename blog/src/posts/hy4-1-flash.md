---
title: "Hy4.1 Flash: Can You Run It, and May You Use It at Work?"
seoTitle: "Hy4.1 Flash: Memory, Licence and API Price"
description: "Tencent's Hy4.1 flash in plain words: how it differs from Hy4 and Hy4 flash, the file size of each version, what the licence asks at work, and the API price."
date: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "hy4.1 flash"
secondaryKeywords: ["tencent hy4", "hy4", "hy4 flash", "hy4 license"]
tags: ["Concepts", "Models", "Local-First", "AI Agents"]
faq:
  - q: "Is Hy4.1 flash open source?"
    a: "We call it open weights. You can download the model, on the terms of the Tencent Hy License 1.0. That text is derived from Apache 2.0, says it is not the Apache License, and adds commercial terms in Section 10."
  - q: "What is the difference between Hy4 flash and Hy4.1 flash?"
    a: "Training, not size. Tencent's two READMEs, read 27 Dec 2026, give the same parameter counts. For Hy4.1 flash Tencent credits scaled up post training, with gains in knowledge work, frontend development and computer use."
  - q: "How big is the Hy4.1 flash download?"
    a: "Tencent's full version is 440.5 GB and its INT4 version 215.4 GB. The GGUF versions from AngelSlim run from 126.1 to 168.3 GB. These are file sizes on Hugging Face, read 27 Dec 2026, not the memory in use."
  - q: "May my company use Hy4.1 flash?"
    a: "Often yes, by our reading. Section 10.2 asks a separate licence of businesses that give third parties remote access to models and pass a revenue or user limit. Section 10.3 exempts purely internal use, if the model, versions made from it and their outputs aren't made available to third parties. Have your own lawyer read the text."
  - q: "What does the Hy4.1 flash API cost?"
    a: "Tencent Cloud's price page, read 27 Dec 2026, lists 0.5 yuan per million input tokens, 2 yuan per million output tokens and 0.02 yuan per million cached tokens. Other sellers set their own prices."
---

Hy4.1 flash is the newer of Tencent's two smaller Hy4 models, with open weights. For engineers: Tencent's start commands use 8 GPUs, the Strata project lists results on single computers, and GGUF files start at 126.1 GB. The licence allows work use, but some large businesses that give others model access need a separate one. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=hy4-1-flash&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Hy4, Hy4 flash or Hy4.1 flash: which is which?

Hy4 is the big one, and Hy4.1 flash is Hy4 flash with more training. The dates are when each Hugging Face repository was created, not launch dates:

* **[Hy4](https://huggingface.co/tencent/Hy4), 29 Oct 2026:** the flagship. 770B parameters in its language part, 49B active per token.
* **[Hy4 flash](https://huggingface.co/tencent/Hy4-flash), 17 Nov 2026:** 220B in total, 12B active.
* **[Hy4.1 flash](https://huggingface.co/tencent/Hy4.1-flash), 22 Dec 2026:** the same parameter counts. Tencent credits "scaled-up post-training" for the gains.

<figure class="mg" data-scene="elephants"><img src="/blog/assets/media/hy4-1-flash/elephants.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A very large elephant labelled Hy4 walks into a park, then a small one labelled Hy4 flash. The small one goes behind a hut, where a dumbbell moves up and down, and comes out the same size with a headband and a medal, labelled Hy4.1 flash. A person measures it and nods. Tapping the scene plays it again."><figcaption>Same size as Hy4 flash, more training, by Tencent's README.</figcaption></figure>

Hy4.1 flash reads text and images, writes text, and takes up to 1,048,576 tokens of context. About 64B of the 220B parameters are "Engram": learned entries for pairs and triples of tokens, found by lookup.

## How much memory does Hy4.1 flash need?

Plan from the file size: 126.1 GB for the smallest version here, 440.5 GB for the full one. We added up the model files in each Hugging Face list on 27 Dec 2026. That isn't the total memory in use:

| Version | Published by | Model files |
| --- | --- | --- |
| Full, BF16 | [Tencent](https://huggingface.co/tencent/Hy4.1-flash) | 440.5 GB |
| INT4 | [Tencent](https://huggingface.co/tencent/Hy4.1-flash-INT4) | 215.4 GB |
| Q4_K_M | [AngelSlim](https://huggingface.co/AngelSlim/Hy4.1-flash-GGUF) | 168.3 GB |
| SPARK-4Bit | AngelSlim | 162.5 GB |
| Q3_K | AngelSlim | 155.4 GB |
| IQ2_AH | AngelSlim | 135.0 GB |
| IQ2_CH | AngelSlim | 126.1 GB |

AngelSlim is Tencent's compression toolkit, and Tencent's README links its GGUF page. Reading images takes one more file there, 1.04 GB.

<figure class="mg" data-scene="duvet"><img src="/blog/assets/media/hy4-1-flash/duvet.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A huge duvet lies on a floor scale labelled file size, and the display shows 440.5 GB. A person vacuums the air out of its bag, sits on it, and a cat jumps on top. The display falls to 215.4 GB, 168.3 GB and 126.1 GB, and the flat bag is still as wide as the person is tall. Tapping the scene plays it again."><figcaption>The scale shows file size, not the memory in use.</figcaption></figure>

Both start commands in Tencent's README, for vLLM and SGLang, load the INT4 version on 8 GPUs. The vLLM project's [recipe](https://recipes.vllm.ai/tencent/Hy4.1-flash) adds three points:

* **Tested hardware:** one server with 8 H200 GPUs and one GB200 tray with 4.
* **Server RAM:** the Engram tables, 127 GB inside each of Tencent's two versions, sit in the server's memory by default, not in GPU memory.
* **Context:** it serves 131,072 tokens, the longest it tested.

## Can you run it on one computer?

Yes, by Strata's own figures. [Strata](/blog/what-is-strata/) spreads a model over graphics memory, RAM and the SSD. Its [version 0.2.43](https://github.com/Niko1221/Strata/releases/tag/v0.2.43) of 25 Dec 2026 runs AngelSlim's IQ2_CH, IQ2_AH and Q4_K_M files. Without a speed helper, it lists for IQ2_CH about 5 to 6 tokens a second on a 12 GB RTX 3060 and 21 to 25 on a 128 GB Mac M5 Max. RAM and SSD space count too.

AngelSlim's card, read 27 Dec 2026, needs care:

* **The results look older.** Its test figures are identical to those on the Hy4 flash card, so we wouldn't read them as tests of Hy4.1 flash.
* **The commands are older too.** They carry Hy4 flash file names and point to a llama.cpp [pull request](https://github.com/ggml-org/llama.cpp/pull/32517) that was closed without a merge. Hy4 flash support came in [another one](https://github.com/ggml-org/llama.cpp/pull/32960), merged 25 Nov 2026, so start from a current build.
* **Plan for more than the weights.** The linked [Mac guide](https://huggingface.co/AngelSlim/Hy4-flash-GGUF/blob/main/README_MAC-Metal.md), written for Hy4 flash, leaves a table of about 59 GiB on the SSD. It still budgets 105.5 to 107.6 GiB of memory for Q4_K_M with a 256k context pool.

## Can your company use Hy4.1 flash?

Often yes, by our reading of the [LICENSE file](https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE), the Tencent Hy License 1.0. This isn't legal advice, so have your own lawyer read it. Start with Section 10:

* **Internal use (10.3):** no separate licence, provided that the model, versions made from it and their outputs aren't made available to third parties.
* **A feature in your product (10.1):** a product for end users that keeps the model to specific features or workflows, without general purpose model access, doesn't count as Model-as-a-Service ("MaaS"). Nor does only passing requests on to an independent third party's model service.
* **Access for others (10.1 and 10.2):** "MaaS" means giving third parties remote access to "model inference or fine-tuning", for example by API. Ask your lawyer whether offering another model that way counts too. A MaaS business needs a separate written licence to use Hy4.1 flash in either of two cases: it has worldwide gross revenue above US$50 million in any 12 months in a row, or it uses the model in or for a product or service with more than 100 million monthly active users.

<figure class="mg" data-scene="hatch"><img src="/blog/assets/media/hy4-1-flash/hatch.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Colleagues drink from a machine in an office kitchen, labelled internal use. A hatch opens to the street, labelled access for others. A clerk waves a tiny stall through, then holds up a sign, revenue above US$50 million, to a stall as wide as a bus, whose owner signs a second paper. Tapping the scene plays it again."><figcaption>Section 10 in short. It has a user limit too.</figcaption></figure>

Four details for your lawyer:

* **Whole group:** "You" includes companies that control yours, that yours controls or that share its controlling owner. Revenue counts whether or not it comes from the model.
* **Outputs:** if they go to customers, the internal use line no longer covers you as written. Then it matters whether you run a MaaS business.
* **Passing it on (Section 4):** include the licence, mark changed files and keep the notices. Section 10 stays in force for each recipient, also for fine tuned and quantized versions.
* **Names and regions:** Section 6 gives no right to Tencent's product names beyond saying where the model comes from. Sections 2 and 3 grant rights "worldwide", subject to the other terms.

## What does the Hy4.1 flash API cost?

On Tencent Cloud, 0.5 yuan per million input tokens, 2 yuan for output and 0.02 yuan for cached tokens, by its [Chinese price page](https://cloud.tencent.com/document/product/1823/130055), read 27 Dec 2026. Hy4.1 flash is listed there under the older call name, `hy4-flash`. If you tested that name earlier, test again.

## What do Tencent's test numbers measure?

The headline one measures computer use: 74.9% task success on OSWorld 2.1, up 6.8 points from Hy4 flash, the maker's own figure, read 27 Dec 2026. Tencent says work across several apps and specialized professional workflows still need improvement.

The long score table is about the base model. Its Hy4.1 flash column matches the Hy4 flash column in the older README, so it doesn't show what 4.1 changed. Run your own tasks on the exact file you plan to use.

## When should you take another model?

When the memory or the licence doesn't fit:

* **Less than 64 GB of RAM:** see [local models by memory](/blog/best-local-llm-by-memory/).
* **You want plain Apache 2.0:** [Qwen4-35B-A3B](/blog/qwen4-35b-a3b/) has it.
* **You have a big server:** compare Hy4 and [Mistral Large 4](/blog/how-to-run-mistral-large-4/).

## If you run several agents

[Munder Difflin](https://harnessmd.com/download?src=hy4-1-flash&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026, besides the links above:

* Tencent: [README](https://github.com/Tencent-Hunyuan/Hy4.1-flash)

<link rel="stylesheet" href="/blog/assets/media/hy4-1-flash/motion.css"><script defer src="/blog/assets/media/hy4-1-flash/motion.js"></script>
