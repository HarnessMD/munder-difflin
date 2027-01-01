---
title: "What Is Strata LLM? What Fits Your Graphics Card, and Strata vs Ollama"
seoTitle: "What Is Strata LLM? GPU Fit and Strata vs Ollama"
description: "Strata runs AI models bigger than your graphics card by sharing them with RAM and disk. What fits 8 to 32 GB, what you give up, and when Ollama is simpler."
date: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "strata llm"
secondaryKeywords: ["what is strata", "strata qwen", "strata vs ollama", "strata vs llama.cpp"]
tags: ["Concepts", "Models", "Local-First", "Open Source"]
faq:
  - q: "Is Strata free?"
    a: "Yes. Strata's code is open source under the MIT licence and needs no account, by its README, read 27 Dec 2026. Each model it downloads has its own licence."
  - q: "Can Strata run Qwen on an 8 GB graphics card?"
    a: "Yes, by the maker's own page: each of its three Qwen4-35B-A3B packs starts on a card with 6 GB. On 8 GB the rest sits in RAM or on the drive, and answers come slower."
  - q: "Does Strata send my chats anywhere?"
    a: "Its safety page, read 27 Dec 2026, says there is no telemetry and that chats stay on your PC unless you add an outside model service, share the server, or let the agent search the web or open a page."
  - q: "Is Strata better than Ollama?"
    a: "Our pick is Ollama when the model fits on your card, and Strata when a mixture of experts model is bigger than your card. That is our view from the makers' pages, not a speed test."
  - q: "Does Strata work with Claude Code and Codex?"
    a: "Yes. The README lists Claude Code, Codex CLI, OpenCode and others, and strata connect prints the setup for each. The model that answers is then the local one."
---

Strata is a free app and engine that runs large AI models on a home PC by sharing the work between graphics card, RAM, processor and SSD. This Strata LLM guide covers Niko1221/Strata on GitHub, not other products with that name. For owners of an 8 to 32 GB card. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-strata&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Strata LLM, and how does it work?

It keeps the busiest parts of a model on your graphics card and the rest elsewhere in your PC. That suits mixture of experts models: many small parts, called experts, of which each word needs only a few. For Qwen3.8-Flash-Next, the project's [How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md) page, read 27 Dec 2026, describes this split:

* **Graphics card:** the work each word needs, plus the experts asked for most.
* **RAM:** all the experts. The processor computes the ones the card doesn't hold.
* **SSD:** a big lookup table, read a few rows at a time.

<figure class="mg" data-scene="stage"><img src="/blog/assets/media/what-is-strata/stage.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small theatre is cut open from the side. Five tiny actors stand on the stage, labelled graphics card, many more wait in a room under it, labelled RAM, and a huge open book lies in the cellar, labelled SSD. A conductor taps: two actors sing on the stage, one sings from the waiting room, a mouse holds up a slip from the book, and the pieces join in one speech bubble. Tapping the scene plays it again."><figcaption>Graphics card, RAM and SSD each hold a part. In Qwen3.8-Flash-Next, the processor computes the experts not on the card.</figcaption></figure>

There is a desktop app and a terminal version, with a local address that tools such as Claude Code and Codex can use. The README lists NVIDIA RTX 20 to 50 cards, many AMD Radeon cards, Intel Arc and Apple Silicon Macs. For Arc it names Windows too, while the install guide says Linux only.

## What fits on your graphics card?

