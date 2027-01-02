---
title: "What Is OpenCode? What's Free, What You Pay and the Licence"
description: "OpenCode is a free, open source coding agent from Anomaly. See which models cost nothing, what the paid ones cost, and how to make it ask before it acts."
date: 2026-09-29
updated: 2027-01-02
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "what is opencode"
secondaryKeywords: ["opencode", "open code", "is opencode free", "opencode free", "opencode license", "opencode install", "opencode zen", "opencode vs claude code"]
tags: ["Concepts", "Open Source", "CLI Agents", "Engines"]
faq:
  - q: "Is OpenCode free?"
    a: "The OpenCode app is free, and it comes with some free models that need no account, each for a limited time. Other models cost money: your own API key, prepaid credits in OpenCode Console, or OpenCode Go from $10 a month. Models on your own computer have no provider bill. Checked on opencode.ai on 28 Dec 2026."
  - q: "What is the OpenCode license?"
    a: "OpenCode is under the MIT License. The licence file in its GitHub repository, read 28 Dec 2026, lets you use, copy, change, share and sell the software if you keep the copyright and licence notice. The models you connect and OpenCode's own hosted services have separate terms."
  - q: "Can OpenCode use my Claude Pro or Max subscription?"
    a: "OpenCode offers a Claude Agent provider that runs Claude Code on your machine with your Claude plan. Anthropic's legal page, read 28 Dec 2026, says it doesn't permit third-party developers to route requests through Pro or Max credentials on behalf of their users. If your Claude account matters to you, ask Anthropic first or use an API key."
  - q: "Is OpenCode the same as Crush?"
    a: "No. Crush comes from Charm and continues an older, archived project that was also called OpenCode. The OpenCode on opencode.ai is made by Anomaly. The licences differ too: OpenCode uses the MIT License, while Crush uses the Functional Source License 1.1 with an MIT future licence."
  - q: "Does OpenCode run locally?"
    a: "The OpenCode agent runs on your computer, but the model often doesn't. With a hosted model, free ones included, your prompts and the code it reads go to that model's provider. To keep the model local too, connect one through Ollama, LM Studio or vLLM, which OpenCode's docs cover."
---

OpenCode is an open source AI coding agent made by Anomaly, for your terminal or desktop. It reads your project, edits files and runs commands. The app is free under the MIT License. Some models are free for a limited time, some run on your computer, and others need a key, credits or a subscription. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-opencode&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is OpenCode?

