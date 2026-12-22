---
title: "How to Vibe Code Like xQc: Swarms, Rage Prompts and What Actually Works"
seoTitle: "How to Vibe Code Like xQc, Minus the Chaos"
description: "xQc builds games by talking to swarms of AI agents. Here is his setup, the habits worth copying, the ones to skip, and how to run it as a calm agent team."
date: 2026-12-21
checked: 2026-12-20
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "vibe code like xqc"
secondaryKeywords: ["how to vibe code", "how to build like xqc", "xqc swarm prompt", "rage prompting", "agent swarm", "xqc claude code", "xqc codex", "vibe coding a game with ai"]
tags: ["Guides", "Vibe Coding", "AI Agents", "Orchestration"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [jim, pam, dwight, kevin, michael, michael]
feature: team
takeaways:
  - title: "Talk, then show"
    text: "Say what you want out loud with lots of context, then show it with a recording or a sketch."
    source: "CryptoSlate, DataCamp"
  - title: "Fun before pretty"
    text: "Get the core game working before you spend agents on graphics."
    source: "Lauren Tan on stream, 13 Dec 2026"
  - title: "One lead, few workers"
    text: "Put one agent in charge and split only work that does not overlap. More agents cost more."
    source: "Schmid, 1 Dec 2026"
faq:
  - q: "How does xQc vibe code?"
    a: "He talks to AI coding agents instead of writing code. He started with Claude Code connected to Roblox Studio, later used OpenAI's Codex with Unreal Engine 5, put one agent in charge of the others and sent many agents at a task at once, which he calls swarming."
  - q: "What is xQc's swarm prompt?"
    a: "His instruction was roughly that 'swarm' means opening a bunch of sub agents and splitting the work between them. He later made up 'zerg it' for an even bigger push. The useful idea is a short word that always means the same thing to your agents."
  - q: "Does rage prompting actually work?"
    a: "The shouting is not the secret. What works is that he gives agents a lot of context and reacts to every result. You can get the same effect calmly by talking through what you want and showing examples."
  - q: "Do I need to know how to code to build a game with AI agents?"
    a: "Not to start. xQc says he has no coding knowledge. You do need someone, or some agent, to keep version control and test that things still work, or you will lose progress."
  - q: "How many AI agents should I run at once?"
    a: "Start with one lead and two or three workers. Philipp Schmid cites a finding that four agents finish about twice as fast as one but use about twice the tokens, so add agents only for parts that do not overlap."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>To build like xQc, talk to your agents with lots of context, show them what you mean, get the fun part working first, put one agent in charge and split only work that does not overlap. Skip the parts that cost him money and time: 53 agents at once, version control as an afterthought and thousands of dollars of extra spend.</p></div>

To build like xQc, stop polishing prompts and start talking. He describes what he wants out loud, shows the agents what he means, puts one agent in charge of the rest, and sends groups of agents at parts of the game that can be built side by side. Then he plays the result and reacts.

<a href="https://harnessmd.com/download?src=how-to-vibe-code-like-xqc&cta=intro" data-event="download_clicked" data-placement="intro">Munder Difflin</a> is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If you are new to xQc, start with [who xQc is and what he is building](/blog/who-is-xqc/).

## What is xQc's setup?

From his streams between 8 and 14 December 2026, the setup looks like this:

- **A place the agents can run the game.** First Claude Code connected to Roblox Studio, later Unreal Engine 5.
- **A lead agent.** He moved the lead role to OpenAI's Codex and had Claude write a handover first.
- **Workers by area.** Dexerto reported separate sessions for cars, the island, graphics and gameplay.
- **His voice.** He talks, often loud, and tests the builds himself.

None of this needs coding skills. It needs a clear picture of the game in your head and the patience to play every version.

## How do you build like xQc, step by step?

Work through these eight steps in order.

<ol class="steps">
<li><strong>Pick a target your agents can test.</strong> A game engine with an editor the agent can drive, like Roblox Studio, saves you from copying files by hand.</li>
<li><strong>Talk, do not craft.</strong> Say what you want the way you would to a friend, with every detail you can think of. Context matters more than wording.</li>
<li><strong>Get the fun part working first.</strong> This was Lauren Tan's advice on his 13 December stream. Grey boxes that are fun beat a pretty map you cannot play.</li>
<li><strong>Show, do not only tell.</strong> Thariq Shihipar told him to record himself playing so the agents can see what he likes. Sketches and screenshots work too.</li>
<li><strong>Name your moves.</strong> "Swarm it" always means the same thing to his agents. Save words like that as a project rule so you do not explain them each time. Here is <a href="/blog/how-to-mega-swarm-like-xqc/">every way to run that swarm</a>.</li>
<li><strong>Put one agent in charge.</strong> The lead splits the work, hands it out and checks it. When you switch tools, have the old lead write a handover.</li>
<li><strong>Split only what does not collide.</strong> Cars and the island can be built at the same time. Two agents editing the same file will fight.</li>
<li><strong>Kill bad ideas fast.</strong> He deleted a snowboarding prototype the same day it failed. That is a feature, not a mistake.</li>
</ol>

<figure class="mg" data-scene="steps"><img src="/blog/assets/media/how-to-vibe-code-like-xqc/steps.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A bead travels a winding path with eight numbered stops: target, talk, fun first, show, name moves, one lead, split, kill. Each stop lights up as the bead arrives."><figcaption>The eight steps as one path, from a target the agents can test to dropping ideas that fail.</figcaption></figure>

## What should you not copy from xQc?

Three things. First, the scale. Decrypt reported about 53 agents running at once, which strained his computer until he paused them all. Second, leaving version control late. On 12 December he told an agent to "do the git thing" without knowing what Git was. Ask your lead agent to save a working version after every change you like, so a bad change never wipes a good one.

Third, the extra spend. He posted on 11 December that he was "overspending on useless prompts." Reports put one stream's extra Claude spending above $8,000. Set a cap per agent before you start. Our guide to [building like xQc without unlimited tokens](/blog/vibe-code-like-xqc-on-a-budget/) goes through the cheap version.

<figure class="mg" data-scene="versus"><img src="/blog/assets/media/how-to-vibe-code-like-xqc/versus.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in two halves. On the left, a loose swarm of grey dots wanders and bumps. On the right, the same work sits on a calm board with to do, doing, blocked and done columns, and cards move across under one lead."><figcaption>The same work as a loose swarm and as a team with a lead and a board.</figcaption></figure>

## Does rage prompting actually work?

Partly, but not for the reason it looks like. His prompts work because they are packed with context and he reacts to every result. The anger is style. You get the same effect if you speak your idea out loud, paste in a reference video and reply fast to each build.

Agent count is the other lever people overrate. Philipp Schmid cites a finding that four agents finish roughly twice as fast as one but use about twice the tokens. He adds that a small task in one file is cheaper with a single agent. Codex lead Thibault Sottiaux showed xQc how to let Codex call 128 agents on 14 December, then warned it would "destroy your usage." Start with one lead and two or three workers.

<figure class="mg" data-scene="agents"><img src="/blog/assets/media/how-to-vibe-code-like-xqc/agents.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation with a toggle between 1 agent and 4 agents. With four agents the time bar shrinks to about half and the token bar grows to about double."><figcaption>The finding Philipp Schmid cites, drawn: four agents take about half the time and about twice the tokens.</figcaption></figure>

## How do you run an xQc style team in Munder Difflin?

Munder Difflin turns his setup into an office you can watch. Michael, the orchestrator, plays the lead agent: you tell him what you want and he hands each piece to the right agent. You hire workers by role, such as World, Gameplay and Tester, and each one runs the real CLI you already use, like Claude Code or Codex, signed in with your own plan. You can mix them in one office, the way xQc mixed Claude and Codex.

Work shows on a board with to do, doing, blocked and done columns, so you can see who is on what. Michael asks you before spending, deleting or changing scope. A circuit breaker watches every agent for loops and runaway spend, and you can set a token cap for each one. Setup is in [how to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

You keep the fun part of xQc's streams, talking and watching it come together, without the 53 agent pileup. <a href="https://harnessmd.com/download?src=how-to-vibe-code-like-xqc&cta=end" data-event="download_clicked" data-placement="end">Get Munder Difflin</a> and start with one lead and two workers.

## Sources

- [xQc is building a Roblox game with Claude](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/), Dexerto, 11 Dec 2026, read 20 Dec 2026
- [OpenAI's Codex chief shows xQc how to put up to 128 AI agents to work on his game](https://cryptoslate.com/openais-codex-chief-shows-xqc-how-to-put-up-to-128-ai-agents-to-work-on-his-game/), CryptoSlate, 14 Dec 2026, read 20 Dec 2026
- [xQc's rage coding session](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead), Decrypt, 15 Dec 2026, read 20 Dec 2026
- [xQc vibe coding: 7 lessons](https://www.datacamp.com/blog/lessons-from-xqc-vibe-coding-sessions), DataCamp, 18 Dec 2026, read 20 Dec 2026
- [What are agent swarms?](https://www.philschmid.de/what-are-agent-swarms), Philipp Schmid, 1 Dec 2026, read 20 Dec 2026
- [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 20 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/how-to-vibe-code-like-xqc/motion.css"><script defer src="/blog/assets/media/how-to-vibe-code-like-xqc/motion.js"></script>
