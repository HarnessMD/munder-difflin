---
title: "What Is Copilot Cowork? How It Differs From Claude Cowork"
seoTitle: "What Is Copilot Cowork? Cost, Access and Claude Cowork"
description: "Copilot Cowork does whole tasks in Microsoft 365. What it can touch, how it is billed, how an admin switches it on, and how it differs from Claude Cowork."
date: 2026-12-27
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "copilot cowork"
secondaryKeywords: ["microsoft copilot cowork", "copilot cowork vs claude cowork", "what is copilot cowork", "copilot cowork pricing", "how to enable copilot cowork"]
tags: ["Concepts", "AI Agents", "Automation"]
faq:
  - q: "Is Copilot Cowork free?"
    a: "No. For work and school accounts Microsoft asks for a Microsoft 365 Copilot licence, then bills Cowork by use in Copilot Credits. Its launch post of 16 June 2026 puts pay as you go at $0.01 a credit."
  - q: "Is Copilot Cowork cheaper than Claude Cowork?"
    a: "Microsoft says so, and it is the maker's own figure: 30 to 40% cheaper per prompt on average than Claude Cowork with its Microsoft 365 connector, in Microsoft's June 2026 tests with Opus 4.8. It priced Claude Cowork at API rates. Claude Enterprise bills use that way, while Pro, Max and Team plans have usage limits, so your own bill can look different."
  - q: "Can Copilot Cowork open files on my computer?"
    a: "Not directly. Microsoft's common questions page, updated 14 Dec 2026, says it can't access or edit files stored locally on your device. It works with files in OneDrive and SharePoint, and you can attach files of less than 200 MB."
  - q: "Can an admin turn off Claude in Copilot Cowork?"
    a: "Yes. Microsoft's admin page, updated 17 Dec 2026, says people with access then keep working with the other models. Its December 2026 credits guide still lists Anthropic as a prerequisite for Cowork, so confirm this in your own tenant first."
  - q: "Does Copilot Cowork work with a personal Microsoft account?"
    a: "In preview. Microsoft's overview page, updated 18 Nov 2026, says Cowork is generally available for work or school accounts and in preview for personal ones. A personal account needs an eligible Microsoft 365 subscription. In education, faculty and staff can use it and students can't yet."
---

Copilot Cowork is the part of Microsoft Copilot that carries out a whole task: it makes the file, books the meeting and writes the email, then asks before it sends. If your company runs on Microsoft 365, you need a Copilot licence plus usage billing. It is not Anthropic's Claude Cowork. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-copilot-cowork&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What does Copilot Cowork do that Copilot chat does not?

It takes the actions itself, where chat gives you something to act on. Microsoft's [common questions page](https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq), updated 14 Dec 2026, compares them:

| | Copilot Chat | Copilot Cowork |
| --- | --- | --- |
| Best for | One quick task | Work across several apps |
| Time | Seconds to minutes | Minutes to hours |
| You get | A draft, a summary or an answer | A finished file, a booked meeting, a sent email, a Teams post |

Cowork can also run on a schedule, or when a matching email or Teams message arrives. If your admin allows it, it can do web tasks in Microsoft Edge on your computer, on sites where you are signed in.

<figure class="mg" data-scene="relay"><img src="/blog/assets/media/what-is-copilot-cowork/relay.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At the top, an agent at a desk labelled Copilot Chat hands a sheet to a person, with the label a draft for you. Below, in a corridor labelled Cowork, a person hands an agent one card labelled one request. The agent walks past four stations: it files a document, pins a meeting on a calendar, waits for a thumbs up before it posts an email, and pins up a Teams post. It returns with a tick. Tapping the scene plays it again."><figcaption>Copilot Chat: a draft for you. Cowork: one request, then a document, a meeting, an email and a Teams post.</figcaption></figure>

## Who can get it, and how is it billed?

You can get it if you have a Microsoft 365 Copilot licence, you are in a region Anthropic supports, and your admin has switched on usage billing and given you access. The licence alone does not cover the work. Microsoft's US price page, read 27 Dec 2026, lists [Copilot for enterprise](https://www.microsoft.com/en-us/copilot/pricing/enterprise) at $30 a user a month, paid yearly, and marks Cowork as usage based.

Microsoft's [launch post](https://www.microsoft.com/en-us/copilot/blog/2026/06/16/copilot-cowork-is-now-generally-available/) of 16 June 2026 says each task is priced from four inputs: model use, context retrieval, tool calls and runtime. The bill is in Copilot Credits, at $0.01 each on pay as you go, and people see what each task costs as they run it. Higher effort settings use more credits. US government tenants follow separate rules.

<figure class="mg" data-scene="cab"><img src="/blog/assets/media/what-is-copilot-cowork/cab.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person shows a pass labelled Copilot licence and gets into a small office cab with a round meter on its roof labelled Copilot Credits. The cab drives past four signs, model use, context retrieval, tool calls and runtime, and the meter clicks at each one. It stops at a desk and a slip with a tick rolls out, with the label pay for what it used. Tapping the scene plays it again."><figcaption>You need the Copilot licence, and your admin's policy lets you in. Then you pay for what it used, in Copilot Credits.</figcaption></figure>