An 8 GB card can run the small packs, partly from RAM. The maker names a card size for each pack of [Qwen4](https://huggingface.co/strata-engine/Qwen4-35B-A3B-Strata) and [Inkling 2 Mini](https://huggingface.co/strata-engine/Inkling-2-Mini-Strata), and says smaller cards work too. Read 27 Dec 2026, with download sizes. Cells without a size, and Inkling at 32 GB, are our reading:

| PC graphics card | Qwen4-35B-A3B | Inkling 2 Mini |
| --- | --- | --- |
| 8 GB | Compact, partly in RAM | SQ-10, partly in RAM |
| 12 GB | Compact, 15.3 GB, partly in RAM | SQ-10, 10.47 GB |
| 16 GB | Compact or Balanced, partly in RAM | SQ-15, 14.35 GB |
| 24 GB | Balanced, 24.9 GB, partly in RAM | SQ-20, 19.37 GB |
| 32 GB | Ultra, 28.08 GB | SQ-20, 19.37 GB |

Each Qwen4 pack needs a lookup table: 11.52 GB, or 21.76 GB on a PC with plenty of RAM. SQ-20's size is the README's; Compact's and Balanced's are from the [notes of version 0.2.30](https://github.com/Niko1221/Strata/releases/tag/v0.2.30), 12 Dec 2026. The pack pages list older, smaller files.

Models bigger than your card, by the maker's [model guide](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md):

* **Qwen3.8-Flash-Next:** the two smallest standard sizes fit with 48 GB of RAM. The three smaller ones download 66 to 76 GB. On a 12 GB RTX 5070 with 64 GB of RAM, the smallest wrote 94 tokens a second in a short chat, the maker's own figure from an older engine.
* **Hy4.1-Flash:** runs on graphics cards from 12 GB, with RAM and the SSD taking the rest, say the [notes of version 0.2.43](https://github.com/Niko1221/Strata/releases/tag/v0.2.43), 25 Dec 2026. Its engine replaces the one for Hy4-Flash, which the guide still lists. See [Hy4.1 Flash](/blog/hy4-1-flash/).

With less RAM, Strata can read experts from the SSD, which the guide calls "much slower".

## What do you give up?

Some speed when a model spills off the card, some quality in the small packs. The maker's own figures:

* **Speed:** on an RTX 5070 Ti with 16 GB, Inkling 2 Mini wrote 88.0 tokens a second with SQ-15, which fits, and 54.2 with SQ-20, partly in RAM. That was with a speed helper since replaced.
* **Quality:** on 36 test prompts, Qwen4 Compact picked the same next word as the original about 94.6% of the time, Balanced 97.2 to 97.6% and Ultra 97.6 to 97.8%, say the [notes of version 0.2.34](https://github.com/Niko1221/Strata/releases/tag/v0.2.34), 18 Dec 2026. The first Compact pack, of 4 Dec, had 89.3%.

<figure class="mg" data-scene="parrots"><img src="/blog/assets/media/what-is-strata/parrots.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A big parrot, labelled the original, and a tiny one, labelled the Compact pack, show the same pictures in their speech bubbles: a fish, a sun, a cup. A person ticks each one. Then the big parrot shows a cake and the tiny one a boot, and that line stays empty. A label reads same next word 89.3% of the time. Tapping the scene plays it again."><figcaption>The first Compact pack, by the maker's own figure of 4 Dec 2026: now and then, a boot. The newer one is closer.</figcaption></figure>

## Strata vs Ollama and llama.cpp: which one should you use?

We'd pick Ollama if the model fits on your card, Strata if a mixture of experts model doesn't, and llama.cpp if you like setting things yourself.

| | Strata | Ollama | llama.cpp |
| --- | --- | --- | --- |
| Bigger than the card | Its main job | [Can split](https://docs.ollama.com/faq) a model between card and RAM | [Options](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) keep experts in RAM and cache some on the card |
| Models | Its own list of supported families | Its library, or [imported](https://docs.ollama.com/import) GGUF files | "more than 150 architecture variants" |
| Licence | MIT | MIT | MIT |

<figure class="mg" data-scene="sofa"><img src="/blog/assets/media/what-is-strata/sofa.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two small flats side by side. On the left an agent carries an armchair straight into the living room and sits down, labelled fits your card. On the right an agent takes a very long sofa apart and puts one piece in the living room, one in the hall and one in the cellar, labelled bigger than your card. A cat walks along all three. Tapping the scene plays it again."><figcaption>Fits your card: take the simple tool. Bigger than your card: that is the case for Strata.</figcaption></figure>

So Strata isn't alone in splitting a model. Its case is ready packs made for card sizes. More: [local models by memory](/blog/best-local-llm-by-memory/), [Ollama for coding](/blog/is-ollama-good-for-coding/) and [llama.cpp 1.0](/blog/llama-cpp-1-0/).

## Is Strata safe to install?

It has no telemetry by its own [safety page](https://github.com/Niko1221/Strata/blob/main/docs/SAFETY.md), which says there has been no outside security audit yet. From that page, read 27 Dec 2026:

* **What it downloads:** the engine for your card, and models from Hugging Face or ModelScope.
* **Windows will warn you:** the installer isn't code signed yet. Get it only from the project's [release page](https://github.com/Niko1221/Strata/releases/latest).
* **The terminal version installs with a script:** save it and read it first.
* **It can update an engine by itself:** the terminal's `strata launch` does so for some models, such as Qwen4 and Inkling 2 Mini. `STRATA_NO_AUTO_UPDATE=1` turns that off.
* **The app has a coding agent:** keep it in Manual, the default, where it asks before it changes anything. It reads files without asking, and what you approve can reach any file your account can.

After the terminal install, print the plan first. The guide says the plan downloads and changes nothing:

```bash
strata launch --plan --family inkling-2-mini --model SQ-15
```

## Which licence does each model have?

Each has its own; only the engine is Strata's MIT. The ten in the README, by their Hugging Face pages, read 27 Dec 2026:

* **Apache 2.0:** Qwen4-35B-A3B, Qwen3.6-35B-A3B, Inkling 2 Mini and Muse Glimmer 1.5. The last two add a usage policy.
* **MIT:** DeepSeek-V4.1-Flash, Ling 3.2 Air, Ornith 1.5.
* **Their own licence:** Qwen3.8-Flash-Next (Qwen Community License 1.0), Hy4.1-Flash (Tencent Hy License) and Mistral's NemoChonk Nano Preview (Mistral 5 Ecosystem licence). All three ask some businesses that offer the model as a service to get a separate licence. Qwen's asks makers of AI work assistants too. Mistral's asks any company with over $1 billion in yearly revenue, short internal tests aside.

Variants can differ, so check the page of the exact file.

## Who should wait?

Anyone who needs a settled tool: Strata published six versions from 23 to 25 Dec 2026. Ask first if the PC belongs to your employer. The ready made PC engines need a processor with AVX2, FMA and F16C, says the install guide.

## If you run several agents

[Munder Difflin](https://harnessmd.com/download?src=what-is-strata&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* Strata: [README](https://github.com/Niko1221/Strata), [install guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md)
* llama.cpp: [1.0 announcement](https://huggingface.co/blog/ggml-org/llama-cpp-v1)

<link rel="stylesheet" href="/blog/assets/media/what-is-strata/motion.css"><script defer src="/blog/assets/media/what-is-strata/motion.js"></script>
