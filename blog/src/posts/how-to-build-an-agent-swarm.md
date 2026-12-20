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
secondaryKeywords: ["agent swarm", "ai agent swarm", "multi agent framework comparison", "openai agents sdk handoffs", "google adk workflow", "claude agent sdk subagents", "langgraph swarm"]
tags: ["Guides", "AI Agents", "Multi-Agent"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, jim, oscar, kevin, pam, michael]
feature: team
takeaways:
  - title: "Three pieces, every vendor"
    text: "An agent you call like a tool, a handoff, and a workflow written in code. The names change, the shape does not."
    source: "Official docs, checked 20 Dec 2026"
  - title: "Orchestration moved into code"
    text: "Claude Code workflows, ADK's Workflow and Microsoft's builders all write the fan out in a script, not in the model's head."
    source: "Docs, 2026"
  - title: "Mix models on purpose"
    text: "A strong planner with cheaper workers matched the quality of an all frontier swarm for about an eighth of the cost in Cursor's test."
    source: "Cursor, 20 Jul 2026"
faq:
  - q: "What is the easiest way to build an agent swarm?"
    a: "Start with one coordinator that calls two or three worker agents as tools, each with its own short instructions and a narrow set of tools. Every major SDK supports this. Add handoffs or a coded workflow only when you need them."
  - q: "Is OpenAI Swarm still maintained?"
    a: "No. Its own README calls it experimental and educational and says it has been replaced by the OpenAI Agents SDK. New projects should use the Agents SDK, which has handoffs, agents as tools, guardrails and sessions."
  - q: "Are SequentialAgent and ParallelAgent deprecated in Google ADK?"
    a: "In ADK 2.0 the Python source marks SequentialAgent and ParallelAgent as deprecated in favour of Workflow, a graph of nodes with fan out and a JoinNode. They still work. We checked google-adk 2.17.1 on 20 Dec 2026."
  - q: "Can one agent swarm use Claude, GPT and Gemini together?"
    a: "Yes. In code, frameworks such as LangGraph and the Microsoft Agent Framework accept models from several vendors. In Munder Difflin each agent picks its own engine, so one office can run Claude Code, Codex, Gemini CLI and a local model side by side."
  - q: "How much more does a swarm cost than one agent?"
    a: "Anthropic measured about 15 times the tokens of a chat for its multi agent research system, against about 4 times for a single agent. Cap spend per run or per agent before you scale up."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Every provider now gives you the same three pieces: an agent you call like a tool, a handoff that passes control, and a workflow written in code. Learn those once and each SDK reads the same. Then decide whether all your agents need the same model. Most swarms are cheaper when they don't.</p></div>

To build an agent swarm, give one coordinator a goal and two to five worker agents with narrow jobs, let the coordinator fan the work out in parallel, and have a separate agent check the result. Claude, OpenAI, Google and LangGraph all ship these pieces. This guide shows each one, as documented on 20 Dec 2026.

<a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If you want the idea before the code, read [what a multi agent harness is](/blog/what-is-a-multi-agent-harness/) and [the main orchestration patterns](/blog/multi-agent-orchestration-patterns/).

## What are the building blocks of every agent swarm?

There are three, and every stack has all of them by now.

1. **An agent as a tool.** The coordinator calls a worker, the worker starts with a clean context, and only its answer comes back. This is the workhorse.
2. **A handoff.** Control moves to another agent, which usually sees the conversation so far. Good for routing a customer to the right specialist.
3. **A workflow in code.** Fan out, join and loops are written as a script or a graph, so the model doesn't have to hold the plan in its head. This is the big change of 2026.

## How do you build an agent swarm with Claude?

With subagents. In Claude Code a subagent is a Markdown file in `.claude/agents/`, and only `name` and `description` are required:

```markdown
---
name: fact-checker
description: Opens every source in a draft and reports claims it cannot find
tools: Read, WebFetch
model: sonnet
---
Open each link. Quote the line that supports each claim, or flag it.
```

The Claude Agent SDK takes the same thing as an `agents` option with `AgentDefinition`. Subagents run in the background, nest up to three levels and can run at least 20 at once by default, and `max_budget_usd` caps the spend.

