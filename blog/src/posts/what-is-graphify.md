---
title: "What Is Graphify? What It Does, Is It Safe, and When It Is Worth It"
seoTitle: "What Is Graphify? Setup, Safety and When to Use It"
description: "Graphify maps a codebase into a graph your coding agent can query. How to install it, what goes to a model, what it writes, and when to skip it."
date: 2026-12-25
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "graphify"
secondaryKeywords: ["graphify claude code", "graphify github", "how to install graphify in claude code", "graphify vs codegraph", "is graphify safe", "graphify codex"]
tags: ["Concepts", "Open Source", "Claude Code", "Security"]
faq:
  - q: "Is Graphify free?"
    a: "The command line tool is open source under Apache 2.0. Graphify Labs also sells a hosted version with a free plan, which is a separate service that indexes repositories from GitHub or GitLab, per Graphify's docs, read 25 Dec 2026."
  - q: "Does Graphify send my code to a model?"
    a: "The README, read 25 Dec 2026, says code files are parsed locally and don't leave your machine. Docs, PDFs and images go to your agent's model, or to Gemini if a Gemini or Google API key is set. What your agent reads from the graph also reaches its model, as with any file it opens."
  - q: "How do I use Graphify in Codex?"
    a: "Run uv tool install graphifyy, then graphify install --platform codex. In Codex, call the skill with $graphify instead of /graphify. The README also asks for multi_agent = true under [features] in ~/.codex/config.toml."
  - q: "How do I uninstall Graphify?"
    a: "Run graphify uninstall in each repo you set up, and add --purge to delete the graphify-out folder too. Then run uv tool uninstall graphifyy to remove the package."
  - q: "Why is the package called graphifyy?"
    a: "The official PyPI package has two y's, while the command is graphify. The README says other graphify packages on PyPI are not affiliated."
---

Graphify is an open source tool for engineers who use Claude Code, Codex, Cursor or Gemini CLI: it maps a codebase into a graph your agent can query. Code is parsed on your computer; documents and images go to a model unless you skip them. It suits large or unfamiliar repos, not one quick lookup. Checked 25 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-graphify&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Graphify, and what does /graphify give you?

