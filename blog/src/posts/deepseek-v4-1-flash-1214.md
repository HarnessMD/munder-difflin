---
title: "DeepSeek V4.1 Flash 1214: What Changed, the Price and Agent Setup"
description: "DeepSeek V4.1 Flash 1214, released 14 Dec 2026: parallel tool calls, computer use, DeepSeek's benchmarks, the unchanged API price and agent setup."
date: 2026-12-14
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "deepseek v4.1 flash 1214"
secondaryKeywords: ["deepseek-v4.1-flash-1214", "deepseek flash 1214", "deepseek v4.1 flash 1214 price", "deepseek computer use", "deepseek flash claude code", "deepseek v4.1 flash 1214 benchmarks"]
tags: ["Concepts", "AI Agents", "Open Source"]
faq:
  - q: "What is DeepSeek V4.1 Flash 1214?"
    a: "It is DeepSeek's second update to V4.1 Flash, announced on 14 Dec 2026 and live across DeepSeek's web app, mobile app and API. The model card says it builds on V4.1 Flash and V4.1 Flash 1017 and that it \"still trails leading proprietary models\". The weights are on Hugging Face under the MIT License."
  - q: "Did the price change for DeepSeek V4.1 Flash 1214?"
    a: "No. DeepSeek's change log says \"The API calling method and pricing remain unchanged\". On 14 Dec 2026 its pricing page listed deepseek-flash at $0.15 per million input tokens on a cache miss and $0.60 per million output tokens off peak, and twice that at peak hours."
  - q: "What is new in DeepSeek V4.1 Flash 1214 compared with 1017?"
    a: "DeepSeek names three things: parallel tool calls that cut waiting while total output length stays about the same, computer use for long tasks, and stronger project building. Its own figures put Terminal-Bench 4.1 at 61.1, up from 39.2 for the 1017 snapshot."
  - q: "Can DeepSeek V4.1 Flash 1214 use my computer?"
    a: "Yes, through an agent that supports computer use. DeepSeek's guide says 1214 and later models support it and that 1017 and V4 Pro are not recommended for it. DeepSeek Harness and Codex have it built in; Claude Code and Cursor need an MCP server such as the one DeepSeek Harness ships."
  - q: "How do I use DeepSeek V4.1 Flash 1214 in Claude Code?"
    a: "Point Claude Code at https://api.deepseek.com/anthropic with your DeepSeek API key and set the model names to deepseek-flash, as DeepSeek's Claude Code guide shows. The name deepseek-flash now serves the 1214 model, so a setup made for 1017 needs no change."
---

DeepSeek V4.1 Flash 1214 is an upgrade at no extra cost for anyone already on deepseek-flash: the same API name and price, with DeepSeek's own figures showing large gains on agent tasks and new computer use. DeepSeek announced it on 14 Dec 2026 and says it is "now live across Web, App & API". Checked 14 Dec 2026.

