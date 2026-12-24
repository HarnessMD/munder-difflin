---
title: "GLM-5.4: open weights, API price and what a loop transformer is"
seoTitle: "GLM-5.4: Open Weights, API Price, Size and Who Can Run It"
description: "GLM-5.4 weights and API are out. The licence in plain words, the 780 GB size, API prices, who can run it and how to set it up in Claude Code."
date: 2026-11-24
updated: 2026-12-24
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "glm-5.4"
secondaryKeywords: ["glm 5.4", "glm-5.4 loop transformer", "glm-5.4 coding plan", "z.ai glm-5.4", "glm-5.4 claude code", "glm-5.4 api", "glm-5.4 open weights", "glm-5.4 license"]
tags: ["Concepts", "AI Agents", "Engines"]
faq:
  - q: "Is GLM-5.4 open source?"
    a: "It is open weights. The model files are on Hugging Face under Z.ai's own GLM-5.4 License, read 24 Dec 2026. You may use, change and sell it if the licence notice stays in. One extra condition: a company that sells model access and earns over 1 billion US dollars in 12 months, affiliates included, must pass Z.ai's security review before commercial use."
  - q: "Is the GLM-5.4 API available?"
    a: "Yes. Z.ai's docs give the model code glm-5.4 for its chat completion API. Its pricing page, read 24 Dec 2026, lists $1.4 per 1M input tokens, $0.26 cached and $4.4 output."
  - q: "What is the GLM-5.4 model name in Claude Code?"
    a: "Z.ai's model switching guide, read 24 Nov 2026, sets the Claude Code model variables to glm-5.4[1m]. The [1m] suffix turns on the 1M context window, with CLAUDE_CODE_AUTO_COMPACT_WINDOW set to 1000000. After that, /status should show glm-5.4 or glm-5.4[1m]."
  - q: "How big is GLM-5.4?"
    a: "About 754 billion parameters in 780 GB of files on Hugging Face, read 24 Dec 2026. Z.ai's post says GLM-5.4 loops 28 layers of the GLM-5 base model for two iterations, and claims intelligence levels \"comparable to 2T-3T parameter models\". That comparison is Z.ai's own claim, and its charts are images, so this page gives no benchmark numbers."
  - q: "What is a loop transformer?"
    a: "A model that runs the same block of layers more than once per forward pass. Z.ai's post says the shared layers run for several iterations, each refining the result of the pass before. That gives a deeper network without adding parameters."
---

