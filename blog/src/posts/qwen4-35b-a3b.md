---
title: "Qwen4-35B-A3B: Size, Licence and How to Run It Locally"
seoTitle: "Qwen4-35B-A3B: Specs, Licence, Ollama and llama.cpp"
description: "Qwen4-35B-A3B is Qwen's open weights model: 35B total, 3B active, 1M context, Apache 2.0. Its size, Mac memory and how to run it, checked 4 Dec 2026."
date: 2026-12-04
updated: 2026-12-28
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "qwen4-35b-a3b"
secondaryKeywords: ["qwen4 35b a3b", "qwen4 35b a3b ollama", "qwen4 35b a3b gguf", "run qwen4 locally", "qwen4 35b a3b licence"]
tags: ["Concepts", "Models", "Local-First", "Ollama"]
faq:
  - q: "What is Qwen4-35B-A3B?"
    a: "An open weights model in Qwen's Qwen4 family, published on Hugging Face. Its model card, checked 4 Dec 2026, gives 35B parameters with 3B activated, plus 20B of embedding and 2B for multi token prediction, a native context of 1,048,576 tokens, and text, image and video input."
  - q: "Is Qwen4-35B-A3B open source?"
    a: "It is open weights under Apache 2.0. The Hugging Face card lists the licence as apache-2.0 and the repository ships the Apache License 2.0 text next to the weights, checked 4 Dec 2026."
  - q: "Can I run Qwen4-35B-A3B on a Mac?"
    a: "Meta's launch table for Muse Glimmer 1.5, read 27 Dec 2026, also ticks 4 bit Qwen4-35B-A3B for a 32 GB Mac with an M4 or M5, with extra memory for context. ggml-org's Q4_K_M build is 32.9 GB on disk, and part of it stays out of RAM by default."
  - q: "Is Qwen4-35B-A3B on Ollama?"
    a: "Yes. Ollama's qwen4 page, checked 4 Dec 2026, describes the model as Qwen4-35B-A3B, lists tags including qwen4:35b-a3b and qwen4:35b-a3b-q4_K_M at 37GB, and gives the command ollama run qwen4."
  - q: "How is Qwen4-35B-A3B different from Qwen4-Max?"
    a: "Both are Qwen4 models with a 1M token context and text, image and video input. You can download Qwen4-35B-A3B; Qwen4-Max is sold through QwenCloud's API at $1.50 per million input tokens and $4.50 per million output tokens, QwenCloud's own price as of 4 Dec 2026. QwenCloud also serves Qwen4-35B-A3B at $0.06 and $0.36 per million tokens."
---

Qwen4-35B-A3B is Qwen's open weights model on Hugging Face: 35B parameters with 3B active, a native 1M token context, text, image and video input, and the Apache 2.0 licence. Ollama and llama.cpp already list builds, and Meta ticks its 4 bit form for a 32 GB Mac with an M4 or M5. Checked 4 and 27 Dec 2026.

## What is Qwen4-35B-A3B?

It is an open weights model in Qwen's Qwen4 family, built on the same architecture as the flagship Qwen4-Max. The [Hugging Face model card](https://huggingface.co/Qwen/Qwen4-35B-A3B), checked 4 Dec 2026, says the Qwen4 open model series builds on the same architecture and training techniques as Qwen4-Max. It calls the model a "Causal Language Model with Vision Encoder", and its examples take text, image and video input. Qwen says the mix of linear and sparse attention gives "faster inference and a drastically reduced cache footprint" on long inputs.

The card lists the licence as apache-2.0, and the repository ships the Apache License 2.0 text next to the weights. In short: open weights under Apache 2.0.

The card's citation dates the model December 2026. Hugging Face shows the repository created on 3 Dec 2026, and its [welcome post](https://huggingface.co/blog/qwen4) is dated 4 Dec 2026.

## How big is Qwen4-35B-A3B?