Models like this need an agent around them. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its agents run on engines such as Claude Code, Codex and Gemini CLI; start with our [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is DeepSeek V4.1 Flash 1214?

It is DeepSeek's second update to V4.1 Flash. The [model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) calls it "an upgraded release building on DeepSeek-V4.1-Flash and DeepSeek-V4.1-Flash-1017, systematically addressing key limitations from earlier versions." It claims performance "on par with open-source models several times its size, though it still trails leading proprietary models." DeepSeek's [change log](https://api-docs.deepseek.com/updates/) adds that V4.1 Flash "was jointly trained on NVIDIA and Ascend 950DT GPUs".

| Detail | DeepSeek V4.1 Flash 1214 (14 Dec 2026) |
| --- | --- |
| Licence | MIT, for the repository and the weights |
| Size | 763B parameters, per Hugging Face |
| Context | 1M tokens |
| Max output in the API | 384K tokens |
| API name | deepseek-flash, unchanged |
| Recommended sampling | temperature 1.0, top_p 1.0, max_tokens of at least 256K |

On [Hacker News](https://news.ycombinator.com/item?id=50889013) the release post had more than 1,000 points on 14 Dec. The weights are open, but a 763B model is server class, so most people will meet it through the API.

## What changed since V4.1 Flash 1017?

Speed on long tasks changed most. The model card says the new model "keeps total output length comparable while using parallel tool calling to substantially reduce tool-call round trips and wait time". In plain terms, an agent can ask for several files or searches in one turn instead of waiting on each in a row.

<figure class="mg" data-scene="relay"><img src="/blog/assets/media/deepseek-v4-1-flash-1214/relay.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white desk, three blue envelopes labelled tool call leave a lilac outbox one at a time for 1017, each waiting for a mint reply card. A switch flips to 1214 and all three envelopes fly out together and the replies return at once."><figcaption>Parallel tool calls, as DeepSeek describes them for 1214.</figcaption></figure>

Three more changes, from DeepSeek's own pages:

* **Computer use.** The change log says the model "can operate the computer in the background, read screen information and carry out a series of operations to complete the task" once granted permissions. The [computer use guide](https://api-docs.deepseek.com/guides/computer_use/) says 1017 and V4 Pro "were not specifically trained for computer use tasks and are not recommended."
* **Project building.** DeepSeek cites building projects "from scratch with fewer prompts", including 3D modelling and rebuilding dynamic scenes from video.
* **A chat template.** Our [1017 page](/blog/deepseek-v4-1-flash-1017/) noted that release shipped no Jinja template. The 1214 repo includes `chat_template.jinja` "for reference only"; the Python encoding folder stays authoritative.

## How does it score?

DeepSeek's table compares 1214 with 1017 and with models it labels Minimax M4, Kimi K3.1 Pro, GPT 6.2 Sol and Claude Opus 5.5. These are the vendor's own figures:

| Benchmark | 1214 | 1017 | Claude Opus 5.5 |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 | 61.1 | 39.2 | 66.4 |
| Terminal-Bench Science 0.1 | 46.5 | 11.3 | 63.3 |
| SWE-sweep | 13.1 | 4.9 | 10.1 |
| OSWorld V2.1 | 83.3 | 74.9 | 87.2 |
| THU-ResearchMath | 65.7 | 42.7 | 81.3 |

<figure class="mg" data-scene="jars"><img src="/blog/assets/media/deepseek-v4-1-flash-1214/jars.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two glass jars fill with sky blue liquid for Terminal-Bench 4.1: the 1017 jar stops at 39.2 and the 1214 jar rises to 61.1 with a yellow lid. A button steps the jars through Terminal-Bench Science 0.1 and THU-ResearchMath."><figcaption>Three rows from DeepSeek's model card table, 14 Dec 2026.</figcaption></figure>

DeepSeek notes that coding agent scores "are evaluated using the Claude Code harness". Its OSWorld scores for 1214, 1017 and Opus 5.5 come from an offline subset of 82 tasks, and THU-ResearchMath is "a private benchmark from Tsinghua University comprising 65 research-level mathematics problems." SWE-sweep is the one row where 1214 leads the whole table.

## How much does DeepSeek V4.1 Flash 1214 cost?

Nothing changed. The [pricing page](https://api-docs.deepseek.com/quick_start/pricing) lists the model version for deepseek-flash as DeepSeek-V4.1-Flash-1214, with these rates per million tokens on 14 Dec 2026:

| deepseek-flash | Off peak | Peak |
| --- | --- | --- |
| Input, cache hit | $0.003 | $0.006 |
| Input, cache miss | $0.15 | $0.30 |
| Output | $0.60 | $1.20 |

DeepSeek says "Off-peak rates are half of the peak rates." Peak hours are 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday through Friday, excluding Chinese public holidays. These are the same rates our 1017 page recorded on 17 Oct.

<figure class="mg" data-scene="tag"><img src="/blog/assets/media/deepseek-v4-1-flash-1214/tag.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A yellow price tag on a string reads deepseek-flash, $0.15 input and $0.60 output per million tokens. A sky blue label slides from 1017 to 1214 while the prices stay put. A button flips the tag to peak rates, $0.30 and $1.20."><figcaption>DeepSeek's API price for deepseek-flash on 14 Dec 2026.</figcaption></figure>

## How do you use it with agents?

The same way as 1017, because the name did not change. DeepSeek's [Claude Code guide](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code) sets these variables before you run claude in a project:

```bash
export ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic
export ANTHROPIC_AUTH_TOKEN=<your DeepSeek API Key>
export ANTHROPIC_MODEL=deepseek-flash[1m]
export ANTHROPIC_DEFAULT_OPUS_MODEL=deepseek-flash[1m]
export ANTHROPIC_DEFAULT_SONNET_MODEL=deepseek-flash[1m]
export ANTHROPIC_DEFAULT_HAIKU_MODEL=deepseek-flash
export CLAUDE_CODE_SUBAGENT_MODEL=deepseek-flash
export CLAUDE_CODE_EFFORT_LEVEL=max
export CLAUDE_CODE_AUTO_COMPACT_WINDOW=786432
```

For computer use, the guide says Codex works "out of the box": type @computer in the message box. Claude Code and Cursor "need an MCP server": DeepSeek Harness installs a dsh command, and you add it to Claude Code as the dsh_cua MCP server. Computer use "supports macOS 14 or later and Windows 11 x64". The guide also says to check that an app's terms of use allow you to automate it.

<figure class="mg" data-scene="desk"><img src="/blog/assets/media/deepseek-v4-1-flash-1214/desk.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white app window opens on a sky blue desktop. A yellow pointer clicks a field, types and presses a mint button, while a lilac label reads dsh_cua MCP server. A button replays the three steps one by one."><figcaption>Computer use through an MCP server, as DeepSeek's guide sets it up.</figcaption></figure>

If you want the model without DeepSeek Harness, our page on [DeepSeek Harness alternatives](/blog/deepseek-harness-alternatives/) sorts the options, and [Claude Code Router](/blog/claude-code-router/) covers sending several providers through one endpoint. For local runtimes and engine settings, see [running Munder Difflin on open models](/blog/run-munder-difflin-on-open-models/).

Our view: for agent work the parallel tool calls matter more than any single score, because waiting on tools is where long tasks lose their time.

<link rel="stylesheet" href="/blog/assets/media/deepseek-v4-1-flash-1214/motion.css"><script defer src="/blog/assets/media/deepseek-v4-1-flash-1214/motion.js"></script>
