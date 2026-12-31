---
title: "AI Agent Swarms for Work Without Tests: Who Checks the Result?"
seoTitle: "AI Agent Swarms for Work Without Tests: Who Checks It?"
description: "How do you test AI agent swarms on writing and research? See how a reviewer caught two errors on our blog and what a person still had to decide."
date: 2026-12-22
checked: 2026-12-20
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "ai agent swarms"
secondaryKeywords: ["how to test ai agents", "ai agent swarm", "verifier agent", "ai agents for knowledge work", "checker agent"]
tags: ["Concepts", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, oscar, dwight, jim, pam, michael]
feature: team
takeaways:
  - title: "Two coding projects had a judge"
    text: "The C compiler swarm checked itself against GCC, and Cursor's SQLite swarm against a held out test suite."
    source: "Anthropic, Feb 2026; Cursor, Jul 2026"
  - title: "Agents can agree by accident"
    text: "In one Anthropic test, 18 of 30 agents picked the same git branch name. A second agent may repeat the first agent’s mistake."
    source: "Anthropic, 13 Aug 2026"
  - title: "Write the test first"
    text: "Give a separate reviewer a written rubric and a source for each claim. Use a script for anything you can count."
    source: "Our blog's own setup"
faq:
  - q: "Can an AI agent swarm do work that has no tests, like research or writing?"
    a: "Yes, if you build the check yourself. Write what good looks like before the work starts, require a source for every claim, and have a separate checker agent, ideally on a different model, read the result against both."
  - q: "What is a verifier or checker agent?"
    a: "An agent whose only job is to judge another agent's work against a rubric and report pass or fail with reasons. Have the writer fix mistakes so the reviewer can check the revision independently."
  - q: "Should the checker use the same model as the worker?"
    a: "Try a different model if you can. Either way, ask the checker to find evidence for each claim. Switching models alone cannot guarantee a good review."
  - q: "What should always wait for a person?"
    a: "Anything you can't take back: sending outside the company, publishing, paying and deleting. Let agents draft and check, and keep the final step for a person."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>To test AI agent swarms on writing, give a separate reviewer a checklist and the original sources. Ask for the line that supports each claim. Let a script count words and check links. Keep a person in charge of publication.</p></div>

AI agent swarms can miss a contradiction even when every link works. Our reviewer caught one on our blog in December. Here is how we caught it, and how to check writing and research when you have no test suite.

<a href="https://harnessmd.com/download?src=ai-agent-swarms-without-tests&amp;cta=intro" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. [Set up your first office](/blog/how-to-install-and-use-munder-difflin/) before hiring agents. If you want one agent with a checker first, [this harness guide](/blog/ai-agent-harness/) sets one up.

## How did two coding swarms check their work?

Both could compare their output with a known answer. In February 2026, Anthropic’s 16 agents used GCC, an existing compiler, as a reference for their C compiler. In July, Cursor graded its SQLite work with sqllogictest, a suite the agents had never seen.

A swarm can also run without a separate verifier, as Philipp Schmid noted on 1 Dec 2026. What can go wrong? The Berkeley team behind the MAST study collected over 1,600 traces from seven frameworks. From 150 traces they identified 14 ways systems fail, in three groups. One group covered checking the work and knowing when to stop.

## Why can't the agents just check each other?

They can, but agreement alone tells you little. In one experiment Anthropic described in August 2026, 18 of 30 agents independently picked the same name for a git branch. That shows how often choices can coincide in one setting. It does not tell us how many errors a reviewer will catch.

<figure class="mg" data-scene="branches"><img src="/blog/assets/media/ai-agent-swarms-without-tests/branches.png" width="1600" height="960" loading="lazy" decoding="async" alt="Eighteen yellow branch labels out of thirty show how many agents chose the same name in one experiment."><figcaption>Anthropic, August 2026. A shared choice need not be a mistake.</figcaption></figure>

Instead of asking a second writer whether a draft looks good, give it one claim and the original source. Ask it to quote the evidence and mark the claim unsupported if the numbers refer to different groups.

## What can replace a test suite?

Five things, and you want most of them.

<ol class="steps">
<li><strong>A rubric written before the work.</strong> What must be true, what must not appear, how long it can be. This is your test.</li>
<li><strong>A link for every claim.</strong> The checker opens the link and finds the line that supports the claim, or flags it.</li>
<li><strong>A checker on a different model.</strong> Try another model, but give it the same rubric and sources.</li>
<li><strong>A script for anything countable.</strong> Word counts, broken links, banned words and dates don't need an opinion.</li>
<li><strong>A person for anything that leaves.</strong> Sending, publishing, paying and deleting wait for a yes.</li>
</ol>