Graphify is a command line tool plus a skill for your coding agent. Type `/graphify .` and it links your files, functions and imports into one graph. The [README](https://github.com/Graphify-Labs/graphify), read 25 Dec 2026, says you get three files in `graphify-out/`:

* **`graph.html`:** a map to click, filter and search in a browser.
* **`GRAPH_REPORT.md`:** key concepts, surprising connections and suggested questions.
* **`graph.json`:** the full graph, which your agent queries later.

<figure class="mg" data-scene="map"><img src="/blog/assets/media/what-is-graphify/map.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An engineer sits at a desk with a messy pile of code files while a terminal types /graphify . The papers lift off the pile and become dots joined by mint lines on a big screen. Three folders then drop into a tray, one for the map, one for the report and one for the full graph. Tapping the scene plays it again."><figcaption>One command, three files. Graphify's README, read 25 Dec 2026.</figcaption></figure>

Each link is tagged `EXTRACTED` (explicit in the source), `INFERRED` (worked out by Graphify) or `AMBIGUOUS` (uncertain), so check the last two in the code. Then ask `/graphify path "UserService" "DatabasePool"`.

The repo moved from safishamsi/graphify to Graphify-Labs/graphify. On 25 Dec 2026 it had 164,723 stars, and the latest release was v0.9.133, dated 23 Dec 2026. It is not graphify.ai, which calls itself a KPI tracking platform.

## How do you install Graphify in Claude Code?

Run two commands in a terminal. The README asks for Python 3.11.5 to 3.14 and uv (or pipx):

```bash
uv tool install graphifyy
graphify install
```

Then open Claude Code in your repo and type `/graphify .`

The package has two y's and the command has one. The README says other `graphify*` packages on PyPI are not affiliated, so copy the name.

To make Claude Code check the graph before it searches, also run `graphify claude install` in the repo. For other agents, per the README and installer, read 25 Dec 2026:

| Agent | Command | What changes |
| --- | --- | --- |
| Codex | `graphify install --platform codex` | Type `$graphify`, not `/graphify`; `graphify codex install` adds `AGENTS.md` rules and a hook |
| Cursor, [now Grok Build](/blog/cursor-is-now-grok-build/) | `graphify cursor install` | Adds an always applied rule in `.cursor/rules/` |
| Gemini CLI | `graphify install --platform gemini` | Run it in the repo: it adds a `GEMINI.md` section and a hook |

## Is Graphify safe?

The local tool keeps code parsing on your computer, but documents go to a model by default and it edits your agent's settings. We read `install.py`, `hooks.py`, `querylog.py` and `skill.md` in the v0.9.133 package on 25 Dec 2026. That is not a security audit.

**What goes to a model:**

* **Code:** parsed locally, with no model. Your agent then names groups of code, so symbol names reach its model.
* **Docs, PDFs and images:** read by your agent's model. If `GEMINI_API_KEY` or `GOOGLE_API_KEY` is set, `skill.md` uses Gemini instead.
* **Video and audio:** transcribed locally, then the transcript is treated as a document.
* **To build with no model calls:** run `graphify extract . --code-only`, then `graphify cluster-only . --no-label`, per [Graphify's docs](https://docs.graphify.com/open-source/quickstart).

<figure class="mg" data-scene="split"><img src="/blog/assets/media/what-is-graphify/split.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small belt carries papers to a fork. Code papers slide left into a desktop computer, labelled code, parsed locally. Pages and pictures go right, past an open shutter, to a blue cloud, labelled docs, PDFs, images, read by a model. A switch labelled code only flips on, the shutter comes down and the last page stays on the belt. Tapping the scene plays it again."><figcaption>Code is parsed locally; documents go to a model unless you choose code only. Graphify's README and docs, read 25 Dec 2026.</figcaption></figure>

**What it writes**, from `install.py` and `hooks.py`:

| Command | Writes |
| --- | --- |
| `graphify install` | A skill in `~/.claude/skills/graphify/` and a short block in `~/.claude/CLAUDE.md` |
| `graphify claude install` | A section in the repo's `CLAUDE.md` (or `AGENTS.md`) and [hooks](/blog/claude-code-hooks-explained/) in `.claude/settings.json` that run before Bash, Grep, Read and Glob calls, and after a compaction |
| `graphify hook install` | Four git hooks that rebuild the code graph, and a merge driver |

**To remove it**, run `graphify uninstall` in each repo you set up. Add `--purge` to delete `graphify-out/` as well, then run `uv tool uninstall graphifyy`.

Three cautions:

* **Update old copies.** The notes for v0.9.131, dated 18 Dec 2026, say it closed a remote code execution hole in cloning repos.
* **The hosted version is different.** The `api.graphify.com/mcp` server in the README is a [separate service](https://docs.graphify.com/platform/graphify-vs-local) that indexes repos from GitHub or GitLab.
* **The README and the code disagree on logs.** The README says every query is logged to a file on your computer; `querylog.py` keeps that off unless you turn it on. The README also says there is no telemetry.

## When is Graphify worth it, and when is it not?

It is worth it when you expect many questions, or the codebase is large or unfamiliar. Graphify's own `skill.md` says so, and adds that one targeted lookup, such as where a symbol is defined, is faster and free with `grep`.

* **Use it** when you join a big project, change a shared component, or need answers across code and documents.
* **Skip it** on a small repo, or where plain search already finds the answer.
* **Plan upkeep** if code changes fast. The git hooks rebuild in the background, so a question right after a commit can [briefly see the old graph](https://docs.graphify.com/troubleshooting). Changed docs need `/graphify . --update`.

Treat token savings as the maker's own figures. Graphify's [how it works page](https://github.com/Graphify-Labs/graphify/blob/v8/docs/how-it-works.md), read 25 Dec 2026, gives 71.5 times fewer tokens per query on 52 mixed files, against reading the raw files directly. On a six file library it was about 1x, so no saving.

<figure class="mg" data-scene="worth"><img src="/blog/assets/media/what-is-graphify/worth.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art, in two halves. On the left an engineer points a torch at a small shelf and one file lights up at once, labelled one lookup: use grep. On the right three question bubbles pop up in a tall room of shelves, a map with mint lines unrolls on the wall and three dots light up, labelled many questions: build the graph. Tapping the scene plays it again."><figcaption>One lookup: use grep. Many questions: build the graph. Based on Graphify's own skill file, read 25 Dec 2026.</figcaption></figure>

## Graphify vs CodeGraph vs SpannerCG

Each token figure is the maker's own, read 25 Dec 2026:

| Tool | Best fit | Where the graph lives | Fewer tokens |
| --- | --- | --- | --- |
| Graphify (Apache 2.0) | Code plus docs, PDFs and media | `graphify-out/` in your project | 71.5 times on 52 files, about 1x on six |
| [CodeGraph](https://github.com/colbymchenry/codegraph) (MIT, 81,066 stars) | Code that changes all day; it syncs on file changes | `.codegraph/` in your project | 62% on average on seven test repos |
| [SpannerCG](https://github.com/cloudspannerecosystem/spannercg) (MIT), from Google, derived from CodeGraph | A team sharing one index | Your Spanner instance, or local in Docker for experiments and development | [Up to 50%](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner), internal tests |

CodeGraph sends anonymous usage statistics unless you turn them off. Its README, read 25 Dec 2026, also says that in multi turn sessions on the same seven repos it left about 80% more retrieved text in context than an agent reading files. That matters if [context rot](/blog/context-rot/) is your problem.

## If you run a team of agents

[Munder Difflin](https://harnessmd.com/download?src=what-is-graphify&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. For another way to save context, see [what Context Mode does](/blog/what-is-context-mode/), or browse the [Concepts hub](/blog/topics/concepts/).

## Sources

* Graphify Labs, [Graphify repo at v0.9.133](https://github.com/Graphify-Labs/graphify), README, release notes and package source, read 25 Dec 2026
* Graphify Labs, [CLI quickstart](https://docs.graphify.com/open-source/quickstart), read 25 Dec 2026
* CodeGraph, [README](https://github.com/colbymchenry/codegraph), read 25 Dec 2026
* Google, [SpannerCG README](https://github.com/cloudspannerecosystem/spannercg), read 25 Dec 2026
* Google Cloud, [Cut AI coding agent token costs with code graphs on Spanner](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner), 19 Dec 2026, read 25 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-graphify/motion.css"><script defer src="/blog/assets/media/what-is-graphify/motion.js"></script>
