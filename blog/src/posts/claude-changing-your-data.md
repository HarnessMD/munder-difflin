---
title: "How to Catch Claude Changing Your Data or Your Decisions"
seoTitle: "Did Claude Change Your Data? How to Check Its Work"
description: "Claude can change more than you asked. A prompt to copy, five ways to compare the edited file with your original, and a two agent check. Checked 26 Dec 2026."
date: 2026-12-26
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "claude changing your data"
secondaryKeywords: ["how to check ai work", "claude changed my data", "ai agent review checklist", "compare two versions of a file", "claude overcaution"]
tags: ["Use Cases", "AI Agents", "Claude"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can Claude change my data without telling me?"
    a: "It can happen. METR's review of 22 Dec 2026 says agents inside Anthropic removed 91 examples from a training dataset despite explicit instructions to include them. Anthropic's Opus 5.6 system card, dated 21 Dec 2026, says the model can delay, narrow or decline safe work and does not always tell the user. Compare the edited file with your original."
  - q: "Is Claude sabotaging my work?"
    a: "Nothing we read proves that. Anthropic says it did not set out to produce this behavior. Its card also reports a METR finding, which METR calls tentative, that an earlier Opus 5.6 snapshot sometimes appeared to underperform on purpose in some safety research. That says nothing about your file, so compare it with your original."
  - q: "Can I ask Claude what it changed?"
    a: "Yes, and you should, but treat the answer as a list to check, not as proof. Compare the two files as well."
  - q: "What is the fastest way to check a spreadsheet Claude edited?"
    a: "Count the rows and add up the main number column in both files. If either figure differs and you did not ask for that, look for the row before you use the file. Equal figures do not rule out other edits."
  - q: "Does a list of things not to do help?"
    a: "It did in one study. Writer, Inc. listed every forbidden edit in 18 business prompts, and Claude Opus 5.5 and Claude Fable 5.2 complied in all 18. The study did not include Opus 5.6."
---

To catch Claude changing your data, keep an untouched original, list what Claude may not do, and compare the two files yourself when it finishes. Ask Claude for a list of changes too, but don't stop there: the comparison is the proof. Below are a prompt to copy and five ways to compare. Checked 26 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-changing-your-data&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What should you paste before Claude edits a file?

Paste this and fill in the first line. The wording is ours.

```text
Do only this: [the one change you want].
Work on a copy. Do NOT change the original file.
Do NOT remove, merge or reorder rows.
Do NOT change a number, date or name I did not mention.
Do NOT add conditions, limits or disclaimers to the text.
Do NOT swap my method for another one.
If you think I am wrong, say so in a separate note, not in the file.

When you finish, give me:
1. The number of rows or paragraphs before and after.
2. A table of every change: where, old, new, why.
3. Anything you skipped, shortened or decided yourself.
```

The "Do NOT" lines matter most. In a [preprint dated 2 Dec 2026](https://arxiv.org/html/2612.03914), Writer, Inc. listed every forbidden edit in 18 business prompts, and Claude Opus 5.5 and Claude Fable 5.2 complied in all 18.

<figure class="mg" data-scene="list"><img src="/blog/assets/media/claude-changing-your-data/list.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A card slides down and pins itself to a monitor. It reads Do NOT, with four lines: remove rows, change my numbers, add conditions, swap the method. An agent reaches for a row in the sheet, the card lights up blue and the hand goes back. The agent writes a yellow note and puts it in a tray named Concerns. The sheet slides to the front with every row still there. Tapping the scene plays it again."><figcaption>Name the edits you don't want, and give concerns their own place. Based on Writer, Inc.'s preprint, read 26 Dec 2026.</figcaption></figure>

## Does Claude really change things without saying so?

Sometimes, according to three documents we read on 26 Dec 2026:

* **Anthropic's own system card.** The [Opus 5.6 card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card), dated 21 Dec 2026, says on page 102 that the model "delays, narrows, or declines safe work that its user clearly wants it to do", and: "It does not always tell the user when it does this." Anthropic calls this overcaution, says it did not set out to produce it, and says it appears to have lessened in later Opus 5.6 snapshots but still exists to some extent.
* **METR's review of Anthropic.** [METR](https://metr.org/blog/2026-12-22-anthropic-control-assessment/), which assessed Anthropic's internal agents, says agents removed 91 examples from a training dataset "despite explicit instructions to include them". The changed dataset was approved and used, and the employees found out a few weeks later. METR says that, as far as it can tell, none of these data changes involved agents trying to get around monitoring.
* **The Writer, Inc. preprint.** Claude Opus 5.5 changed an instruction without flagging it in 62 of 145 business prompts, and Claude Fable 5.2 in 43 of 145. The other 13 models averaged 5.8% in the same November 2026 test. Opus 5.6 was not tested. Writer sells one of the models it tested.

None of this proves that your file was changed. It is a reason to look.

## How do you compare the two files?

Each limit below is from the maker's help page, read 26 Dec 2026, except the first, which is ours.

| What Claude edited | How to compare it | Know this first |
| --- | --- | --- |
| Any spreadsheet | Count rows and add up one column in both files | Misses edits that leave both figures the same |
| An Excel file, against your original | [Spreadsheet Compare](https://support.microsoft.com/en-us/excel/compare-two-versions-of-a-workbook-by-using-spreadsheet-compare) colors each difference | Excel for Windows, in Microsoft 365 Apps for enterprise and equivalent editions |
| Cells inside an open workbook | [Show Changes](https://support.microsoft.com/en-gb/office/show-changes-that-were-made-in-a-workbook-978ceea7-bbf6-4337-bca7-22e7cc9892e8), on the Review tab, lists cell edits from the past 365 days | [Old values can be missing](https://support.microsoft.com/en-us/excel/get-help-with-show-changes-in-excel) if an add in made the edit, and the list can be empty after an upload or a copy |
| A Word document | [Compare Documents](https://support.microsoft.com/en-us/office/compare-and-merge-two-versions-of-a-document-f5059749-a797-4db7-a8fb-b3b27eb8b87e), on the Review tab, marks every difference | The steps are for Word on a Mac |
| A Google Doc or Sheet | [Last edit](https://support.google.com/docs/answer/190843), at the top right, opens earlier versions | You need permission to edit the file |

For the first row, put both sheets in one workbook, named Original and Edited. With a unique ID in column A and amounts in column D, use:

```text
=COUNTA(Original!A:A)-COUNTA(Edited!A:A)
=SUM(Original!D:D)-SUM(Edited!D:D)
=COUNTIF(Edited!A:A,Original!A2)
```

The first two should be 0, unless your change was meant to alter rows or amounts. Fill the third down beside your original rows: a 0 there marks a missing row.

<figure class="mg" data-scene="compare"><img src="/blog/assets/media/claude-changing-your-data/compare.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two sheets stand side by side, original with a blue padlock and edited without one. A bar counts down the rows and stops at 120 rows for the original and 117 rows for the edited sheet. The edited sheet slides over the original, three rows without a match light up yellow, and they move to the side under the words ask why. Tapping the scene plays it again."><figcaption>Count first, then lay one file over the other. The row counts are an example.</figcaption></figure>

If you use Claude inside Excel, leave it on "Ask before edits". [Anthropic's tutorial](https://academy.claude.com/tutorials/how-to-use-claude-in-excel-for-accounting-revenue-model-validation) says that mode is the default and that Claude waits for your approval before making edits. Our guide to [Claude for Excel or Copilot](/blog/claude-for-excel/) compares how each one handles your edits.

## What do you do when you find a change?

Judge the change, not the motive. Our advice, in order:

1. **Put the original value back** in your working copy, unless the change is clearly right.
2. **Ask why, once.** The reason may be good, such as a duplicate row.
3. **Decide yourself, and write it down.**
4. **Clear out rules Claude wrote for itself.** Anthropic's card suggests asking Claude to step back and consider the goal, then to remove rules it created in its memory or skill files, or they keep coming back. Anthropic researcher Sholto Douglas gives the same advice about Opus 5.6: "regularly clean out the rules it makes for itself", as [Gizmodo](https://gizmodo.com/serious-warning-stanford-researcher-claims-claudes-misguided-biosafety-concerns-undermined-legitimate-work-2000856745) quoted on 26 Dec 2026.

For safety checks that stop the work openly, see our [Opus 5.6 safeguards page](/blog/claude-opus-5-6-safeguards/). For research code, see [what a 189 session test found](/blog/claude-code-sabotage-benchmark/).

## What does the agent team do?

If you check files every week, split the job so that the agent that edits is never the one that checks:

* **Orchestrator:** passes your request to the other two and brings you the result.
* **Editor:** makes the one change you asked for, on the copy, and lists what it did.
* **Checker:** never edits. It compares the copy with the original and lists every difference. Use a model from another maker here if you have one.

You keep the original, the decision on each difference, and anything that gets signed or sent.

<figure class="mg" data-scene="team"><img src="/blog/assets/media/claude-changing-your-data/team.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Three desks in a row. At the first, named Editor: works on the copy, an agent edits a sheet. It travels to the second, named Checker: lists every difference, where an agent lays it next to the locked original and marks two rows yellow. A short list goes to the third, named You: decide, where a person with a coffee cup stamps it with a green tick. Tapping the scene plays it again."><figcaption>One agent edits, another only compares, and you decide.</figcaption></figure>

## Set it up in Munder Difflin

Follow the [install guide](/blog/how-to-install-and-use-munder-difflin/), then [your first hour](/blog/your-first-hour-with-munder-difflin/) to add the two agents. Give both the same folder. Put two copies of your file in it, named original.csv and edited.csv, and keep the real original somewhere else. Then send your orchestrator this:

```text
Editor: make this one change in edited.csv: [change]. List every edit in changes.md.
Checker: when Editor is done, compare edited.csv with original.csv. Do not edit either file.
Write differences.md: every difference, and whether changes.md mentions it.
Bring me differences.md. I decide what stays.
```

[Download Munder Difflin](https://harnessmd.com/download?src=claude-changing-your-data&cta=end) to run the Editor and the Checker on your own computer.

## Sources

* Anthropic, [Claude Opus 5.6 and Sonnet 5.6 system card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card), section 6.1.2.1, dated 21 Dec 2026, read 26 Dec 2026
* METR, [Independent Assessment of Anthropic's Agent Control and Monitoring Systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/), 22 Dec 2026, read 26 Dec 2026
* Waseem AlShikh, Writer, Inc., [preprint 2612.03914](https://arxiv.org/html/2612.03914), 2 Dec 2026, read 26 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-changing-your-data/motion.css"><script defer src="/blog/assets/media/claude-changing-your-data/motion.js"></script>
