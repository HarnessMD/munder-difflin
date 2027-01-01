---
title: "Mistral Vibe: What Le Chat Became, What It Costs, and When You Need the CLI"
seoTitle: "Mistral Vibe: Le Chat's New Name, Pricing and CLI"
description: "Mistral Vibe is the new name of Le Chat and also a coding agent. What is free, what Pro, Max and Team cost, the two allowances, and what the CLI does unasked."
date: 2027-01-01
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "mistral vibe"
secondaryKeywords: ["mistral vibe pricing", "mistral pricing", "le chat", "mistral vibe cli", "mistral vibe vs claude code"]
tags: ["Guides", "AI Agents", "Pricing", "CLI Agents"]
faq:
  - q: "Is Mistral Vibe free?"
    a: "There is a Free plan with limited messages, web searches and coding sessions. It covers use inside Vibe, not the API. Mistral's pricing page and docs, read 1 Jan 2027."
  - q: "Is Le Chat gone?"
    a: "The name is. Mistral's help page, read 1 Jan 2027, says Le Chat is now Vibe, and that your account, plan and conversations move with you. The address is still chat.mistral.ai."
  - q: "Do I need a Mistral account for the Vibe CLI?"
    a: "Only for models hosted by Mistral. Its docs, read 1 Jan 2027, say the CLI also works offline with local models, or with a key from any provider that is compatible with OpenAI's API."
  - q: "Is the Mistral Vibe CLI open source?"
    a: "Yes, its code is under the Apache License 2.0, says its README, read 1 Jan 2027. The models it uses have licences of their own."
  - q: "Where does Mistral keep my data?"
    a: "In the European Union by default, says its help page, read 1 Jan 2027. Depending on the feature, data can be transferred outside the EU for a time, and the US API endpoint keeps it in the United States."
---

Mistral Vibe is one name for two things: the assistant that used to be Le Chat, and a coding agent you can run in your terminal. There is a free plan, and Pro is $14.99 a month before tax. For professionals and engineers considering Mistral. Checked 1 Jan 2027.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=mistral-vibe&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Is Mistral Vibe the same as Le Chat?

