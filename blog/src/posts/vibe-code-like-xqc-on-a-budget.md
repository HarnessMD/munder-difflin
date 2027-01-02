---
title: "How to Build Like xQc Without Unlimited Tokens"
seoTitle: "Build Like xQc Without Unlimited Tokens or a Huge Budget"
description: "xQc's AI game streams ran into thousands of dollars of tokens. Here is how much he has spent, why swarms burn tokens, and how to build the same way for less."
date: 2026-12-21
checked: 2026-12-20
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "xqc tokens"
secondaryKeywords: ["free vibe coding", "how much did xqc spend on ai", "vibe coding on a budget", "agent swarm cost", "reduce ai token costs", "unlimited tokens", "cheap ai coding agents", "token cap per agent"]
tags: ["Guides", "Vibe Coding", "Costs", "AI Agents"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [kevin, jim, dwight, michael, oscar]
feature: subscriptions
takeaways:
  - title: "His bill is not public"
    text: "Reports put xQc's spend in the thousands of dollars. There is no published token total."
    source: "Decrypt, Net Influencer"
  - title: "More agents, more tokens"
    text: "Four agents finish about twice as fast as one but use about twice the tokens."
    source: "Schmid, 1 Dec 2026"
  - title: "Cap before you start"
    text: "A spend cap per agent and a breaker for loops do more for your bill than any prompt trick."
    source: "Our view"
faq:
  - q: "How much has xQc spent on AI tokens?"
    a: "There is no public total. Stream Centric reported Claude's usage meter showed $8,215.37 in extra spending after one stream that began on 11 December 2026, and Decrypt reported he said he had added $1,000 and later talked about loading $100,000 in credits. OpenAI's Codex lead also apparently raised his token allowance, Gizmodo reported."
  - q: "Did OpenAI give xQc unlimited tokens?"
    a: "xQc asked for a chat on 12 December and OpenAI's Codex lead Thibault Sottiaux replied, Net Influencer reported. Gizmodo reported that Sottiaux 'apparently gave xQc a massive increase in his AI token allowance'. We found no official statement of the size."
  - q: "Why do agent swarms cost so much?"
    a: "Every agent reads its own copy of the instructions and code, and each one writes its own output. Running more agents at once mostly buys speed, not savings. Philipp Schmid cites four agents finishing about twice as fast as one for about twice the tokens."
  - q: "Can I vibe code a game on a normal subscription?"
    a: "Yes, if you keep the team small, build the fun part first and stop agents that loop. xQc's bill grew while he ran dozens of agents at once for hours, which a normal budget does not need."
  - q: "Can I use local models to save money?"
    a: "Yes, for simpler jobs. Tools such as Ollama run open models on your own computer for free. A common split is the best paid model as the lead and cheaper or local models for routine work."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>xQc burned thousands of dollars of AI tokens building games on stream, helped, Gizmodo reported, by extra allowance from OpenAI. You can build the same way on a normal budget: one lead agent, two or three workers, the fun part first, cheaper models for routine work, and a hard cap on every agent's spend.</p></div>

You can build like xQc without his budget. His bill grew while he ran dozens of agents at once for hours, and some of that work went into a project he later deleted. Keep the team small, prove the fun part first, use cheaper models for routine work and cap every agent's spend, and most of his method still works.

<a href="https://harnessmd.com/download?src=vibe-code-like-xqc-on-a-budget&cta=intro" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. It runs on the subscriptions you already pay for, and we do not sell model access.

## How much has xQc spent on AI tokens?

There is no published total, and we found no token count from him. These are the reported figures:

<table class="tbl">
<thead><tr><th>Date</th><th>What was reported</th><th>Source</th></tr></thead>
<tbody>
<tr><td data-label="Date">11 Dec 2026</td><td data-label="What was reported">He posted he was "overspending on useless prompts"</td><td data-label="Source">Gizmodo</td></tr>
<tr><td data-label="Date">Stream from 11 Dec</td><td data-label="What was reported">$8,215.37 of extra spending on Claude's usage meter</td><td data-label="Source">Stream Centric, via Net Influencer</td></tr>
<tr><td data-label="Date">By 15 Dec</td><td data-label="What was reported">Said he had added $1,000, then talked about loading $100,000 in credits</td><td data-label="Source">Decrypt</td></tr>
<tr><td data-label="Date">By 14 Dec</td><td data-label="What was reported">OpenAI's Codex lead apparently raised his token allowance</td><td data-label="Source">Gizmodo</td></tr>
</tbody>
</table>

Gizmodo called it "a massive increase". We found no official statement of how much. For the full story of the streams, see [who xQc is and what he is building](/blog/who-is-xqc/).

## Why do agent swarms burn so many tokens?

Every agent reads its own copy of your instructions and the code it touches, and writes its own output. Ten agents on one game means ten readers, not one. Philipp Schmid cites a finding that four agents finish roughly twice as fast as one but use about twice the tokens. Swarms buy speed. They do not save money.

<figure class="mg" data-scene="readers"><img src="/blog/assets/media/vibe-code-like-xqc-on-a-budget/readers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. One brief on the left is copied to ten agent desks, one copy each. A counter of copies read climbs from one to ten as each copy lands."><figcaption>Ten agents on one game means ten readers of the same brief.</figcaption></figure>

xQc's streams add two more costs. Decrypt reported about 53 agents running at once, and on 14 December Codex lead Thibault Sottiaux showed him how to allow 128, warning it would "destroy your usage." Then there is waste: on 13 December he tried nine game ideas and deleted one whole project. Every agent hour on a dropped idea is spend you do not get back.

## How do you build like xQc on a budget?

Keep the team small and cap every agent. These eight steps do it.

<ol class="steps">
<li><strong>Start with one lead and two or three workers.</strong> Add an agent only when there is a part of the game nobody else is touching.</li>
<li><strong>Prove the fun part in grey boxes.</strong> Lauren Tan told xQc to get the fun part working before the graphics. Polishing graphics with a crowd of agents is an easy way to burn tokens.</li>
<li><strong>Explain once, in a file.</strong> Put the game idea, the rules and your words like "swarm it" in one shared note, so each agent reads it instead of you retyping it. <a href="/blog/how-to-mega-swarm-like-xqc/">Every way to mega swarm</a> lists the tools.</li>
<li><strong>Use the best model only where it counts.</strong> Give the lead your best model and let workers use cheaper ones. Local models through Ollama cost nothing per token for simple jobs. See [how to connect Ollama to Claude Code](/blog/how-to-connect-ollama-to-claude-code/).</li>
<li><strong>Use your plan before the meter.</strong> A subscription you already pay for comes with a set amount of use. Cap or switch off paid extra usage, so you decide when to spend more.</li>
<li><strong>Cap each agent.</strong> Set a token cap per agent before you start, so one agent stuck in a loop cannot spend your month.</li>
<li><strong>Stop loops early.</strong> If an agent repeats the same fix three times, stop it and rethink the task.</li>
<li><strong>Kill dead ideas the same day.</strong> He did this with the snowboarding game. Do it before you spend a swarm on it.</li>
</ol>

<figure class="mg" data-scene="models"><img src="/blog/assets/media/vibe-code-like-xqc-on-a-budget/models.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A lead desk carries a large chip marked best model. Three worker desks below carry smaller chips marked cheaper, cheaper and local. Work cards flow from the lead down to the workers."><figcaption>The best model leads. Cheaper and local models do the routine work.</figcaption></figure>

Building a web app instead of a game? [What Is Coolify?](/blog/what-is-coolify/) covers what your own server costs and the work that stays with you.

## How does Munder Difflin keep the token bill down?

It is built around the steps above. Each agent runs the real CLI you already use, such as Claude Code, Codex, Gemini CLI or OpenCode, signed in with your own plan, so you start from what you already pay for. You can give each agent its own engine and model, and point some at local models from Ollama, LM Studio or vLLM. See [how to run a mixed engine office](/blog/run-a-mixed-engine-office/).

Michael, the orchestrator, takes your request and hands pieces to the right agent. He asks you before spending or deleting anything. A circuit breaker watches every agent for loops, error storms and runaway spend, you can set a token cap for each agent, and the monitor tab shows each agent's tokens. Setup is in [how to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

<figure class="mg" data-scene="meter"><img src="/blog/assets/media/vibe-code-like-xqc-on-a-budget/meter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three agents each have a token meter with a cap line. Two meters rise slowly. The third, stuck in a loop, climbs fast, stops at its cap line and shows a capped label. Tapping resets the meters."><figcaption>A cap per agent: the one stuck in a loop stops at its line while the others keep working.</figcaption></figure>

That is xQc's method with a lid on it. <a href="https://harnessmd.com/download?src=vibe-code-like-xqc-on-a-budget&cta=end" data-event="download_clicked" data-placement="end">Get Munder Difflin</a>, hire a lead and two workers, and set your caps before the first prompt. For the habits that make his streams work, read [how to build like xQc](/blog/how-to-vibe-code-like-xqc/).

## Sources

- [xQc rage prompts AI agents to build games with OpenAI's help](https://gizmodo.com/streamer-xqc-is-rage-prompting-a-video-game-with-openais-help-he-should-probably-relax-2000852426), Gizmodo, 14 Dec 2026, read 20 Dec 2026
- [xQc's rage coding session](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead), Decrypt, 15 Dec 2026, read 20 Dec 2026
- [xQc turns vibe coding into a live show](https://www.netinfluencer.com/xqc-vibe-coding-live-show-ai-companies-join-stream/), Net Influencer, 16 Dec 2026, read 20 Dec 2026
- [xQc vibe coding: 7 lessons](https://www.datacamp.com/blog/lessons-from-xqc-vibe-coding-sessions), DataCamp, 18 Dec 2026, read 20 Dec 2026
- [OpenAI's Codex chief shows xQc how to put up to 128 AI agents to work on his game](https://cryptoslate.com/openais-codex-chief-shows-xqc-how-to-put-up-to-128-ai-agents-to-work-on-his-game/), CryptoSlate, 14 Dec 2026, read 20 Dec 2026
- [What are agent swarms?](https://www.philschmid.de/what-are-agent-swarms), Philipp Schmid, 1 Dec 2026, read 20 Dec 2026
- [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 20 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/vibe-code-like-xqc-on-a-budget/motion.css"><script defer src="/blog/assets/media/vibe-code-like-xqc-on-a-budget/motion.js"></script>