35B parameters, of which 3B are activated, plus 20B of "n-gram embedding" and 2B for multi token prediction (MTP), per the card. It is a mixture of experts model: 256 experts, with 8 routed and 1 shared expert active, over 40 layers. Hugging Face counts 57B parameters in the BF16 weights. The native context is 1,048,576 tokens.

<figure class="mg" data-scene="beehive"><img src="/blog/assets/media/qwen4-35b-a3b/beehive.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow beehive made of soft white hexagon cells sits under a blue label reading 35B total. A few cells near the top glow sky one after another while a mint tag beside the hive reads 3B active. Tapping the hive lights a different few sky cells and the mint tag still reads 3B active."><figcaption>Qwen's Hugging Face model card, checked 4 Dec 2026: 35B parameters with 3B activated.</figcaption></figure>

## Can you run Qwen4-35B-A3B on your own computer?

Yes, if it has the memory: [Meta's launch table for Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5), read 27 Dec 2026, also ticks its 4 bit form for a 32 GB Mac with an M4 or M5. [ggml-org's GGUF repository](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), read the same day, lists three sizes:

| Build | File size |
| --- | --- |
| Q2_K | 27.9 GB |
| Q4_K_M | 32.9 GB |
| Q8_0 | 49.0 GB |

The repository says the n-gram table "is lazy-loaded from disk under the default `--lazy-mode auto`, so it is not resident in RAM." The model therefore needs less memory than its file size.

