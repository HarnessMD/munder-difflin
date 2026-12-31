---
title: "What Is Hindsight? AI Memory for Agents, Privacy, and Hindsight vs Mem0"
seoTitle: "What Is Hindsight? AI Memory, Privacy and vs Mem0"
description: "Hindsight gives Claude Code and Codex a memory between sessions. What it saves, where the text goes, what it costs, vs Mem0, and when a file is enough."
date: 2026-12-31
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "hindsight ai memory"
secondaryKeywords: ["hindsight memory", "hindsight ai", "hindsight github", "hindsight vs mem0", "mem0 alternatives"]
tags: ["Concepts", "Memory", "Open Source", "Claude Code"]
faq:
  - q: "Is Hindsight free?"
    a: "The software is free and open source under the MIT licence, and you can host it yourself. You then pay for the model that reads your text, unless a local one does. Hindsight Cloud charges by use; its price page, read 27 Dec 2026, gives new accounts $5 of credit."
  - q: "Does Hindsight send my data anywhere?"
    a: "It depends on the setup. In its package for coding agents the default is Hindsight Cloud, so the text goes to Hindsight's servers. With a local database it still goes to the model provider that pulls out the facts, unless you set a local model."
  - q: "Can Hindsight run fully on local models?"
    a: "Its docs, read 27 Dec 2026, list Ollama, LM Studio and llama.cpp for the language model, and the embedding model and reranker run locally by default after a first download. What Hindsight recalls still goes to your agent's own model."
  - q: "Is Hindsight better than Mem0?"
    a: "The makers' scores don't settle it: on LongMemEval each reports between 94 and 95% for its own system. For Claude Code or Codex with memory on your own machine, Hindsight is our pick, because Mem0's own plugins for both need a Mem0 Platform account."
  - q: "Is Vectorize the same company as Hindsight AI?"
    a: "Yes. The README, read 27 Dec 2026, says Vectorize is now Hindsight AI. The npm packages still carry the name vectorize-io."
---

Hindsight is an open source memory server for AI agents: it turns past sessions into facts your agent can look up next time. In its package for coding agents, the default home for that text is Hindsight's cloud. For engineers who want Claude Code or Codex to remember between sessions. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-hindsight&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Hindsight AI memory, and what does it save?

