---
title: "Local LLM: Run a Two Agent Research Team on Your Own Computer"
seoTitle: "Local LLM Setup: A Research Team on Ollama"
description: "Run a local LLM with Ollama and gpt-oss:20b, then point two Munder Difflin agents at it to turn three saved notes into a sourced one page brief."
date: 2026-12-11
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "local llm"
secondaryKeywords: ["run llm locally", "local llm setup", "ollama local llm", "best local llm", "local ai agent"]
tags: ["Guides", "tech"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is a local LLM?"
    a: "A language model whose open weights run on your own computer. With Ollama, your apps send prompts to http://localhost:11434 instead of a cloud API."
  - q: "What is the best local LLM for a 16 GB computer?"
    a: "There is no single best one. This guide uses gpt-oss:20b, which Ollama's library lists as a 14GB download with a 128K context window, and whose page says it can run on systems \"with as little as 16GB memory\"."
  - q: "Why does a local agent lose track of a long task?"
    a: "Often the context is too small. Ollama's docs say it defaults to 4k context under 24 GiB of VRAM, and that agents and coding tools \"should be set to at least 64000 tokens\"."
  - q: "Can Munder Difflin agents run on a local LLM?"
    a: "Yes, on the Crush, OpenCode or Pi engines. This guide uses Crush, which starts on the free plan: set its local base URL to http://localhost:11434/v1 and pick the model ollama/gpt-oss:20b."
  - q: "Should I trust the brief a local model writes?"
    a: "Not without reading it. A checker agent marks each line as backed or not, but a person still opens the source notes before the brief goes to anyone."
---

A local LLM is a language model whose open weights run on your own computer, so prompts go to `localhost` instead of a cloud API. This page installs Ollama, pulls `gpt-oss:20b`, points two agents at it, and turns three saved notes into a sourced one page brief. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=local-llm-agent-team&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If it is not installed yet, the [install guide](/blog/how-to-install-and-use-munder-difflin/) covers every step.

## What do you need to run a local LLM?

You need Ollama, one open weights model and enough memory to hold it. This guide uses `gpt-oss:20b`: its [Ollama library page](https://ollama.com/library/gpt-oss) lists "14GB" with a "128K context window" and says it can "run on systems with as little as 16GB memory".

## How do you install Ollama and pull a model?

Run the installer from the [Ollama README](https://github.com/ollama/ollama), pull the model, then try it once.

```bash
# macOS or Linux (Windows PowerShell: irm https://ollama.com/install.ps1 | iex)
curl -fsSL https://ollama.com/install.sh | sh
ollama pull gpt-oss:20b
ollama run gpt-oss:20b
```

Type `/bye` to leave the chat, per the [quickstart](https://docs.ollama.com/quickstart). The API listens at `http://localhost:11434`, with an OpenAI compatible route under `/v1`.

Set the context before agents use it. The [context length page](https://docs.ollama.com/context-length) gives "4k context" under 24 GiB of VRAM and says agents "should be set to at least 64000 tokens": move the slider in the Ollama app's settings or, where that is not possible, start the server with `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. `ollama ps` shows the context in use. More context needs more memory.

## What is the sample input?

One question and three short notes from Juniper Lane Studio, a made up company, saved as text files in a new empty folder, `juniper-notes`.

**Sample input**

```text
question.txt
Which note format should we standardise on: outlines, linked cards or a daily log?

note-a-outline.txt
Team survey: 9 of 12 people use outlines. Fast to skim. Hard to link across projects.

note-b-cards.txt
Pilot: linked cards found a past decision in 4 of 5 searches. Took two afternoons of training.

note-c-daily-log.txt
Help desk review: logs held the most detail, but 3 of 4 follow ups were missed (no tags).
```

## How do you set up the two agents?

Point the Crush engine at Ollama, then add a researcher and a checker on one model. Crush starts on the free plan. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Install Crush with `npm install -g @charmland/crush`, from the [Crush README](https://github.com/charmbracelet/crush).
2. Open **Settings**, at the foot of the sidebar, then **Agents & Models**, where the 0.6.0 [README](https://github.com/HarnessMD/munder-difflin) puts local models. Set Crush's local base URL to `http://localhost:11434/v1` and press **Save**. No key is needed.
3. Open **Agents**, press **Add an agent**, and fill in:
   * **Name**: `Researcher`
   * **Role: what this agent owns**: `Answers research questions from the notes in this folder`
   * **Goal: what done looks like, in one line**: `brief.md answers question.txt, and every line names its source note`
   * **Folder**: `juniper-notes`
   * **Provider**: Crush
   * **Model**: `ollama/gpt-oss:20b`
4. Press **Add agent**. Add a second with the same **Folder**, **Provider** and **Model**:
   * **Name**: `Checker`
   * **Role: what this agent owns**: `Checks brief.md line by line against the notes`
   * **Goal: what done looks like, in one line**: `check.md gives every line of brief.md a verdict`
5. On **Home**, set **To** to `Researcher` and send this brief:

```text
Read question.txt and the three notes in this folder. Write brief.md: the
answer first, then a table (format, strength, weakness, source note). Use
only these notes, name the file after every claim, and edit nothing else.
```

6. When `brief.md` appears, set **To** to `Checker` and send:

```text
Check brief.md against the three notes. Write check.md: one row per line
with the note that backs it and Backed, Not backed or Wrong, then what the
brief left out. Edit nothing else.
```

## What is the sample output?

Two Markdown files in `juniper-notes`, written to match the input above.

**Sample output**

```markdown
<!-- brief.md -->
# Note format for Juniper Lane Studio
Standardise on outlines and add a tag line for follow ups. Outlines are
already used by 9 of 12 people (note-a-outline.txt), and untagged daily
logs missed 3 of 4 follow ups (note-c-daily-log.txt).

| Format | Strength | Weakness | Source |
|---|---|---|---|
| Outlines | Fast to skim | Hard to link across projects | note-a-outline.txt |
| Linked cards | Found a past decision in 4 of 5 searches | Two afternoons of training | note-b-cards.txt |
| Daily log | Most detail | 3 of 4 follow ups missed | note-c-daily-log.txt |

Sources: note-a-outline.txt, note-b-cards.txt, note-c-daily-log.txt
```

```markdown
<!-- check.md -->
| Line in brief.md | Backed by | Verdict |
|---|---|---|
| Standardise on outlines, add a tag line | No note says this | Not backed |
| 9 of 12 people use outlines | note-a-outline.txt | Backed |
| Untagged daily logs missed 3 of 4 follow ups | note-c-daily-log.txt | Backed |
| Outlines row | note-a-outline.txt | Backed |
| Linked cards row | note-b-cards.txt | Backed |
| Daily log row | note-c-daily-log.txt | Backed |

Left out: the brief does not weigh the linked card searches
(note-b-cards.txt) against the outline weakness, linking across projects.
```

### Expected result

You should see both files: `brief.md` with the answer first, a three row table and every source named, and `check.md` with one verdict per line and at least one gap. Your wording and speed will differ. If an agent cannot reach the model, check that Ollama is running and the base URL ends in `/v1`.

## What must a person check?

Every number, against the note it cites. Then decide the lines marked Not backed: the recommendation is a judgement a person owns. We think a checker on the same model shares the researcher's blind spots, so it narrows your reading but does not replace it. A person reviews the brief before it goes to a client.

## How do you run it again?

With a schedule. Open **Automations**, press **New automation**, then **Schedule**. Set **Label** to `weekly notes brief`, **When** to **Weekly** (pick the days and the time), **Sends to** to `Researcher`, and paste the first brief as the **Message**. Turn the switch on and press **Save**, then add one for `Checker` an hour later. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) notes these run while the app is open.

## What else can the same setup do?

Other jobs for the same setup:

* [Playwright MCP: Have an AI Agent Test Your Sign Up Form](/blog/playwright-mcp/)
* [Physical AI: What It Is, and a Weekly Watch Two Agents Keep](/blog/physical-ai/)
* [LM Studio vs Ollama: Which to Install, and the First Commands](/blog/lm-studio-vs-ollama/)
* [A2A Protocol: Draft and Check an Agent Card With Two AI Agents](/blog/a2a-protocol/)

## Where do you get the app?

[Download Munder Difflin](https://harnessmd.com/download?src=local-llm-agent-team&cta=end) and start with the sample folder above.

## Sources

* [Ollama README](https://github.com/ollama/ollama), read 11 Dec 2026
* [Ollama quickstart](https://docs.ollama.com/quickstart), read 11 Dec 2026
* [Ollama context length](https://docs.ollama.com/context-length), read 11 Dec 2026
* [gpt-oss on the Ollama library](https://ollama.com/library/gpt-oss), read 11 Dec 2026
* [Crush README](https://github.com/charmbracelet/crush), read 11 Dec 2026
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026