Suppose a draft says most customers want phone support. The survey covers only people who answered a support email. The reviewer should flag the word “customers” and ask the writer to name the group the survey actually reached.

The checker reports pass or fail with reasons and never fixes the work itself. If it fixes things, it starts grading its own homework.

<figure class="mg" data-scene="rubric"><img src="/blog/assets/media/ai-agent-swarms-without-tests/rubric.png" width="1600" height="960" loading="lazy" decoding="async" alt="A sample claim about most customers is held because its source covers only survey respondents."><figcaption>A working link can still point to evidence about a different group.</figcaption></figure>

## How does our blog run as a swarm without tests?

Our blog is a swarm doing writing work, and each step above has an owner. In October 2026 we ran our research scout on Antigravity. It wrote a daily report with a link for every claim. Jim, our growth agent, plans each page and hands the writing to short lived agents on other engines. A fact reviewer that did not write the page opens every source, and a page that fails twice is held back. A house checker counts words, links and banned phrases. Pull requests that change the blog and target the main branch trigger a build and a check against the committed site.

<figure class="mg" data-scene="stamps"><img src="/blog/assets/media/ai-agent-swarms-without-tests/stamps.png" width="1600" height="960" loading="lazy" decoding="async" alt="A draft travels along four stations where the writer, checker, script and person each add a stamp."><figcaption>The reviewer checks evidence. The script counts. A person decides whether to publish.</figcaption></figure>

It catches real mistakes. In December 2026, Jim reviewed [our reply to Elad Gil's essay](/blog/agent-swarm-vs-agent-team/) and stopped it. Our main claim about swarms contradicted the very source we cited, and one figure didn't say what we said Gil wrote. Both were fixed before the post went live. Jim also opened every scene in a browser at desktop and phone widths.

The person still decides what the rubric can't. That post ran past our usual length limit. The checker kept flagging it, and the length was a call for a person, not the checker. More on the whole floor in [the jobs our own agents do](/blog/ai-agent-use-cases-our-office/).

## Who checks the checker?

You do, but not every time. Read a sample of what passed, not only what failed. When you find a miss, add a line to the checker's rubric and check for that mistake in the next sample. In Munder Difflin each lasting agent keeps its own memory, so the correction stays across runs.

Then keep the steps you can't undo for yourself. Michael, the orchestrator, puts anything that needs you, such as spending, deleting or a change of scope, on an ASK ME card. A circuit breaker stops agents that loop or overspend, and each agent can have a token cap.

Here is how to set this up for one job.

<ol class="steps">
<li>Hire a writer agent with a clear brief and the sources it may use.</li>
<li>Hire a checker on a different engine, with the rubric in its brief.</li>
<li>Have the writer hand its draft to the checker, and only passed drafts reach you.</li>
<li>Read a sample each week and add every miss to the rubric.</li>
</ol>

To find that one job in your own company, borrow the plan of a [forward deployed engineer](/blog/forward-deployed-engineer/): two weeks, beside the person who does the work.

<a href="/blog/how-ai-agents-verify-their-own-work/">How AI agents verify their own work</a> goes deeper on the checker. Try it with one job this week: <a href="https://harnessmd.com/download?src=ai-agent-swarms-without-tests&amp;cta=end" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- Nicholas Carlini, [Building a C compiler with parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler), Anthropic, 5 Feb 2026.
- Cemri and others, [Why do multi agent LLM systems fail?](https://arxiv.org/abs/2503.13657), arXiv, March 2025, revised October 2025.
- Anthropic, [Patterns and problems in multiagent systems](https://www.anthropic.com/research/multiagent-systems), 13 Aug 2026.
- Philipp Schmid, [What are agent swarms?](https://www.philschmid.de/what-are-agent-swarms), 1 Dec 2026.
- Wilson Lin, [Agent swarms and the new model economics](https://cursor.com/blog/agent-swarm-model-economics), Cursor, 20 Jul 2026.

<link rel="stylesheet" href="/blog/assets/media/ai-agent-swarms-without-tests/motion.css"><script defer src="/blog/assets/media/ai-agent-swarms-without-tests/motion.js"></script>
