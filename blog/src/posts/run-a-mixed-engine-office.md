---
title: "How Do You Run Several AI Engines in One Office?"
seoTitle: "Several AI Engines in One Office: Set It Up"
description: "Run several AI engines in one Munder Difflin office: pick an engine and model for each agent, change it later, and see where keys and limits sit."
date: 2026-07-03
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "ai engines"
secondaryKeywords: ["mixed engine ai agent office", "claude code and codex in one app", "multiple ai engines", "second ai engine as a checker"]
tags: ["Guides", "Multi-Agent", "Engines"]
faq:
  - q: "Can I use Claude Code and Codex in the same office?"
    a: "Yes. Add one agent on each. For Claude Code, use your paid Claude plan. If you live in the EEA, Switzerland or the UK, use Claude Team or Enterprise for work. Codex takes a ChatGPT plan or OpenAI API key. Each maker's terms and limits apply."
  - q: "Do I need an API key for every engine?"
    a: "No. Claude Code and Codex use their own sign in. Keys for OpenCode, Crush, Pi and Qwen go into the app under Integrations, Keys and secrets."
  - q: "Does Munder Difflin sell access to AI models?"
    a: "No. Our plans cover the app. Run a local model or use your provider account or API key. Pay any model charges directly to the provider."
  - q: "Can I change an agent's engine later?"
    a: "Yes. Open the agent, press Show details, pick another Provider or Model and press Restart now. A new provider starts a fresh conversation, so have the agent write down where it stands first."
  - q: "Which engine should run the orchestrator?"
    a: "Your choice: we don't rank them. You pick one during setup and can change it on the orchestrator's screen, under Configuration. Copilot and Kimi Code can't take that seat."
---

To run several AI engines in one office, add an agent in Munder Difflin, pick its **Provider** and **Model**, then add the next agent on another engine. Use a local model or your own provider plan or API key. Each provider's limits and terms still apply. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=run-a-mixed-engine-office&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Which AI engines can you run?

Twelve, and six of them start on our Free plan. An engine is the program an agent runs on, such as Claude Code or Codex.

| Our plan | Engines that start |
|---|---|
| Free | Claude Code, Codex, Antigravity, Grok, Qwen, Crush |
| Pro, Max or a Teams seat | Those six, plus Pi, OpenCode, Gemini CLI, Copilot, Kimi Code and Cursor's `cursor-agent` |

The app gives the reason: on Free, those other engines can't start yet "because the app cannot count its tokens".

## Whose limits apply?

Each provider's limits and terms apply. The app starts the maker's own program. On Free, your agents also share the app's monthly token allowance.