GLM-5.4, Z.ai's first loop transformer model, is now open weights and has a public API. The download is about 780 GB, so it needs a server, not a laptop. You can also use it in the GLM Coding Plan, ZCode and Z.ai Chat. Checked 24 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer, with engines such as Claude Code, Codex and Gemini CLI. ZCode is a separate app, Z.ai's own. Setup for ours is in the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| GLM-5.4 at a glance | As of 24 Dec 2026 |
| --- | --- |
| Announced | 23 Nov 2026, on the [Z.ai blog](https://z.ai/blog/glm-5.4) |
| Architecture | Loop Transformer: 28 layers of the GLM-5 base model, run twice |
| Size | About 754B parameters, 780 GB of files |
| Context | 1M tokens, 128K maximum output |
| Speed | Up to 200 tokens/s off peak, 70 to 80 at peak |
| Where to use it | GLM Coding Plan, ZCode, Z.ai Chat |
| API | Out: $1.4 in, $4.4 out per 1M tokens |
| Open weights | Out, on [Hugging Face](https://huggingface.co/zai-org/GLM-5.4) |

## Can you download GLM-5.4, and what does the licence allow?

Yes, the weights are on [Hugging Face](https://huggingface.co/zai-org/GLM-5.4) with no sign up gate. The [GLM-5.4 License](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE), read 24 Dec 2026, lets anyone use, change, share and sell it if the notice stays in. One group needs more: a business that sells model access and earns over 1 billion US dollars in any 12 months, affiliates included, must pass Z.ai's security review before commercial use. Building the model only into specific features of an end user product does not count as selling access.

**Who can run it?** Teams with a multi GPU server. The files alone take about 780 GB. Z.ai's model page lists SGLang, vLLM, TokenSpeed and Transformers for serving it. For everyone else, the API is the practical route: Z.ai's [pricing page](https://docs.z.ai/guides/overview/pricing), read 24 Dec 2026, lists $1.4 per 1M input tokens, $0.26 cached and $4.4 output, the same as GLM-5.3.

## What is GLM-5.4?

GLM-5.4 is Z.ai's latest flagship model, launched 23 Nov 2026. The [launch post](https://z.ai/blog/glm-5.4) calls it "our first flagship model built on the Loop Transformer architecture, reaching intelligence levels comparable to 2T-3T parameter models." That comparison is Z.ai's claim. The charts behind it are images, so we quote no scores here.

Z.ai's [GLM-5.4 docs page](https://docs.z.ai/guides/llm/glm-5.4), read 24 Nov 2026, lists video, image, text and file as input, text as output, a 1M context length and 128K maximum output tokens.

## What is a loop transformer?

A loop transformer runs the same layers more than once, so the model thinks deeper without more parameters. In a normal transformer each layer runs once per forward pass. Z.ai's post says that in a Loop Transformer "a group of weight-shared layers runs for multiple iterations, refining the hidden states from the previous pass."

For GLM-5.4 that means 28 layers, run twice. The post says the first pass "builds global context" and writes small updates, and the second pass reuses that state to refine the output. Z.ai did not train the loop from scratch. It adapted the pretrained GLM-5 base model through continued training.

<figure class="mg" data-scene="racetrack"><img src="/blog/assets/media/glm-5-4/racetrack.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky blue toy car drives around a lilac oval racetrack lined with soft white posts, under a blue banner that reads 28 layers. A yellow flag reads first pass on the first lap and second pass on the second lap, then the car stops at a mint finish line. Tapping the track runs both laps again."><figcaption>GLM-5.4 runs 28 layers of the GLM-5 base model twice: a first pass and a second pass, per Z.ai's post of 23 Nov 2026.</figcaption></figure>

A side effect: on a 30B test model, average output length dropped by 10 to 14% on most benchmarks, Z.ai's post of 23 Nov 2026 says, "mostly from shorter chains of thought".

Z.ai gives speeds of up to 200 tokens/s off peak and 70 to 80 tokens/s at peak.

<figure class="mg" data-scene="metronome"><img src="/blog/assets/media/glm-5-4/metronome.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky blue metronome swings fast while a soft white card above it reads up to 200 tokens/s off peak. It then swings slower as the card changes to 70 to 80 tokens/s at peak, and a lilac needle on a mint dial follows each swing. Tapping the metronome switches between the two speeds."><figcaption>Up to 200 tokens/s off peak and 70 to 80 tokens/s at peak, in Z.ai's post of 23 Nov 2026.</figcaption></figure>

## Where can you use GLM-5.4 today?

In five places: the GLM Coding Plan, ZCode, Z.ai Chat, the API and your own servers.

| Where | Status on 24 Dec 2026 | Source |
| --- | --- | --- |
| GLM Coding Plan | Open now, on Lite, Pro and Max | [Coding Plan overview](https://docs.z.ai/devpack/overview) |
| ZCode | Open now | [ZCode site](https://zcode.z.ai/en) |
| Z.ai Chat | Open now | Launch post |
| API | Open now, model code `glm-5.4` | [GLM-5.4 docs](https://docs.z.ai/guides/llm/glm-5.4) |
| Open weights | Out now | [Hugging Face](https://huggingface.co/zai-org/GLM-5.4) |

The docs page says GLM-5.4 "is now available to all GLM Coding Plan users", and that on weekly quota plans its quota "is increased to 1.5× that of GLM-5.3". Plans are listed at [z.ai/subscribe](https://z.ai/subscribe). That page is drawn by JavaScript, so we quote no prices. ZCode's site now calls itself "Z.ai's Official Agent Harness for GLM-5.4", and our [ZCode explainer](/blog/what-is-zcode/) covers the app.

The launch post of 23 Nov still says the API is "Coming Soon" and the weights are planned. Both have shipped since, as the docs and Hugging Face pages show.

<figure class="mg" data-scene="gate"><img src="/blog/assets/media/glm-5-4/gate.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, five soft white metal garden gates stand in a row on a mint path. They swing open one by one under signs reading GLM Coding Plan, ZCode, Z.ai Chat, API and Open weights, each with a mint tag that says Open now. Tapping a gate swings it again and lifts its tag."><figcaption>On 24 Dec 2026 GLM-5.4 is open in all five places, per Z.ai's docs and its Hugging Face page.</figcaption></figure>

## How do you use GLM-5.4 with Claude Code or other agents?

Point the agent at Z.ai's endpoint with a Coding Plan key, then set the model: `glm-5.4[1m]` in Claude Code, `glm-5.4` in Cline. Z.ai's [model switching guide](https://docs.z.ai/devpack/latest-model), read 24 Nov 2026, gives these base URLs:

- Claude Code and Goose (Anthropic compatible): `https://api.z.ai/api/anthropic`
- Codex: `https://api.z.ai/api/v1`
- Other OpenAI compatible tools: `https://api.z.ai/api/coding/paas/v4`

The [Claude Code page](https://docs.z.ai/devpack/tool/claude) covers the base URL and key. To switch models, the guide adds these keys to `~/.claude/settings.json`, and warns not to replace the whole file:

```json
{
  "env": {
    "CLAUDE_CODE_AUTO_COMPACT_WINDOW": "1000000",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-5.4[1m]",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5.4[1m]",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.4[1m]"
  }
}
```

The `[1m]` suffix and the compact window of 1000000 turn on the 1M context. Run `claude`, type `/status`, and the model should read `glm-5.4` or `glm-5.4[1m]`. The `/effort` command sets thinking intensity, and the default is `max`.

Two limits from the [quick start](https://docs.z.ai/devpack/quick-start). The plan "is strictly limited to use within officially supported tools and products", and Coding Plan keys are managed separately from standard API keys. Other agents: see our [Claude Code alternatives](/blog/claude-code-alternatives/).

## Should you switch to GLM-5.4?

Yes if you already pay for a GLM Coding Plan, since it is a settings change. Plain rules:

1. On a GLM Coding Plan: set `glm-5.4[1m]` and compare it with GLM-5.3 on a task from your own repo.
2. Building on an API: use `glm-5.4`; it costs the same as GLM-5.3 on Z.ai's price list.
3. Hosting it yourself: plan for 780 GB of files and read the licence if you sell model access.
4. Short tasks that drag: we think a lower `/effort` setting is the first thing to try, though Z.ai recommends `max` for coding tasks.

Z.ai names one flaw itself. The model "tends to get caught in overly long 'marathon thinking' loops", though Z.ai says that extra reflection "does consistently improve accuracy beyond its parameter count".

Our view: the loop idea is the interesting part, more depth from the same weights. But the comparison with 2T to 3T models is Z.ai's own and its scores sit in images, so judge it on your own work. For another recent launch, see [Mistral Large 4](/blog/mistral-large-4/).

<link rel="stylesheet" href="/blog/assets/media/glm-5-4/motion.css"><script defer src="/blog/assets/media/glm-5-4/motion.js"></script>
