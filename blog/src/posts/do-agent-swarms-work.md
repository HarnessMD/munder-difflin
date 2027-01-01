---
title: "Do Agent Swarms Work? What 2026's Biggest Experiments Actually Found"
seoTitle: "Do Agent Swarms Work? What the 2026 Experiments Found"
description: "Do agent swarms work? Eight experiments from 2025 and 2026 show when parallel work pays off and when restarting one agent beats a team of eight."
date: 2026-12-22
updated: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "do agent swarms work"
secondaryKeywords: ["ai agent swarms", "claude code swarm", "multi agent vs single agent", "are multi agent systems worth it", "agent swarm cost"]
tags: ["Concepts", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, oscar, kevin, dwight, jim, michael]
feature: team
takeaways:
  - title: "Parallel work wins"
    text: "Google measured +80.9% on a task that splits apart, and a loss of 39 to 70% on one that runs step by step."
    source: "Google Research, 28 Jan 2026"
  - title: "Tokens explain most of it"
    text: "Token use explained 80% of the variance in scores on BrowseComp. Some gains may come from spending more tokens."
    source: "Anthropic, 13 Jun 2025"
  - title: "Fresh context matters"
    text: "On one coding task at 32 million weighted tokens, one agent with restarts beat a team of eight, 97.0% to 93.2%."
    source: "Paradigm 3, 24 Nov 2026"
faq:
  - q: "Are agent swarms better than a single agent?"
    a: "It depends on how the work splits. Google found a gain on financial reasoning but losses of 39 to 70% on a sequential planning task."
  - q: "Why do multi agent systems fail?"
    a: "Berkeley’s MAST study sorted 14 failure modes into three groups. They cover system design, misunderstandings between agents, and failures in checking and stopping."
  - q: "How many agents should a swarm have?"
    a: "Fewer than you think. Claude Code's agent teams docs suggest starting with 3 to 5 teammates, and Paradigm 3 found teams of 32 scored below a single agent on one task."
  - q: "Do agent swarms cost more?"
    a: "They can. Anthropic measured about 15 times the tokens of a chat for its research system. Cursor cut costs on its SQLite project by pairing a strong planner with cheaper workers."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Agent swarms work best when several people could start at once and someone can check their work. If each step needs the last answer, try one agent first. Before paying for a team, compare it with one agent that can start fresh.</p></div>

Do agent swarms work? Yes for some jobs. Google saw a gain on financial reasoning and a loss on sequential planning. A team can also finish faster and score worse. Here is what eight experiments tell us about that tradeoff.

<a href="https://harnessmd.com/download?src=do-agent-swarms-work&amp;cta=intro" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. [Set up your first office](/blog/how-to-install-and-use-munder-difflin/) before hiring agents. On the naming question, see [agent swarm or agent team](/blog/agent-swarm-vs-agent-team/).

## What did the experiments find?

The result depends on what the researchers measured. Only some tests gave one agent and a team the same budget.

