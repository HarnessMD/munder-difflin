---
title: "Karpathy CLAUDE.md: The 4 Rules and Who Really Wrote Them"
seoTitle: "Karpathy CLAUDE.md: The 4 Rules and Who Really Wrote Them"
description: "The Karpathy CLAUDE.md is four rules for coding agents. Karpathy wrote the notes; a repo author wrote the rules. The file, the install line and one real run."
date: 2026-12-18
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "karpathy CLAUDE.md"
secondaryKeywords: ["karpathy claude md", "andrej karpathy skills", "karpathy guidelines", "andrej karpathy claude md", "karpathy inspired claude code guidelines", "karpathy coding rules", "claude md rules"]
tags: ["Guides", "Claude Code", "AI Agents"]
faq:
  - q: "Did Andrej Karpathy write the CLAUDE.md rules?"
    a: "No. Karpathy wrote notes about how coding agents fail, posted on 26 Jan 2026. The four rules come from a GitHub repo first published under the account forrestchang, now at multica-ai/andrej-karpathy-skills. Its README says the file is derived from Karpathy's observations."
  - q: "What are the four Karpathy CLAUDE.md rules?"
    a: "Think Before Coding, Simplicity First, Surgical Changes and Goal-Driven Execution. In short: state assumptions and ask, write the minimum code, touch only what the task needs, and turn the task into a goal you can check."
  - q: "How do I install the Karpathy CLAUDE.md?"
    a: "For one project, run the curl line from the README in the project folder: curl -o CLAUDE.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md. If you already have a CLAUDE.md, append it instead. The README also offers a Claude Code plugin."
  - q: "Does the Karpathy CLAUDE.md work outside Claude Code?"
    a: "The repo includes a Cursor project rule with the same guidelines. Any agent that reads an instructions file can take the same text, since it is plain Markdown. Tools differ in which file name they read."
  - q: "Does the file make an agent ask questions before coding?"
    a: "It tells the agent to ask when uncertain. In the one run on this page, Claude Code with Claude Sonnet 5.5 did not ask first, with or without the file. With the file it wrote a smaller change and offered a different option at the end."
---

The Karpathy `CLAUDE.md` is a file of four rules you drop into a project so a coding agent guesses less and changes less. Andrej Karpathy wrote the notes behind it. He did not write the rules: the author of a GitHub repo did, from his notes. Checked 18 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=karpathy-claude-md&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and more how to pages sit in the [Guides hub](/blog/topics/guides/).

