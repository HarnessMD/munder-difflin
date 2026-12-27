---
title: "How to use Claude Opus 5.6 and Sonnet 5.6 in Munder Difflin"
seoTitle: "Claude Opus 5.6 in Munder Difflin: Pick It Per Agent"
description: "Opus 5.6 and Sonnet 5.6 are in Munder Difflin's model pickers with no app update. Where to pick them, per agent or as the default. Checked 22 Dec 2026."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude opus 5.6 munder difflin"
secondaryKeywords: ["use claude opus 5.6", "claude sonnet 5.6 agent", "claude opus 5.6 multi agent", "claude-opus-5-6 model picker"]
tags: ["Concepts", "Claude Code", "AI Agents"]
faq:
  - q: "Do I need to update Munder Difflin to get Claude Opus 5.6?"
    a: "No. The model lists come from a catalog file on the project's main branch, and the file says installed apps refresh within 6 hours of a change. Opus 5.6 and Sonnet 5.6 were added on 21 Dec 2026 (UTC)."
  - q: "Where do I pick Claude Opus 5.6 in Munder Difflin?"
    a: "Per agent: in the Model field when you add an agent, or in that agent's model picker in the Command Center for an agent you already have. For every new Claude agent, set the Default agent model in Settings, under Agents & Models."
  - q: "Does Munder Difflin charge for Claude Opus 5.6?"
    a: "No. Munder Difflin is free and open source. Your agents run on the Claude Code sign in you already have, so the model must be on your Claude plan. Anthropic's launch post says both models are on all paid plans."
  - q: "Can different agents use different Claude models?"
    a: "Yes. Each agent has its own Model setting, so one agent can run Opus 5.6 while another runs Sonnet 5.6 or an engine from another company."
---

