---
title: "What Is CodeGraph? Install, Safety, and CodeGraph vs Graphify"
seoTitle: "What Is CodeGraph? Install, Safety and vs Graphify"
description: "CodeGraph gives Claude Code, Codex or Cursor a local map of your code. How to install it, what it sends out, when it saves little, and how Graphify differs."
date: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "codegraph"
secondaryKeywords: ["codegraph github", "codegraph mcp", "graphify vs codegraph", "is codegraph better than graphify"]
tags: ["Concepts", "Open Source", "MCP", "Claude Code"]
faq:
  - q: "Is CodeGraph free?"
    a: "Yes. The colbymchenry/codegraph repository is open source under the MIT licence, read 27 Dec 2026. You still pay for the agent and the model that use it."
  - q: "Does CodeGraph send my code anywhere?"
    a: "Its telemetry page, read 27 Dec 2026, says no source code, file paths, symbol names or queries are collected. It does send anonymous usage statistics unless you turn them off. Separately, the code your agent reads through CodeGraph goes to your agent's model, as with any file it opens."
  - q: "How do I turn off CodeGraph telemetry?"
    a: "Run codegraph telemetry off. The environment variable DO_NOT_TRACK=1 also works, for the shell you set it in, and it stops the daily check for a new version too."
  - q: "Is CodeGraph better than Graphify?"
    a: "For code that changes all day, CodeGraph is our pick. For questions across code, documents and PDFs, Graphify is. The makers' token figures come from different tests, so they do not settle it."
  - q: "How do I uninstall CodeGraph?"
    a: "Run codegraph uninit in each project to remove its index, then codegraph uninstall to remove it from your agents along with the command line tool."
---

CodeGraph is a free tool that indexes your code on your computer, so Claude Code, Codex or Cursor can ask one question instead of opening file after file. This page covers colbymchenry/codegraph on GitHub, not the other projects with that name. It is for engineers on large codebases. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-codegraph&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is CodeGraph, and what does it do?

CodeGraph is a command line tool plus an [MCP server](/blog/what-is-an-mcp-server/) that answers your agent's questions about code from an index it built earlier. The [README](https://github.com/colbymchenry/codegraph), read 27 Dec 2026, says the server lists a single tool by default, `codegraph_explore`. Your agent asks one question, such as "how does a request reach the database?", and gets back:

* **the source** of the functions and classes that matter;
* **the call paths** between them;
* **what a change could affect**, which the README calls the blast radius.

<figure class="mg" data-scene="bells"><img src="/blog/assets/media/what-is-codegraph/bells.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In the hall of a tall cutaway house an agent pulls one bell cord, labelled one question. A room upstairs lights up and its file floats into a tray, labelled the source. A mint light runs along the wires to two more rooms, labelled the call paths. The two rooms above them start to glow, labelled what a change could affect. Tapping the scene plays it again."><figcaption>One question brings back the source, the call paths and what a change could affect.</figcaption></figure>

## How do you install CodeGraph and connect its MCP server?

Run these lines one at a time, then restart your agent. The first installs CodeGraph. The second goes in a new terminal and connects your agents. The last two build the index for one project: put its folder in place of `your-project`. If you have `Node.js`:

```bash
npm i -g @colbymchenry/codegraph
codegraph install
cd your-project
codegraph init
```

Without `Node.js`, the README has a one line script. It pipes a download into your shell, so read it first.

What `codegraph install` sets up, per the README:

| Agent | What it adds | Then |
| --- | --- | --- |
| Claude Code | The MCP server, a short section in `CLAUDE.md`, and automatic approval of CodeGraph's tools | Restart |
| Codex CLI | The MCP server and a short section in `AGENTS.md` | Restart |
| Cursor | The MCP server | Restart |

For Claude Code and Codex, the installer also offers a prompt hook that adds code from the index to your "how" and "where" questions. In Codex, type `/hooks` once to trust it.

To approve each call in Claude Code yourself, run `codegraph install --no-permissions` instead of `codegraph install`, or say no when the installer asks about auto-allow. If auto-allow is already on, running the installer again does not turn it off: delete `mcp__codegraph__*` from the `allow` list in Claude Code's `settings.json`. While the server runs, it updates the index within seconds of an edit, by default.

## Is CodeGraph safe?

