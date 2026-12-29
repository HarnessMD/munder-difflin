---
title: "How to Build an Agent Swarm: Claude, OpenAI, Google ADK and LangGraph Side by Side"
seoTitle: "How to Build an Agent Swarm in Claude, OpenAI and Google ADK"
description: "How to build an agent swarm with Claude, the OpenAI Agents SDK, Google ADK and LangGraph, checked 20 Dec 2026, and how to mix them in one office."
date: 2026-12-21
checked: 2026-12-20
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "how to build an agent swarm"
secondaryKeywords: ["claude code swarm", "ai agent swarms", "openai agents sdk handoffs", "google adk workflow", "claude agent sdk subagents", "langgraph swarm"]
tags: ["Guides", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, jim, oscar, kevin, pam, michael]
feature: team
takeaways:
  - title: "Three ways to divide work"
    text: "Call a worker like a tool, hand over the conversation or write a workflow in code. Pick by who should act next."
    source: "Official docs, checked 20 Dec 2026"
  - title: "Orchestration moved into code"
    text: "Claude Code workflows and Google ADK graphs can specify which jobs run together and when to join them."
    source: "Docs, 2026"
  - title: "Mix models on purpose"
    text: "A strong planner with cheaper workers passed the same SQL tests as the most expensive configuration for about an eighth of the cost in Cursor's test."
    source: "Cursor, 20 Jul 2026"
faq:
  - q: "What is the easiest way to build an agent swarm?"
    a: "Start with a coordinator that calls workers as tools. Give each worker a narrow job. Add a handoff only if a specialist should take over."
  - q: "Is OpenAI Swarm still maintained?"
    a: "No. Its own README calls it experimental and educational and says it has been replaced by the OpenAI Agents SDK. New projects should use the Agents SDK, which has handoffs, agents as tools, guardrails and sessions."
  - q: "Are SequentialAgent and ParallelAgent deprecated in Google ADK?"
    a: "Yes. Google ADK for Python 2.17.1 marks both as deprecated in favour of Workflow. They are still available in that version."
  - q: "Can one agent swarm use Claude, GPT and Gemini together?"
    a: "Yes. In Munder Difflin you pick an engine for each agent, so one office can run Claude Code, Codex, Antigravity (Gemini) and a local model side by side."
  - q: "How much more does a swarm cost than one agent?"
    a: "Anthropic measured about 15 times the tokens of a chat for its multi agent research system, against about 4 times for a single agent. Cap spend per run or per agent before you scale up."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Start with one coordinator and two workers. Call a worker as a tool if you need its answer back. Use a handoff if it should take over. Write the order in code if the same steps repeat.</p></div>

To build an agent swarm, give each worker a separate job and decide who checks the result. For example, one worker can check figures and another can open links. Have the coordinator collect both reports before the writer revises the draft.

<a href="https://harnessmd.com/download?src=how-to-build-an-agent-swarm&amp;cta=intro" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. [Set up your first office](/blog/how-to-install-and-use-munder-difflin/) before hiring agents. If you want the idea before the code, read [what a multi agent harness is](/blog/what-is-a-multi-agent-harness/) and [the main orchestration patterns](/blog/multi-agent-orchestration-patterns/).

## How do you divide work in an agent swarm?

Choose the pattern by following one request through the system.

1. **An agent as a tool.** The coordinator calls a worker, gets an answer and decides what to do next.
2. **A handoff.** Control moves to another agent, which usually sees the conversation so far. Good for routing a customer to the right specialist.
3. **A workflow in code.** A script or graph decides which jobs run together and where their results meet.

<figure class="mg" data-scene="routes"><img src="/blog/assets/media/how-to-build-an-agent-swarm/routes.png" width="1600" height="960" loading="lazy" decoding="async" alt="Three machines route a request back to its caller, transfer control or split the request and join two results."><figcaption>Follow the yellow task. Only the handoff changes who owns the conversation.</figcaption></figure>

## How do you build an agent swarm with Claude?

Use subagents. In Claude Code, save a Markdown file in `.claude/agents/`. Only `name` and `description` are required.

```markdown
---
name: fact-checker
description: Opens every source in a draft and reports claims it cannot find
tools: Read, WebFetch
model: sonnet
---
Open each link. Quote the line that supports each claim, or flag it.
```

The [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/subagents) accepts an `agents` option with `AgentDefinition`. Subagents can nest up to three levels. Use `max_budget_usd` to cap spend.