Claude Opus 5.6 and Sonnet 5.6 are already in Munder Difflin's model pickers, with no app update. Pick "Opus 5.6" or "Sonnet 5.6" in an agent's Model field, or set one as the Default agent model in Settings. Your agents run them through Claude Code on your own Claude plan. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-in-munder-difflin&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source |
|---|---|---|
| Picker labels (Claude Code engine) | Opus 5.6, Sonnet 5.6 | [model catalog](https://github.com/HarnessMD/munder-difflin/blob/main/docs/model-catalog.json), read 22 Dec 2026 |
| Model IDs passed to Claude Code | claude-opus-5-6, claude-sonnet-5-6 | same |
| How fast installed apps see a new model | "within 6 hours of a push to main" | same |
| Labels for the OpenCode engine | Claude Opus 5.6 (Anthropic), Claude Sonnet 5.6 (Anthropic) | same |
| Anthropic release date | 21 Dec 2026 | [Anthropic launch post](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |

For what the models are, read our pages on [Claude Opus 5.6](/blog/claude-opus-5-6/) and [Claude Sonnet 5.6](/blog/claude-sonnet-5-6/).

## Why is Opus 5.6 there without an update?

Because Munder Difflin's model lists are data, not code. The app fetches a catalog file from the main branch of its public repository, and the file's own note says "a new model ships WITHOUT a release". The same note says apps refresh "within 6 hours of a push to main", and a list compiled into each build stays as a fallback, so a picker is never empty.

Opus 5.6 and Sonnet 5.6 were added to that file within hours of Anthropic's release (21 Dec 2026, UTC). If you do not see them yet, restart the app later in the day. Every command field also stays editable, so you can type the model ID yourself.

<figure class="mg" data-scene="refresh"><img src="/blog/assets/media/claude-opus-5-6-in-munder-difflin/refresh.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A catalog file labelled model-catalog.json gains two new rows, Opus 5.6 and Sonnet 5.6. An arrow carries them to a laptop showing a model picker, under a clock labelled within 6 hours."><figcaption>How a new model reaches the app. Source: Munder Difflin's model catalog file, read 22 Dec 2026.</figcaption></figure>

## How do I pick Opus 5.6 for one agent?

Open the agent's Model field and choose "Opus 5.6". You find the field in two places:

1. **When you add an agent.** The Engine section reads "provider · model · command". Pick Claude Code as the engine, then Opus 5.6 under Model.
2. **On an agent you already have.** Open the Command Center and find that agent. Its model picker lists the same options, and the note beside it reads "(restarts agent)": changing the model restarts that agent, so let it finish its current step first.

The app passes the ID to Claude Code as its model flag, which is why the agent then runs `claude-opus-5-6`. Claude Code uses its own sign in, and [Claude's pricing page](https://claude.com/pricing) says Claude Code is included in all paid plans, so you need a paid Claude plan. Anthropic's [launch post](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) says both models are on all paid plans.

## How do I make Opus 5.6 the default for every new agent?

Go to Settings, then Agents & Models, then Default agent model. The setting's own description says every newly spawned Claude agent, the orchestrator included, starts on this model unless you pick another one for that agent. The default is marked "· default" in every model picker, so you can see which agents follow it.

A default only touches new agents. Agents already on the floor keep their model until you edit them.

<figure class="mg" data-scene="pickers"><img src="/blog/assets/media/claude-opus-5-6-in-munder-difflin/pickers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two panels side by side. The left panel, Add agent, has a Model field that opens to show Opus 5.6. The right panel, Settings, Agents and Models, has Default agent model set to Opus 5.6, marked default."><figcaption>The two places to pick a model in Munder Difflin. Source: the app's settings text, read 22 Dec 2026.</figcaption></figure>

## Which agents should get Opus 5.6 and which Sonnet 5.6?

Give the long, open ended jobs to Opus 5.6 and the well scoped, repeated ones to Sonnet 5.6. That is Anthropic's own split: its [Opus 5.6 page](https://platform.claude.com/docs/en/models/opus-5-6/overview) calls it the model "to start with for most workloads", and its [Sonnet 5.6 page](https://platform.claude.com/docs/en/models/sonnet-5-6/overview) says Sonnet is built for well scoped coding, agent and enterprise work.

In a team of agents that might look like this:

- **Orchestrator:** Opus 5.6, because it plans, splits work and checks results.
- **Researcher or analyst:** Opus 5.6 for long reading and reports.
- **Reviewer, formatter, ticket triage:** Sonnet 5.6, for high volume, well defined steps.

Anthropic also says Sonnet 5.6 "costs around 10% more at default levels in Claude Code" than Sonnet 5.5 because it pulls more tools into context, and suggests Low effort to cut that. Our page on [Sonnet 5.6 vs Opus 5.6](/blog/claude-sonnet-5-6-vs-opus-5-6/) compares the two in detail, and [Which Claude model for agents](/blog/best-claude-model-for-agents/) adds Fable 5.2 and Haiku 5.5.

<figure class="mg" data-scene="team"><img src="/blog/assets/media/claude-opus-5-6-in-munder-difflin/team.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three desks appear one by one. The first, Orchestrator, gets an Opus 5.6 badge. The second, Researcher, gets Opus 5.6. The third, Reviewer, gets Sonnet 5.6."><figcaption>One way to split a team by model. Anthropic's model pages, read 22 Dec 2026.</figcaption></figure>

## Can I run Opus 5.6 through another engine?

Yes, through OpenCode. The catalog lists "Claude Opus 5.6 (Anthropic)" and "Claude Sonnet 5.6 (Anthropic)" for the OpenCode engine, which uses an Anthropic API key that you add in Integrations, under Keys and secrets, rather than a Claude plan. API use is billed by Anthropic per token; our [pricing page](/blog/claude-opus-5-6-pricing/) lists every rate.

Munder Difflin also runs engines such as Codex and Gemini CLI on your own computer, with subscriptions you already pay for, so one agent can run Opus 5.6 while another runs a model from another company. To set it up, [download Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-in-munder-difflin&cta=end) and follow the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Sources

- Munder Difflin model catalog: https://github.com/HarnessMD/munder-difflin/blob/main/docs/model-catalog.json
- Anthropic launch post: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
- Claude pricing: https://claude.com/pricing
- Claude Opus 5.6 overview: https://platform.claude.com/docs/en/models/opus-5-6/overview
- Claude Sonnet 5.6 overview: https://platform.claude.com/docs/en/models/sonnet-5-6/overview

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-in-munder-difflin/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-in-munder-difflin/motion.js"></script>