[Ollama's qwen4 page](https://ollama.com/library/qwen4) lists `qwen4:35b-a3b-q4_K_M` at 37GB and `qwen4:35b-a3b-bf16` at 114GB, as of 4 Dec 2026. Another open weights model for a 32 GB Mac with an M4 or M5 chip, by Meta's own table, is [Muse Glimmer 1.5](/blog/muse-glimmer-1-5/), released on 18 Dec 2026. For our picks from 8 GB to 64 GB, see [the best local LLM by memory](/blog/best-local-llm-by-memory/).

<figure class="mg" data-scene="backpack"><img src="/blog/assets/media/qwen4-35b-a3b/backpack.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac backpack with a yellow tag reading 4 bit build slides onto a soft white desk labelled 32 GB Mac and settles in place, then a small mint tick appears beside it. Tapping the backpack changes the desk label to M4 or M5 and back."><figcaption>Meta's launch table for Muse Glimmer 1.5, read 27 Dec 2026, ticks the 4 bit form for a 32 GB Mac with an M4 or M5. Context needs extra memory.</figcaption></figure>

## How do you run Qwen4-35B-A3B?

Three routes list it today: Ollama, llama.cpp, and the serving engines the card names, such as vLLM and SGLang.

<figure class="mg" data-scene="toolbox"><img src="/blog/assets/media/qwen4-35b-a3b/toolbox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow toolbox opens its three drawers one at a time. The top drawer holds a blue card reading Ollama, the middle a mint card reading llama.cpp and the bottom a sky card reading vLLM. Tapping the toolbox closes all three drawers and opens them again in turn."><figcaption>Ollama's qwen4 page and ggml-org's GGUF repository for llama.cpp list the model, and Qwen's card links a vLLM recipe; checked 4 Dec 2026.</figcaption></figure>

**Ollama.** The [qwen4 page](https://ollama.com/library/qwen4) describes the model as Qwen4-35B-A3B, lists `qwen4:35b-a3b` among its tags and gives:

```bash
ollama run qwen4
```

The same page gives `ollama launch claude --model qwen4` to use it from Claude Code; our [guide to Ollama and Claude Code](/blog/how-to-connect-ollama-to-claude-code/) explains that command. Ollama also has an [experimental agent of its own](/blog/ollama-agent/), with three approval modes.

**llama.cpp.** [Release b12969](https://github.com/ggml-org/llama.cpp/releases/tag/b12969), published on 3 Dec 2026, lists the change "model: qwen4 (#33626)". The ggml-org repository gives:

```bash
llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF
```

Adding `--spec-type draft-mtp --spec-draft-n-max 3` turns on the optional MTP speculative decoding head. For the 1.0 release itself, see [llama.cpp 1.0](/blog/llama-cpp-1-0/). If the model is bigger than your graphics card, see [what Strata does](/blog/what-is-strata/).

**vLLM, SGLang or Transformers.** The card says the weights work with "Hugging Face Transformers, vLLM, SGLang, TokenSpeed, etc." and links a recipe for each serving engine rather than a command. Its client example then points the OpenAI library at your server:

```shell
pip install -U openai

# Set the following accordingly
export OPENAI_BASE_URL="http://localhost:8000/v1"
export OPENAI_API_KEY="EMPTY"
```

By default the model thinks at `reasoning_effort="high"`; the card lists `xhigh`, `high`, `low` and `off`.

## How good is Qwen4-35B-A3B on Qwen's own benchmarks?

On Qwen's own figures it trades wins with Qwen3.8-Flash-Next and beats Qwen3.8-27B on most of the charts below. The chart on the card, checked 4 Dec 2026:

- **DeepSWE v1.1:** 61.8, against 58.7 for Qwen3.8-Flash-Next and 42.2 for Qwen3.8-27B.
- **NL2Repo:** 51.7, against 48.1 and 42.3.
- **Work360,** which the card calls "Our built-in benchmark": 42.9, against 43.7 and 37.1.
- **GPQA:** 86.9, against 91.7 and 89.2.

The card says scores for Terminal Bench 4.1, FrontierCode-AA 2.0, AA-Briefcase v1.1 and AutomationBench-AA "are cited from Artificial Analysis", so we leave those out. Our view: a vendor picks its own charts, so test it on your own work before you switch.

## How does Qwen4-35B-A3B compare with Qwen4-Max?

Same family, different delivery: you can download Qwen4-35B-A3B, while Qwen4-Max is sold through an API. The 35B card calls Qwen4-Max "the flagship of the Qwen4 series: an ultra-sparse model designed for long-horizon agentic applications". [QwenCloud's Qwen4-Max page](https://www.qwencloud.com/models/qwen4-max), read 4 Dec 2026, lists $1.50 per million input tokens and $4.50 per million output tokens, a 1M context and text, image and video input. Both pages give a 1M context and the same three inputs. The 35B card says Qwen Cloud serves it under the model name `qwen4-35b-a3b`, and [QwenCloud's page for it](https://www.qwencloud.com/models/qwen4-35b-a3b), read 4 Dec 2026, lists $0.06 per million input tokens and $0.36 per million output tokens. Both prices are QwenCloud's own. For the flagship's launch details, see [our Qwen4-Max page](/blog/qwen4-max/).

## Qwen4-35B-A3B at a glance, checked 4 Dec 2026

| Spec | Value | Source |
| --- | --- | --- |
| Parameters | 35B total, 3B active; plus 20B embedding and 2B MTP | Hugging Face card |
| Context | 1,048,576 tokens | Hugging Face card |
| Input | Text, image, video | Hugging Face card |
| Licence | Apache 2.0, open weights | Hugging Face card |
| Repository created | 3 Dec 2026 | Hugging Face |
| Smallest ggml-org build | Q2_K: 27.9 GB file | ggml-org, 27 Dec 2026 |
| Ollama tag | `qwen4:35b-a3b` | Ollama |

## Can you run Qwen4-35B-A3B in a team of agents?

Yes, through an agent app that accepts a local model server such as Ollama or vLLM. For a team of agents on your own work, [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 4 Dec 2026, says "API keys and local models (Ollama, LM Studio, vLLM) go in Settings → Agents & Models", the screen for "Local endpoints and default models for the engines that bring their own, such as OpenCode on Ollama." New to it? Start with [the install guide](/blog/how-to-install-and-use-munder-difflin/).

<link rel="stylesheet" href="/blog/assets/media/qwen4-35b-a3b/motion.css"><script defer src="/blog/assets/media/qwen4-35b-a3b/motion.js"></script>