Two bigger tools sit on top. [Agent teams](/blog/claude-code-agent-teams/) are still experimental (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`): a lead spawns teammates who share a task list and message each other. Dynamic workflows, in beta since 28 May 2026, have Claude write a script with `agent()`, `parallel()` and `pipeline()`, running 16 agents at once by default.

## How does OpenAI do it?

With the Agents SDK. The original Swarm repo now says it has been replaced, so skip it. The SDK has both patterns in a few lines:

```python
from agents import Agent, Runner
refunds = Agent(name="Refunds", instructions="Handle refunds.")
billing = Agent(name="Billing", instructions="Handle invoices.")
manager = Agent(name="Manager", instructions="Call specialists as needed.",
    tools=[refunds.as_tool(tool_name="refunds", tool_description="Refunds"),
           billing.as_tool(tool_name="billing", tool_description="Invoices")])
result = await Runner.run(manager, input="Refund order 42")
```

Pass `handoffs=[refunds, billing]` instead and the specialist takes over the rest of the turn. Guardrails can stop a run, and Sessions keep memory between runs. In Codex, custom subagents are TOML files in `.codex/agents/`, and the docs warn they use more tokens than a single agent.

## How does Google ADK do it?

With a graph. ADK 2.0 adds `Workflow`, where a tuple of nodes runs in parallel and a `JoinNode` gathers the results:

```python
from google.adk import Workflow
from google.adk.workflow import JoinNode, START
join = JoinNode(name="join")
workflow = Workflow(name="review",
    edges=[(START, (security_check, style_check), join, report)])
```

The older `SequentialAgent` and `ParallelAgent` still run but are marked deprecated. `AgentTool` wraps an agent as a tool, and `sub_agents` gives an agent a `transfer_to_agent` handoff. For agents run by other teams or companies there is A2A, the agent to agent protocol, which reached 1.0 in March 2026.

## What about LangGraph, CrewAI and Microsoft?

- **LangGraph:** `Send` fans work out and a reducer merges it. The `langgraph-swarm` package adds handoff tools between peers, though LangChain's current guide steers people toward its Deep Agents harness.
- **CrewAI:** a `Crew` with `Process.hierarchical` gives you a manager agent that delegates. Memory is off unless you turn it on.
- **Microsoft Agent Framework:** reached 1.0 on 3 Apr 2026 and replaces AutoGen. It has Sequential, Concurrent, Handoff, GroupChat and Magentic builders.

| Stack | Worker as a tool | Handoff | Workflow in code |
| --- | --- | --- | --- |
| Claude | Subagents | Agent teams messages | Dynamic workflows |
| OpenAI | `as_tool()` | `handoffs=[...]` | Your own `asyncio` code |
| Google ADK | `AgentTool` | `sub_agents` | `Workflow` |
| LangGraph | Subagent tools | `create_handoff_tool` | `StateGraph` with `Send` |

## Can one agent swarm use more than one provider?

Yes, and it often should. In Cursor's July 2026 test, every model mix built a working SQLite in Rust, but costs ran from $1,339 for an Opus 4.8 planner with Composer 2.5 workers to $10,565 for GPT-5.5 alone. Cursor's summary: "Every mix produced similar quality, but the costs varied enormously."

In code, that means wiring several vendors' SDKs together. In Munder Difflin it is a setting. Each agent is the real command line tool you already use, signed in with your own plan, and each agent picks its own engine: Claude Code, Codex, Gemini CLI, Antigravity, Kimi Code, Qwen, OpenCode on a local model, and more. They pass work through mailboxes and a shared board, and Michael, the orchestrator, routes it.

The engines' own features still work inside each agent. On our floor in October, the research scout ran on Antigravity and the rest on Claude Code, and the fact reviewers for this blog are Claude Code subagents inside Jim's session. More in [the jobs our own agents do](/blog/ai-agent-use-cases-our-office/).

To try a mixed swarm:

<ol class="steps">
<li>Hire a planner on your strongest model and tell it to split work into small, clear jobs.</li>
<li>Hire two workers on cheaper or local engines. <a href="/blog/local-llm-agent-team/">This local LLM guide</a> sets one up with Ollama.</li>
<li>Hire a checker on a different engine from the workers, so they don't share blind spots.</li>
<li>Set a token cap on each agent before the first run.</li>
</ol>

The [multi agent cost playbook](/blog/the-multi-agent-cost-playbook/) has more ways to keep the bill down. Try it with one job this week: <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- Anthropic, [Claude Code subagents](https://code.claude.com/docs/en/sub-agents), [agent teams](https://code.claude.com/docs/en/agent-teams) and [workflows](https://code.claude.com/docs/en/workflows) docs, checked 20 Dec 2026.
- OpenAI, [Agents SDK multi agent guide](https://openai.github.io/openai-agents-python/multi_agent/), openai-agents 0.28.0, checked 20 Dec 2026.
- Google, [ADK 2.0 docs](https://adk.dev/2.0/), google-adk 2.17.1, checked 20 Dec 2026.
- Anthropic, [How we built our multi agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 13 Jun 2025.
- Wilson Lin, [Agent swarms and the new model economics](https://cursor.com/blog/agent-swarm-model-economics), Cursor, 20 Jul 2026.