## Whose models run in it?

OpenAI's, Anthropic's, xAI's and Mistral's, and by default a setting called Auto picks one for you (never Mistral's). Microsoft's [models page](https://learn.microsoft.com/en-us/copilot/cowork/cowork-models), updated 25 Dec 2026, lists GPT 6.2 Sol and Astra, Claude Opus 5.6, Sonnet 5.6 and Fable 5.2, Grok 4.7 and Mistral Large 4, among others. You see the ones your organization allows.

Opus 5.6 and Fable 5.2 might require Anthropic to keep your prompts and answers. An admin has to accept that first, and Cowork shows a banner while such a model is selected.

## What can it touch, and what does it ask first?

It can touch only what you can already open, and it asks before sensitive actions such as sending an email. From Microsoft's common questions page:

* **Access.** Cowork inherits your permissions. A file that is closed to you is closed to Cowork.
* **Files.** It works in OneDrive and SharePoint, and can't delete files or folders there. Once you approve, it edits the shared Word, Excel or PowerPoint file itself. The version history stays.
* **Approval.** You see a button such as Send or Post, with a preview for some actions. A menu beside it lets Cowork skip the question for similar actions in that conversation.
* **Automatic tasks.** When you set up a task that runs on an event, you choose which actions it can take without asking.

Our advice: read the first few emails in full before you let it skip the question.

<figure class="mg" data-scene="keys"><img src="/blog/assets/media/what-is-copilot-cowork/keys.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person hands an agent a copy of their key ring, labelled your permissions. The agent opens two cabinets labelled OneDrive and SharePoint and a page floats out of each. No key fits the third cabinet, labelled closed to you, closed to Cowork, and it stays shut. The agent then holds up an envelope and rings a bell, with the label asks before it sends, and the person presses a button to let it go. Tapping the scene plays it again."><figcaption>Cowork uses your permissions in OneDrive and SharePoint: closed to you, closed to Cowork. It asks before it sends.</figcaption></figure>

## How does an admin switch it on?

With a spending policy that selects Cowork, in the Microsoft 365 admin center. Microsoft's [admin page](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance), updated 17 Dec 2026, and its credits pages ([setup](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-setup), [policies](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits)) give these steps:

1. As a Global or Billing administrator, go to Copilot, then Cost Management, and select "Get Started". The default policy covers all users. If only some people should get Cowork, select "Customize setup configuration" before "Activate".
2. To give another group access, go to Configuration and select "Add spending policy".
3. Choose Specific groups. The default is All users.
4. Under agents and services, select Cowork.
5. Set limits and alerts, choose a billing method and create the policy.

The trap: the policy is the door, not only a budget. Microsoft's [access page](https://learn.microsoft.com/en-us/copilot/cowork/cowork-access) says a limit of one credit still lets everyone in that policy use Cowork. To keep someone out, remove them from every policy that includes it.

## Is Copilot Cowork the same as Claude Cowork?

No, they are two products from two companies, with some shared technology. Microsoft's [post of 9 Mar 2026](https://www.microsoft.com/en-us/copilot/blog/2026/03/09/powering-frontier-transformation-with-copilot-and-agents/) says it worked with Anthropic to bring the technology that powers Claude Cowork into Copilot. For Claude, the facts below are from Anthropic's [Cowork docs](https://claude.com/docs/cowork/overview), read 27 Dec 2026.

| | Copilot Cowork | Claude Cowork |
| --- | --- | --- |
| You pay | Copilot licence plus credits | A paid Claude plan; tasks count toward its limits. Enterprise pays per seat plus usage at API rates |
| Files | OneDrive and SharePoint | Folders you connect in the Claude desktop app, plus connected apps such as Microsoft 365 |
| Asks first | Before sensitive actions | In Manual mode, before new tools or sites. In Auto, where Pro, Max, Ultra and Team usually start, it keeps working, with automated checks before most actions |

In Anthropic's unified version, chat and Cowork share one conversation, so you may not see a separate Cowork option. Our page on [what Claude Cowork is](/blog/what-is-claude-cowork/) has the background.

## Which one fits your team?

Copilot Cowork fits if the work lives in Outlook, Teams and SharePoint and your IT team already runs Copilot. Claude Cowork fits if it lives in folders on your computer, or you already pay for Claude. For one quick draft, Copilot Chat is enough. For help inside one open workbook, see [Claude for Excel or Copilot](/blog/claude-for-excel/).

## For a team of agents

[Munder Difflin](https://harnessmd.com/download?src=what-is-copilot-cowork&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More explainers are in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* Microsoft: [Cowork launch post](https://www.microsoft.com/en-us/copilot/blog/2026/06/16/copilot-cowork-is-now-generally-available/), [common questions](https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq), [admin page](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance), [spending policies](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits)
* Anthropic: [Claude Cowork docs](https://claude.com/docs/cowork/overview)

<link rel="stylesheet" href="/blog/assets/media/what-is-copilot-cowork/motion.css"><script defer src="/blog/assets/media/what-is-copilot-cowork/motion.js"></script>
