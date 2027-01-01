---
title: "Claude for Excel, Word and PowerPoint: Add In or Microsoft Copilot?"
seoTitle: "Claude for Excel: Add In or Copilot? Price, Data, Checks"
description: "Claude for Excel, Word and PowerPoint: what the add in changes, what it costs, what data is kept, and when Microsoft Copilot is the better route."
date: 2026-12-27
updated: 2027-01-01
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude for excel"
secondaryKeywords: ["claude in excel", "claude in powerpoint", "claude in word", "claude for microsoft 365", "claude for excel vs copilot"]
tags: ["Guides", "Claude", "AI Agents"]
faq:
  - q: "Is Claude for Excel free?"
    a: "No. Anthropic's product page, read 27 Dec 2026, says the Excel, PowerPoint, Word and Outlook add ins are available on all paid Claude plans. Pro is the lowest priced one on its pricing page, at $20 if billed monthly, or $17 a month with the annual subscription, before tax. In the UK, the EEA and Switzerland, Anthropic's consumer terms rule out business use of plans for individuals, such as Pro."
  - q: "Do Claude in Word and Claude in PowerPoint need separate installs?"
    a: "Anthropic's docs point Excel, Word and PowerPoint to the same Microsoft listing, called Claude for Microsoft 365. Outlook has its own install button. One conversation can work across open files: that setting is on by default on Pro and Max, and off by default on Team and Enterprise."
  - q: "Can Claude for Excel run or edit macros?"
    a: "No. Anthropic's docs, read 27 Dec 2026, list macros and VBA operations, and data tables, as unsupported."
  - q: "What does Microsoft Copilot cost for a small business?"
    a: "Microsoft's US business page, read 27 Dec 2026, gives a regular price from $21 a user a month, paid yearly, for Microsoft 365 Copilot Business, without the Microsoft 365 apps. A lower first year price on that page was dated 1 July to 31 December 2026."
  - q: "Why is my Claude chat history missing in Excel?"
    a: "Anthropic's docs say some people on Windows lost sight of their chat history and uploaded skills in the add in after the September and October 2026 Microsoft 365 updates. The docs say Anthropic is working on it with Microsoft, and list steps to take meanwhile."
---

For people who live in Excel at work: Claude for Excel is Anthropic's add in, a side panel that reads and edits your open workbook. To sign in, you need a paid Claude plan. Microsoft Copilot can run Claude models too, on a licence your company may already have. Pick by licence and data terms. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-for-excel&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Claude for Excel, and how do you get it?

It is an add in that puts Claude in a panel beside your workbook, with others for Word, PowerPoint and Outlook. From Anthropic's [Excel docs](https://claude.com/docs/office-agents/excel), read 27 Dec 2026:

1. Open the [Claude for Microsoft 365 listing](https://marketplace.microsoft.com/en-us/product/office/WA200010725?tab=Overview) and select "Get it now".
2. Open Excel and activate the add in.
3. Sign in with your Claude account.

It runs in Excel on the web, on Windows with a Microsoft 365 subscription, and on a Mac, on the builds the docs list. An admin can deploy it company wide.

## Claude for Excel or Copilot: how do they compare?

By default the add in asks before it edits a workbook. Copilot in Excel opens in edit mode, which edits first and lets you review after; its [plan mode](https://support.microsoft.com/en-us/excel/copilot/get-started-with-copilot-in-excel) lets you confirm the approach first.

| Read 27 Dec 2026 | Claude add in | Claude in Microsoft Copilot |
| --- | --- | --- |
| You need | A paid Claude plan (for work in the UK, the EEA or Switzerland: Team or Enterprise), or a company setup through [your own cloud or gateway](https://claude.com/docs/office-agents/third-party-platforms) | To pick Claude in Excel: a commercial Copilot subscription, with Claude on, the default for most, or Microsoft 365 Premium |
| US price | [Pro](https://claude.com/pricing): $20 a month, or $17 with annual billing, before tax | [Microsoft 365 Copilot](https://www.microsoft.com/en-us/copilot/pricing/enterprise) for enterprise: $30 a user a month, paid yearly, Microsoft 365 apps not included |
| Model | You pick from a short list | Auto, unless you pick one |
| iPad | No | [Chat and plan modes](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel); editing is rolling out |

## What can it change, and how do you check it?

It can change cells, formulas, formatting, pivot tables and charts in your open workbook, so check each edit. From the makers' pages, read 27 Dec 2026:

* **Add in, Excel.** The default mode is "Ask before edits": Claude shows its plan and waits, says [Anthropic's tutorial](https://academy.claude.com/tutorials/how-to-use-claude-in-excel-for-accounting-revenue-model-validation). Switch to "Accept all edits", or choose "Always allow" on a prompt, and it makes most edits without asking.
* **Add in, Word.** In tracked changes mode, [each edit is a revision](https://claude.com/docs/office-agents/word) you accept or reject.
* **Add in, PowerPoint.** It edits the slide you select and [works in your template's](https://claude.com/docs/office-agents/powerpoint) layouts, fonts and colors.
* **Copilot, Excel.** In edit mode, the default, changes are [applied before you review them](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-review-undo). "Review edits" lists them; "Undo all" reverses one request, when it is offered. Review edits is still rolling out.

Save a copy first. Excel's Show Changes pane can [miss the old value](https://support.microsoft.com/en-us/excel/get-help-with-show-changes-in-excel) when an add in changed it. See [how to compare two files](/blog/claude-changing-your-data/).

<figure class="mg" data-scene="marks"><img src="/blog/assets/media/claude-for-excel/marks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two walls of large cells stand side by side. On the left, labelled add in, an agent holds a yellow tile in the air, waits for a person to nod and then presses it in, with the label asks first. On the right, labelled Copilot, an agent presses in three yellow tiles at once and a list rolls down, with the label edits, then you review. A person ticks two tiles and pulls a lever labelled undo for the third. Tapping the scene plays it again."><figcaption>By default in Excel, the add in asks first. Copilot edits, then you review or undo.</figcaption></figure>

## Which Claude model runs?

You choose it, from a list your company can limit. The add in lists the ones Anthropic says work best for Office tasks. In Copilot, [Microsoft's post](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239) of 22 Dec 2026 says Opus 5.6 and Sonnet 5.6 are rolling out to eligible users in Word, Excel and PowerPoint. To choose, see [Sonnet 5.6 vs Opus 5.6](/blog/claude-sonnet-5-6-vs-opus-5-6/).

## What data is kept, and by whom?

It depends on the route and, in Copilot, on the model. The Copilot lines cover work accounts; Microsoft 365 Premium has [its own page](https://support.microsoft.com/en-us/privacy/copilot-in-microsoft-365-apps-for-home-your-data-and-privacy).

* **Add in, with a Claude account:** Anthropic's docs say inputs and outputs are deleted from its backend within 30 days, with exceptions for [work plans](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data) and for [Pro and Max](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data). Files you attach expire 28 days after upload, says its [storage page](https://claude.com/docs/office-agents/data-storage), read 28 Dec 2026, but not in every organization, and not if attached before 15 Sep 2026. Your organization's custom retention setting does not carry over.
* **Copilot, Sonnet 5.6:** nothing is kept by Anthropic, and Microsoft's own terms apply, says the 22 Dec post.
* **Copilot, Opus 5.6:** the same for organizations that are eligible. Any other must opt in first. Then Anthropic, not Microsoft, stores most inputs and outputs for up to 30 days, and longer if they are flagged, says [Microsoft's Learn page](https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor), updated 23 Dec 2026. The setting is off by default.

<figure class="mg" data-scene="cloakroom"><img src="/blog/assets/media/claude-for-excel/cloakroom.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A bright cloakroom has three windows and one shelf labelled kept by Anthropic. At the window labelled add in, a sheet is hung on a hook with a ticket reading within 30 days, then folds itself away. At the window labelled Copilot, Sonnet 5.6, the sheet is read and handed straight back, with the label nothing kept. At the window labelled Copilot, Opus 5.6, the shutter is locked under a sign reading eligible, or opt in, until an admin turns a key. Tapping the scene plays it again."><figcaption>What is kept by Anthropic: deleted within 30 days; nothing kept; eligible, or opt in.</figcaption></figure>

## Three requests to copy

We wrote these three. Run them on a copy.

**1. Check a model for broken formulas.**

```text
Check every sheet for formula errors such as #REF!, and for typed numbers where the rest of the row is a formula. Trace each problem to the first broken cell. List the cell, what is wrong and the fix you suggest. Do not change anything yet.
```

**Your check:** open the first broken cell yourself. You approve the fix, then compare the main total with the original.

<figure class="mg" data-scene="leak"><img src="/blog/assets/media/claude-for-excel/leak.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Water runs through a row of pipes and cell shaped boxes to a gauge that shows #REF! and drips. An agent with a torch walks back along the pipes to a loose joint, and that box lights up yellow with the label first broken cell. A person takes the wrench and tightens the joint, with the label you approve the fix, and the gauge turns to a tick. Tapping the scene plays it again."><figcaption>Follow the error back to the first broken cell.</figcaption></figure>

**2. Explain a workbook you inherited.**

```text
Walk me through this workbook. What is on each tab, which tabs feed which, and which cells are inputs? Point to the cells behind each answer. List anything you could not work out.
```

**Your check:** open five of the cells it names. If one is wrong, treat the whole map as a draft.

**3. Turn a sheet into a one page memo.**

```text
Turn the Summary sheet into a one page memo for someone who will not open the file: the result, three reasons with the cell behind each number, one risk, one decision we need. Write it in this panel. Do not change the workbook.
```

**Your check:** match each number to its cell. Then question the reasons: a sheet rarely shows why.

## When is Microsoft Copilot the better route?

When your company already pays for it and allows Claude in it. Microsoft says the models can draw on your files, meetings and chats. To hand over a whole task, Microsoft has [Copilot Cowork](/blog/what-is-copilot-cowork/), billed by use on top of the licence.

## When should you use neither?

When nobody will check the result. Anthropic does not recommend the Excel add in for final client deliverables without human review, or audit critical calculations without verification. Microsoft's Excel FAQ says to avoid Copilot for decisions in areas such as finance. Anthropic also says to use its add in only with spreadsheets you trust: an outside file can hide instructions.

## For work bigger than one file

[Munder Difflin](https://harnessmd.com/download?src=claude-for-excel&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Anthropic: [Claude for Excel](https://claude.com/docs/office-agents/excel), [Claude for Microsoft 365](https://claude.com/claude-for-microsoft-365)
* Microsoft: [Opus 5.6 and Sonnet 5.6 in Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239), [Claude models in Microsoft services](https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor), [Copilot business prices](https://www.microsoft.com/en-us/copilot/pricing/business)

<link rel="stylesheet" href="/blog/assets/media/claude-for-excel/motion.css"><script defer src="/blog/assets/media/claude-for-excel/motion.js"></script>