OpenCode, or open code, puts an AI model to work on your code: you describe a change, and it makes it. You choose the model. Its [home page](https://opencode.ai/) counts "200+ LLM providers through Models.dev, including local models".

The code is at [anomalyco/opencode](https://github.com/anomalyco/opencode), where the newest release on 30 Dec 2026 was 2.7.0. It comes as a terminal app, a web app and a desktop app, still marked beta in the README. A phone app lets you "start, steer and approve sessions".

Coming from version 1? Read [what changed in OpenCode 2.0](/blog/opencode-2-0/), then [what 2.6 breaks](/blog/opencode-2-6/).

## Is OpenCode free?

Yes, the app is: "OpenCode is 100% free to use", says its [product page](https://opencode.ai/product), read 28 Dec 2026. The model is what can cost money. Prices from the docs, same day:

| Model | What you pay |
| --- | --- |
| OpenCode's [free models](https://opencode.ai/docs/console/models/) | Nothing, "for a limited time". No account needed |
| Your own computer, through Ollama, LM Studio or vLLM | No provider bill |
| Your own API key | The provider's rates |
| ChatGPT Plus or Pro, GitHub Copilot, or Google AI Ultra (a pilot) | Your plan, within its limits |
| OpenCode Console, its paid model list | Prepaid credits. [A fee of 4.6% + $0.31](https://opencode.ai/docs/console/billing/) comes on top, so $50 of credit costs $52.61 |
| [OpenCode Go](https://opencode.ai/docs/console/go/), an optional subscription | $10 a month, Go Plus $40, Go Teams $20 per member |

Go lets you use 20% of the monthly allowance in 5 hours and 50% in a week. How far that goes depends on the model. Older guides call the paid list Zen; Zen's old docs address now opens the Console models page.

## What happens to your code on a free model?

It goes to a hosted model, and some may learn from it. From the [models page](https://opencode.ai/docs/console/models/):

* **Big Pickle and Flint 1.1 Free:** "collected data may be used to improve the model". **Iceman Free and Tidepool Alpha Free:** it "is retained and used" for that.
* **The two free Nemotron models:** "Trial use only", so no personal or confidential data.
* **Hy4.1 flash Free:** the provider keeps no data and doesn't train on it.

<figure class="mg" data-scene="cookbook"><img src="/blog/assets/media/what-is-opencode/cookbook.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent, labelled free cook, cooks for a person. The full plate is marked yours. The agent also writes in a tiny notebook, marked may improve the model. The person lifts out a thick old cookbook marked work code, sees the pencil go up, shuts the book and sits on it. Tapping the scene plays it again."><figcaption>Some free models may learn from what you send. Look before you put work code in.</figcaption></figure>

OpenCode's [terms](https://opencode.ai/legal/terms-of-service) add that on an unpaid account it may use your input and the output to "further develop and improve our Services", except content from connected services. With a Google AI Ultra sign in, Google logs prompts and code, and people may review them. For work code, ask your employer first.

## How do you install OpenCode?

Download the desktop app from [opencode.ai](https://opencode.ai/product), or install the terminal app from the [docs](https://opencode.ai/docs/):

| System | Command |
| --- | --- |
| macOS, Linux | `curl -fsSL https://opencode.ai/v2/install \| bash` |
| Homebrew | `brew install anomalyco/tap/opencode-v2` |
| npm | `npm install -g @opencode/cli` |

On Windows, take the desktop app or the standalone download on the docs page: "Windows package managers are not supported". Older guides, ours included, gave `npm install -g opencode-ai`. On 28 Dec 2026 that still installed version 1. If a package manager installed your version 1, [remove it first](https://opencode.ai/docs/migrate-v1/).

Then run `opencode` in your project folder. Type `/connect` to add a provider and `/models` to pick a model.

## Does OpenCode ask before it acts?

Mostly not. By default, version 2 edits files, runs shell commands and reaches files outside your project without a prompt, says the [permissions page](https://opencode.ai/docs/permissions/). The read tool does ask before opening `.env` files, but a shell command doesn't.

Type `/agents` to switch between the two main agents. Build does the work. Plan's edit tools can't change project files. Its shell commands can, without asking by default, despite what the README says.

To make both ask before shell commands and before they leave your project, add these two rules to `~/.config/opencode/opencode.jsonc`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "external_directory", "resource": "*", "effect": "ask" }
  ]
}
```

Four limits:

* Build still edits project files without asking. To change that, add an `edit` rule with `ask` under [`agents.build.permissions`](https://opencode.ai/docs/agents/), and under `agents.general.permissions` too: Build and Plan can both start this helper, and it has its own rules. At the top level, the rule also lifts Plan's ban on edits.
* Since [2.7.0](https://github.com/anomalyco/opencode/releases/tag/v2.7.0), agent scripts can call OpenCode itself, outside your shell rule. Add `opencode_api` with `ask` in the same two places.
* The last matching rule wins, and a project's own settings load later. Check them in projects you didn't write.
* Shell commands run with your user's rights: read them first.

<figure class="mg" data-scene="lawnmower"><img src="/blog/assets/media/what-is-opencode/lawnmower.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent mows a garden marked your project, rolls out through the open gate and leaves a neat stripe in a neighbour's picnic blanket. The person hangs up two signs, outside: ask and shell: ask. The next time the agent brakes at the gate and rings a bell, and the person shakes their head. Inside the garden it mows on without asking, through the flower bed. Tapping the scene plays it again."><figcaption>With the two rules it asks at the gate. Inside your project it still edits without asking.</figcaption></figure>

## Can OpenCode use a Claude subscription?

OpenCode offers it, but read Anthropic's rules before you connect your account. OpenCode's [providers page](https://opencode.ai/docs/providers/) says: "Use your Claude plan or another Claude Code login. Claude Agent runs Claude Code on your machine".

Anthropic's [legal page](https://code.claude.com/docs/en/legal-and-compliance) says it "does not permit third-party developers to offer Claude.ai login into their own applications, or to route requests through Free, Pro, Max, or Ultra plan credentials on behalf of their users". It also says this doesn't prevent "an end user from signing in to the unmodified Claude Code binary with their own Claude subscription", and that it may enforce this "without prior notice".

Which of the two covers Claude Agent is for Anthropic to say. If you depend on your account, ask them first, or use an Anthropic API key, billed by use.

## OpenCode, Claude Code or Codex CLI?

Take OpenCode to choose your own model, Claude Code for a Claude plan, Codex CLI for a ChatGPT plan. Checked 28 Dec 2026:

| | OpenCode | Claude Code | Codex CLI |
| --- | --- | --- | --- |
| Licence | MIT | ["All rights reserved"](https://github.com/anthropics/claude-code/blob/main/LICENSE.md) | [Apache 2.0](https://github.com/openai/codex) |
| To start | Free models, no account | [Pro](https://claude.com/pricing) at $20 billed monthly, a higher plan or a [Console account](https://code.claude.com/docs/en/setup) | [ChatGPT Plus](https://learn.chatgpt.com/docs/pricing) at $20 a month, a higher plan or an API key |
| Models | 200+ providers, local too | Claude | OpenAI, or local with `--oss` |

For work in the EEA, Switzerland or the UK, Claude Code needs a Team, Enterprise or Console account, or a cloud provider such as Amazon Bedrock. On ChatGPT Free and Go, Codex is in the desktop app only, and still rolling out. More: [OpenCode vs Claude Code](/blog/opencode-vs-claude-code/) and [OpenCode alternatives](/blog/opencode-alternatives/).

## Does Munder Difflin run OpenCode?

Yes, on our Pro, Max and Teams plans, but not on the Free plan. The app can install OpenCode if it's missing; you sign in yourself. For local models, see [open models in Munder Difflin](/blog/run-munder-difflin-on-open-models/).

[Munder Difflin](https://harnessmd.com/download?src=what-is-opencode&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More: [Concepts hub](/blog/topics/concepts/).

## Sources

Makers' pages linked above, read 28 Dec 2026, version 2.7.0 on 30 Dec.