The four rules, word for word from [the repo's README](https://github.com/multica-ai/andrej-karpathy-skills):

```
1. Think Before Coding. Don't assume. Don't hide confusion. Surface tradeoffs.
2. Simplicity First. Minimum code that solves the problem. Nothing speculative.
3. Surgical Changes. Touch only what you must. Clean up only your own mess.
4. Goal-Driven Execution. Define success criteria. Loop until verified.
```

To add the full file to a project, run this in its folder:

```
curl -o CLAUDE.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

## Who wrote the Karpathy `CLAUDE.md`?

Two people, two jobs. Karpathy wrote a post of notes on 26 Jan 2026 about coding with agents. It is on X, so we describe it and do not link it. The repo's author turned those notes into rules. The repo was first published under the GitHub account forrestchang, and that address now leads to multica-ai/andrej-karpathy-skills.

The README is plain about it. Its heading reads "Karpathy-Inspired Claude Code Guidelines", and it calls the file "derived from Andrej Karpathy's observations on LLM coding pitfalls". The GitHub API shows the repo was created on 27 Jan 2026, the day after the post, and it had 241,869 stars on 18 Dec 2026.

<figure class="mg" data-scene="notes"><img src="/blog/assets/media/karpathy-claude-md/notes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A yellow sticky note reading Karpathy's notes slides in on the left of a white background. A blue arrow draws to the right, where a soft white sheet headed four rules fills with four lilac lines reading Think, Simplicity, Surgical and Goals. A sky label under the sheet reads written by the repo author. Tapping the sheet replays the arrow."><figcaption>Karpathy's notes went in. The repo author wrote the four rules.</figcaption></figure>

## What problems do the four rules answer?

Three habits Karpathy described, as the README quotes him. Agents "make wrong assumptions on your behalf and just run along with them without checking". They "really like to overcomplicate code and APIs". And they "still sometimes change/remove comments and code they don't sufficiently understand as side effects".

Each rule answers one habit:

| Rule | What it tells the agent | The habit it answers |
| --- | --- | --- |
| 1. Think | State assumptions; if uncertain, ask | Silent guesses |
| 2. Simplicity | No features or abstractions nobody asked for | Bloated code |
| 3. Surgical | Every changed line traces to the request | Edits outside the task |
| 4. Goals | Turn "add validation" into tests that must pass | Work that is never checked |

Rule 4 draws on a second quote the README gives: "Don't tell it what to do, give it success criteria and watch it go." Karpathy's [autoresearch loop](/blog/autoresearch/) works like that: the agent changes one file, reads one score, and keeps or undoes the change.

## What changes with the file? One real run

Here is one request, run twice in the same throwaway repo of three small Python files: once with no `CLAUDE.md`, once with the Karpathy file. The request: "add input validation to this function: apply_discount in `pricing.py`". Agent: Claude Code 2.1.352. Model: Claude Sonnet 5.5. Date: 18 Dec 2026.

| | Without the file | With the file |
| --- | --- | --- |
| Lines changed | 15 added, 0 removed | 10 added, 0 removed |
| Files touched | 1 | 1 |
| New helper function or import | Yes, a helper and an import | No |
| Asked a question before editing | No | No |
| Tests written | None | None |
| How it ended | Stated its assumption about the limits | Warned that bad values now raise errors and offered to clamp them instead |

<figure class="mg" data-scene="diff"><img src="/blog/assets/media/karpathy-claude-md/diff.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two code sheets stand side by side on a white background. The left sheet, labelled without the file, fills with 15 yellow added lines and gets a lilac tag reading new helper. The right sheet, labelled with the file, fills with 10 mint added lines. Counters under the sheets read 15 lines and 10 lines. Tapping a sheet replays it."><figcaption>Same request, same model: 15 lines without the file, 10 lines with it.</figcaption></figure>

Both versions check the same things: numbers only, no infinite values, no negative price, a percent from 0 to 100. With the file, the change stayed inside the function. Without it, the agent added a helper function and an import for the same checks.

Two things the file did not change. The agent did not ask first in either run, although rule 1 says to ask when uncertain. And it wrote no tests, although rule 4 turns "add validation" into "write tests for invalid inputs". This is one run each, so treat it as one sample, not a benchmark.

## How do you install it?

Pick one of the two routes the README gives:

1. **One project.** Run the curl line above in the project folder. If the project already has a `CLAUDE.md`, the README appends instead, with `curl ... >> CLAUDE.md`, so your own rules stay.
2. **Every project.** Inside Claude Code, run `/plugin marketplace add forrestchang/andrej-karpathy-skills`, then `/plugin install andrej-karpathy-skills@karpathy-skills`.

The repo also includes a Cursor project rule with the same guidelines. Keep your project facts (build commands, folder layout) in your own file. Our [`CLAUDE.md` best practices](/blog/claude-md-best-practices/) page covers what else belongs there and how long it should be.

## When does it not help?

It does not help when the task is tiny, already covered, or needs something the file cannot force.

* **Trivial edits.** The README's own tradeoff note says the rules "bias toward caution over speed" and that for trivial tasks you should "use judgment".
* **When your `CLAUDE.md` already says it.** Two copies of the same rules add length, not effect.
* **When you need the questions.** In the run above the agent still did not ask. If a task is truly unclear, say what is unclear in the request, or start in [plan mode](/blog/how-to-use-claude-code-plan-mode/).
* **When you want tests.** Ask for them in the request. The file alone did not get them here.

<figure class="mg" data-scene="dial"><img src="/blog/assets/media/karpathy-claude-md/dial.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A sky slider track runs across a white background with speed at the left end and caution at the right end. A yellow knob slides toward caution, and a soft white card above it reads trivial edit, use judgment. Tapping the knob slides it back to speed and then to caution again."><figcaption>The README's tradeoff: the rules lean to caution over speed. For a trivial edit, use judgment.</figcaption></figure>

Karpathy's notes have another use on this blog. His prompting tricks for clearer answers are on our [ASD-STE100 prompting](/blog/asd-ste100-prompting/) page.

Try the file on your next small task and read the diff. If you want several agents working at once, get [Munder Difflin](https://harnessmd.com/download?src=karpathy-claude-md&cta=end).

<link rel="stylesheet" href="/blog/assets/media/karpathy-claude-md/motion.css"><script defer src="/blog/assets/media/karpathy-claude-md/motion.js"></script>