| Who, when | What they tried | What happened |
| --- | --- | --- |
| Anthropic, Jun 2025 | A lead agent with parallel research subagents | 90.2% better than one agent on their research eval, at about 15 times the tokens of a chat |
| Google Research, Jan 2026 | 180 setups | A coordinator gained 80.9% on financial reasoning. All team designs lost 39 to 70% on PlanCraft |
| Anthropic, Feb 2026 | 16 Claudes with no boss building a C compiler | About 100,000 lines of Rust that builds Linux, for just under $20,000 |
| [Cursor](https://cursor.com/blog/agent-swarm-model-economics), Jul 2026 | Building SQLite from its manual | Every model mix with the new harness passed all of sqllogictest. Costs ranged from $1,339 to $10,565 |
| [Anthropic](https://www.anthropic.com/research/multiagent-systems), Aug 2026 | Mythos Preview hunting software flaws | A swarm found 266 with 27 million tokens. Independent agents found 21 with 6.5 million, in a narrower search |
| Paradigm 3, Nov 2026 | 1,100+ runs, teams against one agent | Teams of 8 about 6 times faster but about 7% worse |
| [Hugging Face](https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B), Dec 2026 | Four small agents against one on 400 contest maths problems, same total token budget | Untrained, 67.7% against 65.5%. Trained for teamwork, 76.0% against 65.0% |
| [ProgramBench Pro](https://arxiv.org/abs/2612.33947), Dec 2026 | Rebuilding 37 applications, up to eight hours each, with subagents on or off | At maximum effort, Claude Sonnet 5.5 scored 69.1 with them and 54.2 without, Opus 5.5 67.2 and 60.3 |

<figure class="mg" data-scene="split"><img src="/blog/assets/media/do-agent-swarms-work/split.png" width="1600" height="960" loading="lazy" decoding="async" alt="A bar extends right for an 80.9% gain in financial reasoning. A band to the left shows losses of 39 to 70% on PlanCraft."><figcaption>Google Research, January 2026. Both changes are relative to one agent.</figcaption></figure>

## Why do swarms win on some jobs and lose on others?

Look at who needs to wait. Harrison Chase of LangChain wrote in June 2025 that "read actions are inherently more parallelizable than write actions." Ten agents can read ten sources at once. Ten agents editing the same paragraph risk undoing each other’s work.

In January 2026 Google measured error amplification of 17.2 times for independent agents and 4.4 times with a coordinator. In Anthropic’s February 2026 compiler project, one bug drew all 16 agents to the same problem.

<figure class="mg" data-scene="errors"><img src="/blog/assets/media/do-agent-swarms-work/errors.png" width="1600" height="960" loading="lazy" decoding="async" alt="Error amplification on two rulers measures 17.2 times for independent agents and 4.4 times with a coordinator."><figcaption>Google Research, January 2026. The comparison measures how much errors grew.</figcaption></figure>

## Is a swarm just a way to spend more tokens?

Partly. Anthropic reported in June 2025 that token use explained 80% of the variance in scores on BrowseComp, not on the research eval in the table.

The August 2026 security study also shows why totals can mislead. Roughly half the swarm’s findings were outside the core directories. Within those directories the two approaches found comparable numbers of flaws per token.

Paradigm 3 gave both sides 32 million weighted tokens in November 2026 to port Git to Zig. With GPT-6.1 Sol, one agent working across eight fresh sessions scored 97.0% against 93.2% for a team of eight. Each session could pick up the work left on disk.

<figure class="mg" data-scene="restart"><img src="/blog/assets/media/do-agent-swarms-work/restart.png" width="1600" height="960" loading="lazy" decoding="async" alt="Eight sessions in sequence score 97.0% against 93.2% for eight agents working in parallel with the same budget."><figcaption>Paradigm 3, November 2026. One Git port, two ways to spend the same budget.</figcaption></figure>

Both December 2026 tests favour teams, each with a catch (read 27 Dec 2026). Hugging Face trained and tested its model on maths only. With simpler prompts, untrained teams did worse than one agent on the same budget. ProgramBench Pro gave both sides equal hours, not equal tokens: teams got more done, with higher model usage. Its top score, Sonnet's 69.1, cost an average $580.1 a task. GPT-6.1 Sol, also at maximum effort, scored 64.6 for $38.0. Our view: price another model before you add agents.

If a long session starts to drift, save the work and let one fresh session read it before you hire seven more agents.

## What do people argue about on Hacker News?

How much help did the agents get? In the [compiler discussion](https://news.ycombinator.com/item?id=46903616), critics pointed to GCC’s role in the 16 bit x86 boot step.

For a fair comparison on your own work, give both sides the same inputs and budget. Decide how you will score the answer before you see it.

## When should you use an agent swarm?

Use these four rules before you add a second agent.

<ol class="steps">
<li><strong>Split only what runs side by side.</strong> Let many agents read and research. Let one agent write the final thing.</li>
<li><strong>Put one coordinator in the middle.</strong> It splits the work, tracks it on a board and keeps errors from spreading.</li>
<li><strong>Have someone other than the worker check the result.</strong> Best is a test suite the worker did not write. In 60 ProgramBench Pro runs (Dec 2026), agents reported passing 97.2% of their own tests on average, and the same work scored 46.0 out of 100 on hidden ones. For writing, <a href="/blog/ai-agent-swarms-without-tests/">use a reviewer with the original sources</a>.</li>
<li><strong>Start agents fresh on purpose.</strong> Give each job a clean context, and cap the spend before you scale.</li>
</ol>

For anything in between, the [orchestration patterns guide](/blog/multi-agent-orchestration-patterns/) shows which shape fits which job. Running a small company? Here are [seven articles on AI agents for founders](/blog/ai-agent-articles-for-founders/). If you have one personal agent and wonder whether a job needs a team at all, [these five questions](/blog/muse-or-office-of-agents/) help you decide.

## How do we apply these rules in our own office?

Michael, the orchestrator, is the coordinator: he splits requests and puts each job on a board with to do, doing, blocked and done. For a single job we start a temp, a short lived agent with a clean context that reports done and is removed. A circuit breaker watches for loops and runaway spend, and each agent can have a token cap.

In October 2026 we ran three temps in succession to free disk space. The first freed nothing, the second ran out of budget, and the third freed 39 GiB. More in [the jobs our own agents do](/blog/ai-agent-use-cases-our-office/).

Try the four rules on one job this week: <a href="https://harnessmd.com/download?src=do-agent-swarms-work&amp;cta=end" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- Anthropic, [How we built our multi agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 13 Jun 2025.
- Google Research, [Towards a science of scaling agent systems](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/), 28 Jan 2026.
- Nicholas Carlini, [Building a C compiler with parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler), Anthropic, 5 Feb 2026.
- Zanichelli and Leech, [Swarms do not yet raise the roof](https://www.paradigm3.org/research/swarms), Paradigm 3, 24 Nov 2026.
- Harrison Chase, [How and when to build multi agent systems](https://www.langchain.com/blog/how-and-when-to-build-multi-agent-systems), LangChain, 16 Jun 2025.
- [MAST study](https://arxiv.org/abs/2503.13657), March 2025.
- [Claude Code agent teams](https://code.claude.com/docs/en/agent-teams), checked 20 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/do-agent-swarms-work/motion.css"><script defer src="/blog/assets/media/do-agent-swarms-work/motion.js"></script>