It is a server that stores facts: a model reads your text and writes them down, and your agent searches them later. The [README](https://github.com/hindsightai/hindsight), read 27 Dec 2026, calls the three steps retain, recall and reflect.

For coding agents there is one package. Unless you change its settings, the [docs](https://hindsight.ai/oss/sdks/integrations/coding-agents) say, it runs in every project and saves:

* **your sessions:** what you and the agent said, plus short lines for tool calls, which can carry command arguments;
* **recent commit messages,** not the diffs;
* **a survey of the codebase,** which Claude Code or Codex runs at the first session and again after 20 new commits.

By default, each repo gets one store, called a bank and named after the repo's folder, so two repos with the same folder name share one. All your agents on a repo share its bank.

<figure class="mg" data-scene="jam"><img src="/blog/assets/media/what-is-hindsight/jam.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In an office kitchen an agent feeds a very long paper roll, labelled yesterday's session, into a jam pot and turns the crank. Small glass jars come out, labelled facts, and the paper is folded into a box under the shelf. The jars go on three shelves, each with its own folder sign, labelled one bank per repo. The next morning another agent opens a jar and starts to work. Tapping the scene plays it again."><figcaption>Yesterday's session goes in, facts come out. One bank per repo.</figcaption></figure>

## Where does the saved text go?

To Hindsight's cloud by default, once you give it an API token. The installer asks when you run it in a terminal. The choices, from the same docs and the [models page](https://hindsight.ai/oss/developer/models), read 27 Dec 2026:

| Setup | Where memory is stored | What reads your text |
| --- | --- | --- |
| Hindsight Cloud (default) | Hindsight's servers | Hindsight's service |
| Local daemon | A local database on your machine | Your model provider: the first API key it finds for OpenAI, Anthropic, Gemini or Groq, otherwise Claude Code |
| Your own server | That server | Your model provider, OpenAI unless you change it |
| Daemon or own server, with Ollama for example | As above | A local model |

<figure class="mg" data-scene="chute"><img src="/blog/assets/media/what-is-hindsight/chute.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent puts a letter capsule into an office tube post. First it shoots up through the roof to a white cloud, labelled Hindsight Cloud. Then the agent turns a lever and the capsule lands in a cabinet labelled a local database, but a side tube shoots a copy out through the wall, labelled your model provider. Last, a small robot with reading glasses, labelled a local model, corks the side tube and reads the copy itself. Tapping the scene plays it again."><figcaption>Hindsight Cloud, or a local database whose text still goes to your model provider, or a local model.</figcaption></figure>

So "local" is half the answer: with the daemon, an `OPENAI_API_KEY` in your shell is enough to send session text to OpenAI, unless you name another provider. Three more points:

* **Secrets.** [Memory Defense](https://hindsight.ai/oss/developer/memory-defense), a filter for known kinds of keys, card numbers and US social security numbers, is off until you set a policy for a bank, and it covers only what is saved after that. On the cloud, ask first: the price page lists it for Enterprise only.
* **Recalled facts** go to your agent's own model.
* **Updates.** The package checks npm once a day and updates itself, unless you set `autoUpdate` to `false`.

## How do you connect it to Claude Code or Codex?

Install the package and name the place yourself. Close running agents first:

```bash
# optional, to let a local Ollama model (default gemma3:12b) read the text:
# export HINDSIGHT_API_LLM_PROVIDER=ollama

npx @vectorize-io/hindsight-coding-agents install claude-code --server daemon
# for Codex, write codex instead of claude-code
```

Read the line where the installer names the model provider it found. If you chose Ollama, set that variable in every shell that starts your agent. A daemon that is already running keeps its old provider until you stop it. The daemon needs `uv` and, on a Mac, a current Rust toolchain. For Codex, the installer turns hooks on itself, or tells you to add `hooks = true` under `[features]`.

Before you open your agent, limit memory to the projects you choose. In `~/.hindsight/coding-agent.json`, right after the opening brace, add:

```json
"optInOnly": true,
"optInPaths": ["~/work/my-project"],
```

To take it out, run the package with `uninstall claude-code`. The saved memory stays: delete the bank on the server too. The older Claude Code plugin is retired, the docs say.

## What does Hindsight cost?

Nothing for the software: it is MIT licensed. You pay for the model that reads your text. On Hindsight Cloud, the [price page](https://hindsight.ai/pricing), read 27 Dec 2026, lists $10 per million tokens to save (the billing page adds $0.10 per million for live sessions), $0.75 per million to recall and $0.05 per reflect call or mental model refresh, plus storage after 30 days. By default, each new coding session starts with a reflect, and each repo gets five pages, [billed as mental models](https://docs.hindsight.ai/cloud/billing/), that refresh up to hourly.

## Hindsight or Mem0?

For Claude Code or Codex with memory on your own machine, Hindsight. For your own app, try both on your own data. From both makers' pages, read 27 Dec 2026:

| | Hindsight | [Mem0](https://github.com/mem0ai/mem0) |
| --- | --- | --- |
| Licence | MIT | Apache 2.0 |
| Its own plugin for Claude Code and Codex | Cloud, your server or a local daemon | Needs a [Mem0 Platform](https://docs.mem0.ai/integrations/claude-code) account |
| Self-hosted, by default | OpenAI model, local embeddings | OpenAI model and OpenAI embeddings |
| Usage statistics when self-hosted | None, says its price page | [On by default](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) in the Python library; `MEM0_TELEMETRY=False` stops them |
| Its own LongMemEval score | 94.6 | 94.4, on its managed platform |

**Read the scores with care.** Hindsight's [board](https://benchmarks.hindsight.ai/benchmarks) gives Mem0 67.6, close to what Mem0 lists for its older version and far from the 94.4 it reports now. Hindsight's README says "research collaborators" at Virginia Tech and The Washington Post independently reproduced its results; people from both are also authors of [its paper](https://arxiv.org/abs/2512.12818).

For coding, the maker's own test is more useful. Over 61 tasks, agents solved 60 or 61 with or without memory. What fell was corrections: from 0.85 to 0.36 per task in Claude Code. In that test, memory saved corrections, not tasks.

## When is a plain memory file enough?

When one project, one agent and a page or two of rules cover it. You may already have what you need:

* **Claude Code** reads `CLAUDE.md` in every session and [keeps its own notes](https://code.claude.com/docs/en/memory), on by default in local sessions, as markdown on your machine.
* **Codex** reads `AGENTS.md`. Its [local memories](https://learn.chatgpt.com/docs/customization/memories) are off by default.

Stay with files if you want to read, edit and commit every line, or if session text may not go to one more company and you won't run a local model. Try Hindsight when you have many repos, several agents, and decisions buried in months of old sessions. Either way, keep the rules that must hold in the file.

<figure class="mg" data-scene="truck"><img src="/blog/assets/media/what-is-hindsight/truck.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A huge removal truck with an agent at the wheel backs up to an engineer who holds one small notebook. The engineer puts it into a shirt pocket, labelled one memory file, and walks off. Then four agents come out of the next door with tall stacks of notebooks, labelled many repos, several agents. They fill the truck and it drives away. Tapping the scene plays it again."><figcaption>One memory file fits in a pocket. Many repos, several agents: now the truck makes sense.</figcaption></figure>

See [`CLAUDE.md` best practices](/blog/claude-md-best-practices/) for what belongs in the file, and [context rot](/blog/context-rot/) for why more text can hurt.

[Munder Difflin](https://harnessmd.com/download?src=what-is-hindsight&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

Hindsight: [README](https://github.com/hindsightai/hindsight), [coding agents](https://hindsight.ai/oss/sdks/integrations/coding-agents), [prices](https://hindsight.ai/pricing). Mem0: [README](https://github.com/mem0ai/mem0), [Claude Code plugin](https://docs.mem0.ai/integrations/claude-code). All read 27 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/what-is-hindsight/motion.css"><script defer src="/blog/assets/media/what-is-hindsight/motion.js"></script>