It keeps the index on your computer, but it sends usage statistics unless you switch them off. From the README and the [telemetry page](https://github.com/colbymchenry/codegraph/blob/main/TELEMETRY.md), read 27 Dec 2026:

* **The index stays here:** in `.codegraph/`, a local database inside your project.
* **Usage statistics go out by default,** including a random machine ID, your operating system, the languages indexed, a rough file count, your agents, and daily counts per tool. Source code, paths, symbol names and queries are never collected, the page says.
* **The switch:** run `codegraph telemetry off`. The installer also asks, with the choice set to on.
* **One more request:** the server checks GitHub for a new version at most once a day. The environment variable `DO_NOT_TRACK=1` stops both.

<figure class="mg" data-scene="pigeon"><img src="/blog/assets/media/what-is-codegraph/pigeon.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A closed glass jar full of code papers stands on a shelf, labelled the index stays here. At the open window an agent clips a small card with tick marks to a pigeon, labelled usage statistics, and the pigeon flies out. It comes back for the next card, the engineer flips a switch labelled telemetry off, the card is put away and the pigeon falls asleep on the sill. The window stays open, and a small yellow bird without a card flies out and back. Tapping the scene plays it again."><figcaption>The index stays here. Usage statistics fly out until you choose telemetry off.</figcaption></figure>

The README's line "No data leaves your machine" doesn't cover these statistics. Two more points:

* **Your model still sees code.** Whatever `codegraph_explore` returns goes to your agent's model, like any file it opens.
* **The server can answer for any project you have indexed,** not only the open one. So index only what your agent may read. By default it skips what `.gitignore` lists.

This comes from the project's documents. It is not a security audit.

## When does CodeGraph not help?

It saves little money on a narrow question, and in a long session it takes up more of your context window. The maker's own figure, measured 5 Aug 2026, is 62% fewer tokens and 44% lower cost on average, for one question on each of seven open source repositories with Claude Opus 4.8. The details matter more:

* **Narrow questions save little money.** On Gin, where the agent without CodeGraph needed only seven tool calls, the cost was about even, though the run with CodeGraph was 39% faster. The README says cost follows how much searching a question needs, more than repository size.
* **Long sessions fill up.** Without it, small reads get cleared, the README says. With CodeGraph, one big answer stays. In the maker's [three turn test](https://github.com/colbymchenry/codegraph/blob/main/docs/benchmarks/residual-context-occupancy.md) of 5 Aug 2026 with Claude Sonnet 5, it left about 80% more retrieved text in context on average. That can lead to [context rot](/blog/context-rot/).

<figure class="mg" data-scene="desk"><img src="/blog/assets/media/what-is-codegraph/desk.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two agents sit at two small desks. On the left, paper slips land one after another and a brush sweeps the oldest away, labelled small reads get cleared. On the right, one very thick book lands, the agent finds its page at once, and the book stays, so the coffee cup is pushed to the edge, labelled one big answer stays. Tapping the scene plays it again."><figcaption>Small reads get cleared. One big answer stays, and takes up room in a long session.</figcaption></figure>

* **A missing caller is not proof.** The README names gaps such as reflection and some calls decided at run time. Before you delete code, search for its name as well.

## Is CodeGraph better than Graphify?

Not for everything, so choose by what you ask about. The makers' token figures come from different tests and can't be compared. Our picks:

| Your situation | Our pick | Why |
| --- | --- | --- |
| One engineer, code that changes all day | CodeGraph | It updates as you edit, by default |
| Code plus documents, PDFs and images | [Graphify](/blog/what-is-graphify/) | One graph for all of them. By default, documents go to a model |
| A team with many repositories, already on Google Cloud | SpannerCG | One shared index |
| One quick lookup | None | `grep` is enough |

## What does Google's SpannerCG add, and what does it cost?

It adds one index for a whole team. [SpannerCG](https://github.com/cloudspannerecosystem/spannercg), introduced on 19 Dec 2026, is Google's MIT licensed tool derived from CodeGraph. A platform team indexes each repository, and engineers can ask about ones they never cloned. Answers reflect the last indexed commit, not your uncommitted edits.

* **The software is free, the database is not.** The README sets up a Spanner Enterprise instance with one to three nodes. [Google's price page](https://cloud.google.com/spanner/pricing), read 27 Dec 2026, lists $1.23 per node per hour in Iowa. That setup scales by itself: a month of 730 hours costs about $898 at one node and $2,694 at three, before storage and discounts. An Enterprise instance you already have works too.
* **To try it alone,** run it on Spanner Omni in Docker. The README says that is for experiments and development.
* **The saving:** [Google](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) reports up to 50% fewer tokens and up to 65% fewer tool calls in internal tests, and says savings varied (blog post of 19 Dec 2026).

## If you run several agents

[Munder Difflin](https://harnessmd.com/download?src=what-is-codegraph&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* CodeGraph: [README](https://github.com/colbymchenry/codegraph), [telemetry](https://github.com/colbymchenry/codegraph/blob/main/TELEMETRY.md), [context test](https://github.com/colbymchenry/codegraph/blob/main/docs/benchmarks/residual-context-occupancy.md)
* Google: [SpannerCG](https://github.com/cloudspannerecosystem/spannercg), [blog post](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner), [prices](https://cloud.google.com/spanner/pricing)
* [Graphify README](https://github.com/Graphify-Labs/graphify)

<link rel="stylesheet" href="/blog/assets/media/what-is-codegraph/motion.css"><script defer src="/blog/assets/media/what-is-codegraph/motion.js"></script>