Experimental [agent teams](/blog/claude-code-agent-teams/) share a task list and exchange messages. Enable them with `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`. Dynamic workflows, [introduced on 28 May 2026](https://github.com/anthropics/claude-code/releases/tag/v2.1.154), use scripts with `agent()`, `parallel()` and `pipeline()`. The default limit is up to 16 concurrent agents, fewer on smaller machines.

## How does OpenAI do it?

Use the Agents SDK, which supersedes [OpenAI Swarm](https://github.com/openai/swarm). Inside an async function, give the manager two tools.

```python
from agents import Agent, Runner
refunds = Agent(name="Refunds", instructions="Handle refunds.")
billing = Agent(name="Billing", instructions="Handle invoices.")
manager = Agent(name="Manager", instructions="Call specialists as needed.",
    tools=[refunds.as_tool(tool_name="refunds", tool_description="Refunds"),
           billing.as_tool(tool_name="billing", tool_description="Invoices")])
result = await Runner.run(manager, input="Refund order 42")
```

Replace `tools` with `handoffs=[refunds, billing]` and the specialist takes over. Guardrails can stop a run. Sessions keep memory between runs. [Codex subagents](https://developers.openai.com/codex/subagents/) use TOML files in `.codex/agents/`.

For a refund request, use the tool if the manager needs a decision before replying. Use the handoff if the billing specialist should ask the customer for the missing invoice.

## How does Google ADK do it?

Use a [workflow graph](https://adk.dev/graphs/). Define two checks and a report node first. The tuple runs both checks in parallel and a `JoinNode` collects their results.

```python
from google.adk import Workflow
from google.adk.workflow import JoinNode, START
join = JoinNode(name="join")
workflow = Workflow(name="review",
    edges=[(START, (security_check, style_check), join, report)])
```

In [Google ADK 2.17.1 for Python](https://github.com/google/adk-python/tree/v2.17.1/src/google/adk/agents), `SequentialAgent` and `ParallelAgent` are deprecated. For [agent collaboration](https://adk.dev/workflows/collaboration/), put the workers in `sub_agents`. Use `mode="single_turn"` for a worker that returns an answer automatically and `chat` for a specialist who takes over. For remote agents, the [A2A protocol](https://github.com/a2aproject/A2A/releases/tag/v1.0.0) reached 1.0 in March 2026.

## What about LangGraph, CrewAI and Microsoft?

LangGraph lets you write the routing rules. CrewAI and Microsoft offer ready made patterns.

- **[LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents)** uses `Send` for parallel work and a reducer to merge results. [LangGraph Swarm](https://github.com/langchain-ai/langgraph-swarm-py) adds handoffs.
- **[CrewAI](https://docs.crewai.com/en/concepts/crews)** needs a `manager_llm` or `manager_agent` for `Process.hierarchical`.
- **[Microsoft Agent Framework](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)** announced 1.0 on 3 Apr 2026. It supports sequential, concurrent and handoff workflows.

| Stack | Worker as a tool | Handoff | Workflow in code |
| --- | --- | --- | --- |
| Claude | Subagents | No direct equivalent here | Dynamic workflows |
| OpenAI | `as_tool()` | `handoffs=[...]` | Your own `asyncio` code |
| Google ADK | `single_turn` mode | `chat` mode | `Workflow` |
| LangGraph | Subagent tools | `create_handoff_tool` | `StateGraph` with `Send` |

## Can one agent swarm use more than one provider?

Yes. Cursor built SQLite compatible databases in Rust. In July 2026, costs for its new harness ranged from $1,339 for an Opus 4.8 planner with Composer 2.5 workers to $10,565 for GPT-5.5 alone. Both passed the full sqllogictest suite.

<figure class="mg" data-scene="cost"><img src="/blog/assets/media/how-to-build-an-agent-swarm/cost.png" width="1600" height="960" loading="lazy" decoding="async" alt="Two price tags compare Cursor’s mixed model run at $1,339 with the single model configuration at $10,565."><figcaption>Both configurations passed sqllogictest in Cursor’s July 2026 study.</figcaption></figure>

A framework can route requests to different models. In Munder Difflin, pick an engine for each desk. Claude Code, Codex, Antigravity and Crush with a local model can share an office. Michael, the orchestrator, routes jobs through a board and mailboxes.

In October 2026 [our research scout](/blog/ai-agent-use-cases-our-office/) ran on Antigravity while other agents ran on Claude Code. The scout supplied links for the writer to work from.

<figure class="mg" data-scene="office"><img src="/blog/assets/media/how-to-build-an-agent-swarm/office.png" width="1600" height="960" loading="lazy" decoding="async" alt="Three desks use Claude Code, Codex and Gemini CLI to plan a job, write a draft and check it."><figcaption>One possible office. Each desk has its own engine and the draft travels by mailbox.</figcaption></figure>

For a mixed swarm, start with one draft and give each desk a clear assignment.

<ol class="steps">
<li>Hire a planner on your strongest model and tell it to split work into small, clear jobs.</li>
<li>Hire two workers on cheaper or local engines. <a href="/blog/local-llm-agent-team/">This local LLM guide</a> sets one up with Ollama.</li>
<li>Hire a checker on a different engine from the workers, and ask it to verify the original sources.</li>
<li>Set a token cap on each agent before the first run.</li>
</ol>

The [multi agent cost playbook](/blog/the-multi-agent-cost-playbook/) has more ways to keep the bill down. Try it with one job this week: <a href="https://harnessmd.com/download?src=how-to-build-an-agent-swarm&amp;cta=end" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- Anthropic, [Claude Code subagents](https://code.claude.com/docs/en/sub-agents), [agent teams](https://code.claude.com/docs/en/agent-teams) and [workflows](https://code.claude.com/docs/en/workflows) docs, checked 20 Dec 2026.
- OpenAI, [Agents SDK multi agent guide](https://openai.github.io/openai-agents-python/multi_agent/), [version 0.28.0](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0), checked 20 Dec 2026.
- Google, [ADK 2.0 docs](https://adk.dev/2.0/), google-adk 2.17.1, checked 20 Dec 2026.
- Anthropic, [How we built our multi agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 13 Jun 2025.
- Wilson Lin, [Agent swarms and the new model economics](https://cursor.com/blog/agent-swarm-model-economics), Cursor, 20 Jul 2026.

<link rel="stylesheet" href="/blog/assets/media/how-to-build-an-agent-swarm/motion.css"><script defer src="/blog/assets/media/how-to-build-an-agent-swarm/motion.js"></script>
