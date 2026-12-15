---
title: "LM Studio vs Ollama: Which to Install, and the First Commands"
seoTitle: "LM Studio vs Ollama: Which Local Model App to Install"
description: "LM Studio vs Ollama from their own docs: interface, model formats, server port, free terms and platforms, then two agents write a decision note for your laptop."
date: 2026-12-11
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "lm studio vs ollama"
secondaryKeywords: ["ollama vs lm studio", "lm studio or ollama", "lm studio ollama difference", "best local llm app"]
tags: ["Guides", "tech"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Is LM Studio or Ollama better?"
    a: "Neither in general. Ollama suits a model server you drive from the terminal; LM Studio suits a desktop app with a chat window and a server switch. Your machine and what you want to run decide it."
  - q: "What port do LM Studio and Ollama use?"
    a: "Ollama's FAQ says it \"binds 127.0.0.1 port 11434 by default\". LM Studio's OpenAI compatibility examples \"assume the server port is 1234\"."
  - q: "Are LM Studio and Ollama free?"
    a: "LM Studio's makers write that it \"is free to use both at home and at work\". Ollama's GitHub repository carries the MIT License."
  - q: "Do they run on an Intel Mac?"
    a: "LM Studio's docs say \"Intel-based Macs are currently not supported\". Ollama's macOS page lists \"x86 (CPU only)\" on macOS Sonoma (v14) or newer."
  - q: "Can Munder Difflin agents use either one?"
    a: "Yes. Its README says local models \"(Ollama, LM Studio, vLLM) go in Settings → Agents & Models\"."
---

Pick Ollama for a model server you drive from the terminal, and LM Studio for a desktop app with a chat window and a server switch. This page compares both from their own docs, then two agents turn a laptop spec file into `decision.md` with the first commands. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=lm-studio-vs-ollama&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What is the difference between LM Studio and Ollama?

LM Studio is a desktop app first; Ollama is a command line and server first. Each row comes from the vendor's pages.

| | LM Studio | Ollama |
|---|---|---|
| Interface | Desktop app with chat; the `lms` CLI ships with it | `ollama` in a terminal, or its app |
| Model formats | llama.cpp (GGUF); MLX on Apple Silicon | Library at ollama.com; imports GGUF and Safetensors |
| Local server | Developer tab, or `lms server start`; examples use port 1234 | 127.0.0.1 port 11434 by default |
| Free terms | Free at home and at work | MIT License |
| Platforms | Apple Silicon Macs, Windows x64 and ARM, Linux x64 and ARM64 | macOS, Windows, Linux, Docker |

* LM Studio's [docs](https://lmstudio.ai/docs/app) say it "supports running LLMs on Mac, Windows, and Linux using llama.cpp" and, on Apple Silicon, "Apple's MLX". Its [server page](https://lmstudio.ai/docs/developer/core/server) says to "toggle the \"Start server\" switch" or run `lms server start`, and the [OpenAI compatibility page](https://lmstudio.ai/docs/developer/openai-compat) notes its examples "assume the server port is 1234".
* The [system requirements](https://lmstudio.ai/docs/app/system-requirements) ask for "macOS 14.0 or newer" and say "Intel-based Macs are currently not supported".
* Its makers [write](https://lmstudio.ai/blog/free-for-work) that "LM Studio is free to use both at home and at work".
* Ollama's [FAQ](https://docs.ollama.com/faq) says it "binds 127.0.0.1 port 11434 by default". Its [README](https://github.com/ollama/ollama) gives install commands per system, and its [license](https://github.com/ollama/ollama/blob/main/LICENSE) is the MIT License.
* The [macOS page](https://docs.ollama.com/macos) asks for "MacOS Sonoma (v14) or newer" on "Apple M series (CPU and GPU support) or x86 (CPU only)". The [import page](https://docs.ollama.com/import) covers Safetensors and GGUF.

Our view: with no chat window wanted, Ollama is less to learn.

## What is the sample input?

One spec file for a fictional laptop at Juniper Lane Studio, a made up company.

**Sample input**

```text
machine.md
Owner: Rowan Vale, Juniper Lane Studio
Laptop: MacBook Air, Apple M2
Memory: 16 GB
Disk: 512 GB, 80 GB free
OS: macOS 15
Wants: one model served on localhost for two agents, started
from the terminal. No chat window needed. Comfortable in a shell.
Later: maybe a chat window to try models.
```

## How do you set up the agents?

Make a new empty folder, `model-pick`, add the files, then add a doer and a checker. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Put `machine.md` in `model-pick`. Paste the text of the LM Studio pages in Sources into `lmstudio-docs.txt`, and the Ollama pages into `ollama-docs.txt`.
2. Open **Agents**, press **Add an agent**, and fill in:
   * **Name**: `Scout`
   * **Role: what this agent owns**: `Compares local model apps from saved docs`
   * **Goal: what done looks like, in one line**: `decision.md names one app for machine.md, with sources`
   * **Folder**: `model-pick`
   * **Provider**: Claude Code
   * **Model**: your pick
3. Press **Add agent**. Add a second with the same **Folder** and **Provider**:
   * **Name**: `Checker`
   * **Role: what this agent owns**: `Checks decision.md against the input files`
   * **Goal: what done looks like, in one line**: `check.md gives every claim a verdict`
4. On **Home**, set **To** to `Scout` and send:

```text
Read machine.md, lmstudio-docs.txt and ollama-docs.txt. Write compare.md:
interface, model formats, server port, free terms and platforms, naming
the file behind each row. Then write decision.md: which one to install,
why in 3 numbered lines, the first 3 commands, and what to check. Use
only these files. Edit nothing else.
```

5. When `decision.md` appears, set **To** to `Checker` and send:

```text
Check compare.md and decision.md against machine.md and the two docs
files. Write check.md: one row per claim, the file that backs it, and
Backed, Not backed or Wrong. Then list what decision.md left out.
```

## What is the sample output?

Files in `model-pick`, written to match the input; `compare.md` holds a table like the one at the top. As [harnessmd.com](https://harnessmd.com/) puts it, "Agents, memory and tasks are plain files on your computer." Your own output will differ.

**Sample output**

```markdown
<!-- decision.md -->
# Install: Ollama
1. machine.md wants a terminal served model on localhost; Ollama
   binds 127.0.0.1 port 11434 by default (ollama-docs.txt).
2. Apple M2 on macOS 15 meets both apps' floor of macOS 14.
3. gemma4:12b is 7.7GB to 8.0GB (ollama-docs.txt), which leaves
   room in 16 GB for the agents.

First 3 commands
curl -fsSL https://ollama.com/install.sh | sh
ollama run gemma4:12b
ollama ps

Check
- ollama ps: PROCESSOR should read 100% GPU.
- 80 GB free; models "can be tens to hundreds of GB".
```

```markdown
<!-- check.md -->
| Claim | Backed by | Verdict |
|---|---|---|
| Terminal, localhost wanted | machine.md | Backed |
| Port 11434 by default | ollama-docs.txt | Backed |
| macOS 14 floor, both apps | lmstudio-docs.txt, ollama-docs.txt | Backed |
| gemma4:12b is 7.7GB to 8.0GB | ollama-docs.txt | Backed |
| Leaves room for the agents | No file says this | Not backed |
| The 3 commands | ollama-docs.txt | Backed |
| 100% GPU; tens to hundreds of GB | ollama-docs.txt | Backed |

Left out: machine.md says "Later: maybe a chat window"; decision.md
does not say which app fits that.
```

## What must a person check?

Every number against the docs file it names, then the lines marked Not backed. On 11 Dec 2026 Ollama's [gemma4 page](https://ollama.com/library/gemma4) listed `gemma4:12b` at 7.7GB to 8.0GB, and the [FAQ](https://docs.ollama.com/faq) says "100% GPU" in `ollama ps` means the model sits on the GPU. A person reads the note before anything is installed.

## How do you run it again?

With a new `machine.md` for each laptop, or a schedule. Open **Automations**, press **New automation**, then **Schedule**. Set **Label** to `model pick`, **When** to **Weekly** (pick the days and the time), **Sends to** to `Scout`, and paste the first brief as the **Message**. Turn the switch on and press **Save**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) notes these run while the app is open.

## Can Munder Difflin agents run on either one?

Yes. The [README](https://github.com/HarnessMD/munder-difflin) says "API keys and local models (Ollama, LM Studio, vLLM) go in **Settings → Agents & Models**". [Run Munder Difflin on Open Source Models: Fully Local or Through a Provider](/blog/run-munder-difflin-on-open-models/) has the base URLs; see also [How to Connect Ollama to Claude Code](/blog/how-to-connect-ollama-to-claude-code/) and [How to ask questions about a PDF on your own computer with LM Studio](/blog/lm-studio-chat-with-pdf/). For two agents on a local model, see [Local LLM: Run a Two Agent Research Team on Your Own Computer](/blog/local-llm-agent-team/).

## Where do you get the app?

[Download Munder Difflin](https://harnessmd.com/download?src=lm-studio-vs-ollama&cta=end) and start with the `machine.md` above.

## Sources

All read 11 Dec 2026.

* LM Studio: [docs home](https://lmstudio.ai/docs/app), [System Requirements](https://lmstudio.ai/docs/app/system-requirements), [local server](https://lmstudio.ai/docs/developer/core/server), [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [lms CLI](https://lmstudio.ai/docs/cli), [LM Studio is free for use at work](https://lmstudio.ai/blog/free-for-work)
* Ollama: [README](https://github.com/ollama/ollama), [Quickstart](https://docs.ollama.com/quickstart), [LICENSE](https://github.com/ollama/ollama/blob/main/LICENSE), [FAQ](https://docs.ollama.com/faq), [macOS](https://docs.ollama.com/macos), [Importing a Model](https://docs.ollama.com/import), [gemma4](https://ollama.com/library/gemma4)
* Munder Difflin: [README](https://github.com/HarnessMD/munder-difflin)