The assistant is: Le Chat got a new name and more to do. Mistral announced it on [28 May 2026](https://mistral.ai/news/vibe-agent/). Its [help page](https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe), read 1 Jan 2027, says your account, plan and conversations move with you, at the same address, chat.mistral.ai.

The old Chat tab is [being removed step by step](https://docs.mistral.ai/vibe/choose-chat-work-code), say Mistral's docs, with Free, Pro and Team accounts first. Its functions go into Work, the assistant's main mode. Enterprise organizations may still see the tab during a six month window. The help page, updated 9 Dec 2026, still calls Vibe Chat available.

## Do you need the assistant or the CLI?

Take the assistant unless your work lives in a code folder. The same Mistral account works for both:

| | The assistant (Vibe Work) | The coding agent (Vibe Code) |
| --- | --- | --- |
| Where | Web, phone and desktop app | Terminal (the Vibe CLI), VS Code, web and desktop app |
| For | Research, documents, mail, tasks in connected tools | Reading and changing code, running commands, pull requests |
| Before it acts | Asks before sensitive actions, such as sending an email | Depends on the approval policy, see below |

The CLI runs on macOS, Linux and Windows; Mistral calls the first two its primary platforms. If you already use uv:

```bash
uv tool install --python 3.14 mistral-vibe
```

Otherwise, follow Mistral's [install page](https://docs.mistral.ai/vibe/code/cli).

## What does Mistral Vibe cost?

From nothing to $74.99 a month for one person, before tax. From [Mistral's pricing page](https://mistral.ai/pricing), read 1 Jan 2027:

| Plan | Price before tax | What you get |
| --- | --- | --- |
| Free | $0 | Limited messages, web searches and coding sessions |
| Pro | $14.99 a month | More of all three, plus spreadsheets, slides and email support |
| Max | $74.99 a month | Everything in Pro, 5x Pro's usage in Vibe, priority at peak times |
| Team | $24.99 a user a month, from 2 users | A shared workspace, up to 30 GB of storage a user, data export |

The numbers are the same in euros, and the page can add the tax of the European countries it lists. For Enterprise, you contact Mistral.

One detail before you pay for Max: in the page's comparison table, Pro and Max have the same ceilings for messages (up to 6x Free), web searches (up to 5x) and images (up to 40x). Its FAQ gives one daily example: 150 Flash answers on Pro, 200 on Team.

## What are the two monthly allowances?

One is for Vibe usage, the other for API usage. [Mistral's docs](https://docs.mistral.ai/admin/billing-usage/subscriptions), read 1 Jan 2027, call them two separate allowances:

* **Vibe usage** is what you do in the assistant and in Vibe Code, the CLI included when you sign in with your Mistral account.
* **API usage** is calls from your own apps and from other makers' tools.

<figure class="mg" data-scene="jars"><img src="/blog/assets/media/mistral-vibe/jars.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two big cookie jars stand on a bright kitchen counter, labelled Vibe usage and API usage. A grey and white cat empties the left jar and stretches a paw to the full one on the right. A small agent slides a lid on it and points to a sign, two separate allowances. The cat looks at the wall calendar. Tapping the scene plays it again."><figcaption>Vibe usage and API usage: two separate allowances.</figcaption></figure>

Pro, Max and Team include both, and Max has 5x Pro's usage in each. Free has only the first. Both renew every month, and on Pro and Max, Vibe usage also has a weekly limit.

When one runs out, your settings decide. With pay as you go on, you continue on credits you bought in advance, so set the monthly spending cap as well. With it off, usage can stop until the allowance renews or an admin changes the settings.

## What does the Vibe CLI do without asking?

By default, it edits most files in your folder without a question and asks before most shell commands. The approval policy decides. From [Mistral's safety page](https://docs.mistral.ai/vibe/code/safety-approvals-permissions), read 1 Jan 2027:

| Policy | Goes ahead | Asks first |
| --- | --- | --- |
| `ask` | Only what is allowed by default, such as `ls` and web search | Everything else, edits included |
| `accept-edits`, the default | File edits, and read only commands such as `ls` and `git status` | Other shell commands, sensitive tools, and edits to files such as `.vibe/hooks.toml` |
| `smart-approve`, rolling out | Calls that a model judges safe | Risky calls |
| `auto-approve` | Enabled tools, including permitted shell commands | Nothing |

<figure class="mg" data-scene="painter"><img src="/blog/assets/media/mistral-vibe/painter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small computer terminal on two legs paints a wall mint without looking round, labelled file edits: goes ahead. Then it walks to a big wall switch, stops one finger away and looks at a person with a coffee, labelled shell commands: asks first. The person nods, it presses the switch and the fan turns. Tapping the scene plays it again."><figcaption>By default, most file edits go ahead. Most shell commands need approval.</figcaption></figure>

By default it also asks before it leaves the working folder or touches a `.env` file, unless you allowed that path. It doesn't ask before a web search, and it sends anonymous usage and error data to Mistral; the [configuration reference](https://docs.mistral.ai/vibe/code/cli/configuration-reference) has a setting for each. For code you don't know, start with `vibe --approval-policy ask`, and commit your work first. Mistral says to keep `auto-approve` for throwaway environments, never a machine that holds SSH keys, cloud credentials or production access. `smart-approve` is a classifier, not a sandbox.

## Does Mistral train on your Vibe chats?

Yes, by default, unless you switch it off. Mistral's [help page](https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training), read 1 Jan 2027, says Vibe users are not opted out by default; Enterprise customers are. Files you upload count too.

* **On the web:** in the Admin panel, choose Vibe, then Privacy, and turn off "Allow your interactions to be used to train our models".
* **On the phone:** Settings, then Data & Account Controls, and untick "Enable data sharing".
* **For the API:** the API has its own switch, in the Admin panel under Privacy, "Anonymous improvement data". One doesn't change the other.

<figure class="mg" data-scene="copier"><img src="/blog/assets/media/mistral-vibe/copier.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A page slides to the office cat through a photocopier, and a copy flies into a small classroom, labelled training: on by default. A person flips a wall switch, labelled you can switch it off, and the copier folds shut. Beside it a second copier still runs, labelled the API has its own switch. Tapping the scene plays it again."><figcaption>Training: on by default. You can switch it off, and the API has its own switch.</figcaption></figure>

A thumbs up or down with a comment lets Mistral use that exchange on any plan. Data is [hosted in the EU by default](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data), but some features can send it outside for a time; the places are in its Trust Center, under Subprocessors.

An outsider accessed a limited number of Vibe sandboxes created on 3 and 4 November 2026. Mistral began emailing affected customers on 24 December ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/), 28 Dec 2026). If notified, revoke or replace any secrets or credentials those sandboxes may have held. Check your accounts for suspicious activity.

## When does another tool fit better?

When you need less than Vibe, or already pay for something that does the job:

* **You only need models for your own app.** Then the API with pay as you go is enough, on credits you buy in advance.
* **You already pay for Claude.** Its plans have [limits of their own](/blog/claude-usage-limits/), shared with Claude Code. Check whether you reach them before you add a plan.
* **You are choosing a coding agent.** Compare a few in our [best AI coding agents](/blog/best-ai-coding-agents/).

For models you meet in Vibe, see [Mistral Large 4](/blog/mistral-large-4/) and [Mistral 5 Nano and Flash](/blog/mistral-5-nano-vs-flash/).

## If you run several agents

[Munder Difflin](https://harnessmd.com/download?src=mistral-vibe&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Also read 1 Jan 2027:

* Mistral: [README of the Vibe CLI](https://github.com/mistralai/mistral-vibe), [sign in and API keys](https://docs.mistral.ai/vibe/code/cli/api-keys-profiles)

<link rel="stylesheet" href="/blog/assets/media/mistral-vibe/motion.css"><script defer src="/blog/assets/media/mistral-vibe/motion.js"></script>
