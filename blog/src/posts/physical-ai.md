---
title: "Physical AI: What It Is, and a Weekly Watch Two Agents Keep"
seoTitle: "Physical AI Explained, Plus a Weekly News Digest"
description: "What physical AI is, from NVIDIA, Hugging Face and Google DeepMind pages, and how two agents turn five first party pages into a dated digest every Monday."
date: 2026-12-11
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "physical ai"
secondaryKeywords: ["what is physical ai", "physical ai examples", "open source robotics ai", "physical ai news"]
tags: ["Guides", "tech"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is physical AI?"
    a: "AI that lets machines act in the real world. NVIDIA's glossary says it \"enables autonomous machines, such as robots in factories and robotaxis, to perceive, understand, and perform complex actions in the physical world\"."
  - q: "How is physical AI different from generative AI?"
    a: "NVIDIA's glossary puts it this way: \"Generative AI creates content such as text, images, and code, while physical AI helps autonomous machines perceive, reason about, and act in the real world.\""
  - q: "What are physical AI examples?"
    a: "NVIDIA lists robotics, autonomous vehicles and robotaxis, and industrial AI and manufacturing. Projects you can open today include Hugging Face LeRobot, NVIDIA Isaac GR00T N1.7 and Google DeepMind Gemini Robotics."
  - q: "Is physical AI open source?"
    a: "Some of it. The LeRobot README shows an Apache 2.0 licence. The Isaac GR00T README says its code is under Apache 2.0 and its model weights under the NVIDIA Open Model License, so GR00T is open weights. The Gemini Robotics page does not say it is open."
  - q: "How do I follow physical AI news without reading every page?"
    a: "Keep a fixed list of first party pages, have one agent write a dated digest from them every Monday, have a second agent check each line against its page, and read the digest yourself before you share it."
---

Physical AI is AI that lets machines such as robots and robotaxis sense, reason about and act in the real world. This page turns that into one weekly task: a list of five first party pages goes in, two agents read them, and a dated digest comes out every Monday. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=physical-ai&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If it is not installed yet, start with [How to Install Munder Difflin 0.6.0](/blog/how-to-install-and-use-munder-difflin/).

## What is physical AI?

Physical AI is AI that controls a machine in the physical world, not text on a screen. NVIDIA's [glossary page](https://www.nvidia.com/en-us/glossary/generative-physical-ai/) says it "enables autonomous machines, such as robots in factories and robotaxis, to perceive, understand, and perform complex actions in the physical world".

The same page draws the line with generative AI: "Generative AI creates content such as text, images, and code, while physical AI helps autonomous machines perceive, reason about, and act in the real world." It adds that physical AI "combines AI models, real-world data, simulation, and accelerated computing".

## What are physical AI examples you can open today?

NVIDIA's glossary says physical AI applications "span robotics, autonomous vehicles and robotaxis, and industrial AI and manufacturing". Three first party pages show where the work is.

* **Hugging Face LeRobot.** The [README](https://github.com/huggingface/lerobot) says it "aims to provide models, datasets, and tools for real-world robotics in PyTorch", with "Comprehensive support for the open-source ecosystem to democratize physical AI". Its badge shows Apache 2.0. The latest [release](https://github.com/huggingface/lerobot/releases) is v0.7.1, published 10 Dec 2026.
* **NVIDIA Isaac GR00T.** The [README](https://github.com/NVIDIA/Isaac-GR00T) calls GR00T N1.7 "an open vision-language-action (VLA) model for generalized humanoid robot skills". It says "the code is released under Apache 2.0 and the model weights under the NVIDIA Open Model License", which makes it open weights.
* **Google DeepMind Gemini Robotics.** The [page](https://deepmind.google/models/gemini-robotics/) lists Gemini Robotics 2.5, "Our most advanced VLA model", Gemini Robotics ER 2, an "embodied reasoning model", and Gemini Robotics On-Device 2, "optimized to run locally on robotic devices". It does not say the models are open.

Our view: these pages change often, so a fixed weekly read suits an agent.

## What goes into the weekly watch?

One file, `sources.md`, listing the pages to read and nothing else. Put it in a new empty folder, for example `physical-ai-watch`, as the install guide advises.

Sample input (`sources.md`):

```markdown
# Physical AI watch: pages to read every Monday
1. LeRobot README: https://github.com/huggingface/lerobot
2. LeRobot releases: https://github.com/huggingface/lerobot/releases
3. Isaac GR00T README: https://github.com/NVIDIA/Isaac-GR00T
4. Gemini Robotics: https://deepmind.google/models/gemini-robotics/
5. NVIDIA physical AI glossary: https://www.nvidia.com/en-us/glossary/generative-physical-ai/
Rule: read only these pages. No news sites, no social posts.
```

## How do you set up the two agents?

You add a Watcher that writes the digest and a Checker that reads it against the pages. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name**: `Watcher`. **Role: what this agent owns**: `Reads the pages in sources.md and writes the weekly digest`. **Goal: what done looks like, in one line**: `digest.md has one dated line per source, with link and licence`.
3. **Folder**: `physical-ai-watch`. Pick a **Provider** and **Model**, then press **Add agent**.
4. Press **Add an agent** again. **Name**: `Checker`. **Role: what this agent owns**: `Checks the digest against the pages in sources.md`. **Goal: what done looks like, in one line**: `check.md marks every digest line matches or does not match`.
5. **Folder**: the same `physical-ai-watch`, so it reads the Watcher's file. Pick a **Provider** and **Model**, ideally another engine, and press **Add agent**.
6. On **Home**, leave **To** on your orchestrator and send the brief below.

```text
In physical-ai-watch, Watcher reads every URL in `sources.md` and writes
`digest.md`: today's date, then one line per source: what changed since
the last digest, the link, and "open source", "open weights" or "not
stated", as the page says. A page that fails: "not loaded". Then Checker
reopens each page and writes `check.md`, marking each line "matches" or
"does not match" with the page's words. Do not edit `sources.md`.
```

Your orchestrator turns this into cards on **Tasks** and hands them to the two agents. The agents need a tool that reads web pages. If they have none, add an MCP server that does ([Bringing Your MCP Servers and Skills Into a Hive of Agents](/blog/mcp-and-skills-in-a-hive/) explains how agents pick them up), or save each page as a file in `physical-ai-watch` and list those file names in `sources.md`.

## What does the digest look like?

A short dated file with one line per source, the link and the licence wording. The sample below was written for this page; it is not from a run, and your digest will differ.

Sample output (`digest.md`):

```markdown
# Physical AI watch, Monday 14 Dec 2026
- LeRobot README: model table unchanged.
  https://github.com/huggingface/lerobot. Open source (Apache 2.0).
- LeRobot releases: v0.7.1; first breaking change "Trackio on by
  default". https://github.com/huggingface/lerobot/releases. Open source.
- Isaac GR00T: still leads with N1.7 General Availability.
  https://github.com/NVIDIA/Isaac-GR00T. Open weights (NVIDIA Open
  Model License); code Apache 2.0.
- Gemini Robotics: 2.5, ER 2, On-Device 2; no new model.
  https://deepmind.google/models/gemini-robotics/. Not stated.
- NVIDIA glossary: definition unchanged.
  https://www.nvidia.com/en-us/glossary/generative-physical-ai/. Not stated.
```

`check.md` holds the same five lines, each marked "matches" or "does not match".

## What must a person check?

Open every line marked "does not match" and read that page yourself. Before the digest goes to anyone, also check:

* **Licence words.** "Open source" and "open weights" must match the page. A weights licence is not an open source code licence.
* **"Not loaded" lines.** A failed page means no news, not no change.

## How do you run it every Monday?

With one schedule in **Automations** that sends the same brief each week.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: `Physical AI watch`.
3. **When**: **Weekly**. A new schedule starts on weekdays at 09:00, so tap the day letters until only M, Monday, is on, and set 08:00.
4. **Sends to**: keep your orchestrator.
5. **Message**: paste the brief above.
6. Turn the switch on and press **Save**.

Each run lands in **Inbox**, on your orchestrator's thread. A saved schedule on your computer needs the computer on with the app open. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers missed runs and temps.

## Where do you go from here?

Keep the source list short and first party. To run the same pair on a model on your own computer, [Local LLM: Run a Two Agent Research Team on Your Own Computer](/blog/local-llm-agent-team/) walks through it.

[Download Munder Difflin](https://harnessmd.com/download?src=physical-ai&cta=end) and set up the watch this Monday.

## Sources

* NVIDIA, [What Is Physical AI?](https://www.nvidia.com/en-us/glossary/generative-physical-ai/), read 11 Dec 2026.
* Hugging Face, [LeRobot README](https://github.com/huggingface/lerobot) and [latest release](https://github.com/huggingface/lerobot/releases/tag/v0.7.1), read 11 Dec 2026.
* NVIDIA, [Isaac GR00T README](https://github.com/NVIDIA/Isaac-GR00T), read 11 Dec 2026.
* Google DeepMind, [Gemini Robotics](https://deepmind.google/models/gemini-robotics/), read 11 Dec 2026.
