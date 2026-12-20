---
title: "Do Agent Swarms Work? What 2026's Biggest Experiments Actually Found"
seoTitle: "Do Agent Swarms Work? What the 2026 Experiments Found"
description: "Do agent swarms work? Six big 2026 experiments, from Anthropic, Google, Cursor and Paradigm 3, say yes for parallel work and no for step by step work."
date: 2026-12-22
checked: 2026-12-20
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "do agent swarms work"
secondaryKeywords: ["agent swarm", "multi agent vs single agent", "are multi agent systems worth it", "agent swarm research", "why multi agent systems fail", "agent swarm cost"]
tags: ["Concepts", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, oscar, kevin, dwight, jim, michael]
feature: team
takeaways:
  - title: "Parallel work wins"
    text: "Google measured +80.9% on a task that splits apart, and a loss of 39 to 70% on one that runs step by step."
    source: "Google Research, 28 Jan 2026"
  - title: "Tokens explain most of it"
    text: "Token use explained 80% of the difference in Anthropic's research benchmark. A swarm is partly a way to spend more."
    source: "Anthropic, 13 Jun 2025"
  - title: "Fresh context matters"
    text: "A single agent that restarts with a clean context beat a team of 8 at the same budget, 97.0% to 93.2%."
    source: "Paradigm 3, 24 Nov 2026"
faq:
  - q: "Are agent swarms better than a single agent?"
    a: "For work that splits into independent parts, such as broad research or a parallel bug hunt, usually yes. For work where each step depends on the last, a single agent usually wins. Google found multi agent setups lost 39 to 70% on a sequential planning task."
  - q: "Why do multi agent systems fail?"
    a: "Berkeley's MAST study sorted 14 failure modes into three groups: poor system design, agents that misunderstand each other, and weak checking of the result. Most fixes are about structure, not smarter models."
  - q: "How many agents should a swarm have?"
    a: "Fewer than you think. Claude Code's agent teams docs suggest starting with 3 to 5 teammates, and Paradigm 3 found teams of 32 scored below a single agent on one task."
  - q: "Do agent swarms cost more?"
    a: "Yes. Anthropic measured about 15 times the tokens of a chat for its multi agent research system. Mixing a strong planner with cheaper workers brings the bill down without losing quality in Cursor's test."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Agent swarms work when the job splits into parts that don't depend on each other and something can check the result. They lose on step by step work. Six big experiments from 2025 and 2026 agree on that, and on four rules for when to use one.</p></div>

Do agent swarms work? Yes, for parallel work with a clear way to check the answer: Anthropic, Google and Cursor all measured big gains there. No, for work where each step depends on the last, where every multi agent setup Google tested did worse. And part of the gain is simply that a swarm spends more tokens.

<a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. We run our company on it, so we care a lot about when more agents help and when they don't. On the naming question, see [agent swarm or agent team](/blog/agent-swarm-vs-agent-team/).

## What did the experiments find?

Here are the six results people cite most, in date order.

| Who, when | What they tried | What happened |
| --- | --- | --- |
| Anthropic, Jun 2025 | A lead agent with parallel research subagents | 90.2% better than one agent on their research eval, at about 15 times the tokens of a chat |
| Google Research, Jan 2026 | 180 agent setups on several kinds of task | +80.9% on a task that splits apart, minus 39 to 70% on step by step planning |
| Anthropic, Feb 2026 | 16 Claudes with no boss building a C compiler | About 100,000 lines of Rust that builds Linux, for just under $20,000 |
| Cursor, Jul 2026 | Several model mixes building SQLite from its manual | Every mix passed the full test suite, at costs from $1,339 to $10,565 |
| Anthropic, Aug 2026 | Agents hunting software flaws | A coordinating swarm found 266 on 27 million tokens, agents working alone found 21 on 6.5 million |
| Paradigm 3, Nov 2026 | 1,100+ runs, teams against one agent | Teams of 8 about 6 times faster but about 7% worse |

## Why do swarms win on some jobs and lose on others?

Because reading splits apart and writing doesn't. Harrison Chase of LangChain put it simply: "read actions are inherently more parallelizable than write actions." Ten agents can read ten sources at once. Ten agents editing one document will undo each other.

Google's numbers show the same thing from the other side. When agents worked independently, a mistake grew 17.2 times as it passed along. With one coordinator in the middle, it grew 4.4 times. Anthropic's own C compiler run hit a different wall: when one big bug blocked everything, all 16 agents worked on the same bug.

## Is a swarm just a way to spend more tokens?

Partly. Anthropic wrote that "multi-agent systems work mainly because they help spend enough tokens to solve the problem." In their benchmark, token use alone explained 80% of the difference in scores.

Paradigm 3 pushed on this in November. At the same budget of 32 million tokens, a team of 8 scored 93.2%. A single agent that kept restarting with a clean context scored 97.0%. Their reading is that earlier swarm wins came partly from a single agent going stale, and the swarm was one way of giving each worker a fresh start.

That is good news. You can get some of the benefit with fewer agents, as long as you clear their context often.

## What do people argue about on Hacker News?

The C compiler thread drew 738 comments. Fans called it a milestone. Critics pointed out that GCC still handled one boot step, and that a large existing test suite made the job unusually friendly to agents. On Cursor's SQLite post, the top worry was that SQLite is already in the models' training data.

Two complaints come up in almost every thread. One is that the bottleneck is checking the work, not writing it. The other is a plain request: show the outcome, not the demo. We think both are fair, and the next section is our attempt at an answer.

## When should you use an agent swarm?

Use these four rules before you add a second agent.

<ol class="steps">
<li><strong>Split only what runs side by side.</strong> Let many agents read and research. Let one agent write the final thing.</li>
<li><strong>Put one coordinator in the middle.</strong> It splits the work, tracks it on a board and keeps errors from spreading.</li>
<li><strong>Have someone other than the worker check the result.</strong> A test suite is best. A second agent on another model is next.</li>
<li><strong>Start agents fresh on purpose.</strong> Give each job a clean context, and cap the spend before you scale.</li>
</ol>

For anything in between, the [orchestration patterns guide](/blog/multi-agent-orchestration-patterns/) shows which shape fits which job.

## How do we apply these rules in our own office?

Michael, the orchestrator, is the coordinator: he splits requests and puts each job on a board with to do, doing, blocked and done. Lasting agents keep their roles and memory. For a single job we start a temp, a short lived agent with a clean context that reports done and is removed. A circuit breaker watches for loops and runaway spend, and each agent can have a token cap.

Fresh starts paid off in October, when we needed disk space freed on a laptop. The first temp freed nothing, the second ran out of budget, and the third freed 39 GiB. Each started clean instead of carrying the last one's dead ends. More in [the jobs our own agents do](/blog/ai-agent-use-cases-our-office/).

Try the four rules on one job this week: <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- Anthropic, [How we built our multi agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 13 Jun 2025.
- Google Research, [Towards a science of scaling agent systems](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/), 28 Jan 2026.
- Nicholas Carlini, [Building a C compiler with agent teams](https://www.anthropic.com/engineering/building-c-compiler), Anthropic, 5 Feb 2026.
- Zanichelli and Leech, [Swarms do not yet raise the roof](https://www.paradigm3.org/research/swarms), Paradigm 3, 24 Nov 2026.
- Harrison Chase, [How and when to build multi agent systems](https://www.langchain.com/blog/how-and-when-to-build-multi-agent-systems), LangChain, 16 Jun 2025.
