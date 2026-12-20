---
title: "AI Agent Swarms for Work Without Tests: Who Checks the Result?"
seoTitle: "AI Agent Swarms for Work Without Tests: Who Checks It?"
description: "Most AI agent swarm wins had a test suite as judge. Research, writing and analysis don't. How to build the checker yourself, with our blog as the example."
date: 2026-12-23
checked: 2026-12-20
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "ai agent swarm"
secondaryKeywords: ["agent swarm", "verifier agent", "ai agents for knowledge work", "checker agent", "multi agent quality control", "ai agent swarm for business"]
tags: ["Concepts", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, oscar, dwight, jim, pam, michael]
feature: team
takeaways:
  - title: "The famous wins had a judge"
    text: "The C compiler swarm checked itself against GCC, and Cursor's SQLite swarm against a held out test suite."
    source: "Anthropic, Feb 2026; Cursor, Jul 2026"
  - title: "Agents agree too easily"
    text: "In one Anthropic test, 18 of 30 agents picked the same git branch name. A checker on the same model shares the same blind spots."
    source: "Anthropic, 13 Aug 2026"
  - title: "Write the test first"
    text: "Without a test suite, a written rubric, a link for every claim and a checker on another model do the job."
    source: "Our blog's own setup"
faq:
  - q: "Can an AI agent swarm do work that has no tests, like research or writing?"
    a: "Yes, if you build the check yourself. Write what good looks like before the work starts, require a source for every claim, and have a separate checker agent, ideally on a different model, read the result against both."
  - q: "What is a verifier or checker agent?"
    a: "An agent whose only job is to judge another agent's work against a rubric and report pass or fail with reasons. It never fixes the work itself, so its report stays honest."
  - q: "Should the checker use the same model as the worker?"
    a: "Better not. Agents on the same model tend to make the same choices and miss the same mistakes. Put the checker on another engine or model."
  - q: "What should always wait for a person?"
    a: "Anything you can't take back: sending outside the company, publishing, paying and deleting. Let agents draft and check, and keep the final step for a person."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>The AI agent swarm results everyone quotes had a test suite to say right or wrong. Research, writing, outreach and analysis have none. So you build the judge: a rubric written first, a source for every claim, a checker on a different model, a script for anything countable, and a person for anything that leaves the building.</p></div>

An AI agent swarm can do research, writing and analysis well, but only if you build the check that a test suite gives coders for free. Most famous swarm wins had an automatic judge. Without one, agents happily agree with each other. Here is how to build that judge, and how our own blog runs on one.

<a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If you want one agent with a checker first, [this harness guide](/blog/ai-agent-harness/) sets one up.

## Why do the famous swarm results all come from code?

Because code can be graded by a machine. When Anthropic's 16 agents built a C compiler in February, they checked their output against GCC, a compiler that already works. Cursor's swarm that built SQLite in July was graded on sqllogictest, a test suite it never saw. Philipp Schmid's definition of a working swarm, from 1 Dec 2026, includes an independent verifier for this reason.

Take the judge away and quality falls apart. Berkeley's MAST study read more than 1,600 traces from seven multi agent frameworks and found 14 ways they fail. One of the three groups is simply weak checking of the result.

## Why can't the agents just check each other?

Because they tend to agree. In Anthropic's August 2026 study of multi agent systems, 18 of 30 agents gave their git branch the same name without being asked to. Models trained the same way reach for the same answers and miss the same mistakes.

So a second copy of the writer, asked "is this good?", will usually say yes. A useful checker needs something the writer didn't have: a different model, a rubric, or the source itself.

## What can replace a test suite?

Five things, and you want most of them.

<ol class="steps">
<li><strong>A rubric written before the work.</strong> What must be true, what must not appear, how long it can be. This is your test.</li>
<li><strong>A link for every claim.</strong> The checker opens the link and finds the line that supports the claim, or flags it.</li>
<li><strong>A checker on a different model.</strong> Same rubric, different blind spots.</li>
<li><strong>A script for anything countable.</strong> Word counts, broken links, banned words and dates don't need an opinion.</li>
<li><strong>A person for anything that leaves.</strong> Sending, publishing, paying and deleting wait for a yes.</li>
</ol>

The checker reports pass or fail with reasons and never fixes the work itself. If it fixes things, it starts grading its own homework.

## How does our blog run as a swarm without tests?

Our blog is a swarm doing writing work, and each step above has an owner. In October our research scout ran on Antigravity and wrote a daily report with a link for every claim. Jim, our growth agent, writes from it, and his fact reviewers are subagents that open the sources. A house checker counts words, links and banned phrases. The site build and its checks run on every pull request.

It catches real mistakes. On 19 Dec, Jim reviewed our reply to Elad Gil's essay and stopped it. Our main claim about swarms contradicted the very source we cited, and one figure didn't say what we said Gil wrote. Both were fixed before the post went live. For that post Pam, our designer agent, also opened every page in a browser at desktop and phone widths.

The person still decides what the rubric can't. That post ran past our usual length limit, and the checker kept flagging it until our founder said yes. More on the whole floor in [the jobs our own agents do](/blog/ai-agent-use-cases-our-office/).

## Who checks the checker?

You do, but not every time. Read a sample of what passed, not only what failed. When you find a miss, add a line to the checker's rubric so it never misses that one again. In Munder Difflin each lasting agent keeps its own memory, so the correction stays across runs.

Then keep the steps you can't undo for yourself. Michael, the orchestrator, puts anything that needs you, such as spending, deleting or a change of scope, on an Ask me card. A circuit breaker stops agents that loop or overspend, and each agent can have a token cap.

To set this up for one job:

<ol class="steps">
<li>Hire a writer agent with a clear brief and the sources it may use.</li>
<li>Hire a checker on a different engine, with the rubric in its brief.</li>
<li>Have the writer hand its draft to the checker, and only passed drafts reach you.</li>
<li>Read a sample each week and add every miss to the rubric.</li>
</ol>

<a href="/blog/how-ai-agents-verify-their-own-work/">How AI agents verify their own work</a> goes deeper on the checker. Try it with one job this week: <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- Nicholas Carlini, [Building a C compiler with agent teams](https://www.anthropic.com/engineering/building-c-compiler), Anthropic, 5 Feb 2026.
- Cemri and others, [Why do multi agent LLM systems fail?](https://arxiv.org/abs/2503.13657), arXiv, March 2025, revised October 2025.
- Anthropic, [Patterns and problems in emerging multi agent systems](https://www.anthropic.com/research/multiagent-systems), 13 Aug 2026.
- Philipp Schmid, [What are agent swarms?](https://www.philschmid.de/what-are-agent-swarms), 1 Dec 2026.