* **Claude Code:** On Claude Pro, Max and Ultra, use in Claude and Claude Code [counts against the same limits](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan). Anthropic bills API key use separately. Anthropic says its advertised limits for Pro, Max and Ultra ["assume ordinary, individual usage"](https://code.claude.com/docs/en/legal-and-compliance). If you live in the [EEA, Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf) or the [UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf), use Team or Enterprise for work: the consumer terms there rule out business use.
* **Codex:** your ChatGPT plan includes a usage allowance. A session with an API key is [billed separately](https://learn.chatgpt.com/docs/pricing), at API prices.
* **Gemini CLI:** Google keeps it for Gemini Code Assist licenses and older paid API keys. Free and Google AI Pro or Ultra accounts [have moved to Antigravity](https://github.com/google-gemini/gemini-cli).

Agents on one account can share an allowance. Check the provider's billing settings. Paid credits may let work continue when that allowance runs out.

<figure class="mg" data-scene="feedbag"><img src="/blog/assets/media/run-a-mixed-engine-office/feedbag.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A goose, a goat and a big dog type at three office desks, each with its own bag of oats labelled Claude plan, ChatGPT plan or API key. The goat's bag runs empty, so it naps under a turning clock until a hand from outside fills that same bag again. Tapping the scene plays it again."><figcaption>Here the agents use a Claude plan, a ChatGPT plan and an API key.</figcaption></figure>

## How do you add an agent on the engine you want?

You pick the engine in the form where you name the agent.

1. Open **Agents** and press **Add an agent**.
2. Fill in **Name**, **Role: what this agent owns** and **Goal: what done looks like, in one line**. Pick a **Folder**.
3. Under **Provider**, choose the engine. Under **Model**, pick a model or keep the selection shown.
4. Read **Command**. The app writes this line from your picks, and it's the line that starts the agent.
5. Press **Add agent**, then open the agent.
6. For a missing engine, press **Install** if offered and watch in **Terminal**. Otherwise follow the manual steps and press **Check again** if shown. You must put `Node.js` on first if the install needs it.
7. Follow the sign in prompt. Press **Open link** if offered. After signing in, press **Setup complete, start agent** if shown. For keys, see the troubleshooting table.

<figure class="mg" data-scene="photobooth"><img src="/blog/assets/media/run-a-mixed-engine-office/photobooth.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person turns two dials on a mint photo booth, labelled Provider and Model. A flash, and a sheet of paper labelled Command slides out. The person reads it to the end, then opens the curtain, and a small agent walks to an empty desk and waits. Tapping the scene plays it again."><figcaption>You pick Provider and Model. The app writes the Command, and you read it.</figcaption></figure>

It worked when the agent answers a small question. **Show details** on its screen lists the provider and model under **Engine**.

## Where do the keys live?

In the app, not in the chat. Claude Code and Codex use their own sign in. Keys for OpenCode, Crush, Pi and Qwen go into **Integrations**, under **Keys and secrets**. A model on your own computer needs an address too: for OpenCode, Crush and Qwen that's in **Settings**, under **Agents & Models**. Pi reads ~/.pi/agent/models.json. See the [open models guide](/blog/run-munder-difflin-on-open-models/) for examples.

## How do you change an engine later?

Open the agent, press **Show details**, pick another **Provider** or **Model**, and press **Restart now**. With the same provider, the app tries to pick the conversation up again. A new provider starts a fresh one, so ask the agent for a short handover note first. For the orchestrator, use **Configuration** on its own screen.

## When is a second engine worth it?

When it has a clear job of its own, such as checking the first one's work. Here's a layout to start with. It's an example, not a ranking.

| Seat | Engine, for example | Job |
|---|---|---|
| Orchestrator | The one you chose at setup | Splits the work and hands it out |
| Builder or writer | Claude Code | Makes the first version |
| Checker | Codex | Lists problems, changes nothing |

Our view: a checker from another maker may notice something the builder missed. It can also miss the same mistake, so the last look and your yes stay with you.

<figure class="mg" data-scene="hanger"><img src="/blog/assets/media/run-a-mixed-engine-office/hanger.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent labelled builder admires its new jacket in a mirror. A second agent, labelled checker, walks behind it and sees the coat hanger still inside. It shows a drawing to a person at a desk labelled your yes, who gives a thumbs up, and the hanger comes out. Tapping the scene plays it again."><figcaption>The builder looks from the front, the checker from behind. Then it needs your yes.</figcaption></figure>

Add one engine at a time. Check its account or local server and any charges.

## What can you ask a mixed office?

Send these to the orchestrator from **Home**:

```text
List every agent with its engine, its model and its open tasks. Change nothing.
```

```text
Have the writer turn my notes into a one page draft. Then have the checker compare every figure with the notes and list what doesn't match. Show me both here. Send nothing outside this office.
```

## What if an engine doesn't start?

Start with the message on the agent's screen.

| What you see | Why | What to do |
|---|---|---|
| "On the free plan this engine cannot start yet" | It's one of the six that need Pro, Max or a Teams seat | Pick one of the Free six, or change your plan with us |
| "is not installed on this computer" | Missing program | Use **Install** if offered. After manual setup, use **Check again** if shown |
| "This engine needs an API key" | The engine requests a key | For OpenCode, Crush, Pi or Qwen, select the matching provider in the app, paste the key, press **Save key** and restart the agent. Otherwise follow the engine's instructions |
| "This line starts" one engine, "but the provider is" another | You edited **Command** | Pick the matching provider, or change the line |
| The engine reports a usage limit | A model or account limit may apply | Check the provider's reset times and extra charges |

## What stays private?

Your agents' memory and tasks are files on your computer. But each engine sends what it works on to its own provider, or to the model server you chose. Two engines can mean two companies that receive the same document. Use approved providers for sensitive files. A working folder alone cannot limit access. See [folder permissions for temporary agents](/blog/ai-agent-folder-permissions/).

Next: [make agents ask first](/blog/human-in-the-loop-approving-ai-agents/), or browse [all guides](/blog/topics/guides/). [Munder Difflin](https://harnessmd.com/download?src=run-a-mixed-engine-office&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* Anthropic: [Claude Code on a paid plan](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan), [legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
* OpenAI: [Codex plans](https://learn.chatgpt.com/docs/pricing). Google: [Gemini CLI](https://github.com/google-gemini/gemini-cli)
* Our [desktop app](https://harnessmd.com/download) and the [source for Classic](https://github.com/HarnessMD/munder-difflin), read 30 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/run-a-mixed-engine-office/motion.css"><script defer src="/blog/assets/media/run-a-mixed-engine-office/motion.js"></script>
