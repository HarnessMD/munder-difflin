---
title: "How to Use Claude Projects: Stop Explaining the Same Job Twice"
seoTitle: "How to Use Claude Projects: Setup Prompt and Check"
description: "How to use Claude projects for a job you repeat: a prompt that interviews you and writes the instructions, what goes in the files, and a five minute check."
date: 2027-01-01
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "how to use claude projects"
secondaryKeywords: ["claude projects", "claude project instructions", "what are claude projects"]
tags: ["Guides", "Claude", "Getting Started"]
faq:
  - q: "What is the point of using projects in Claude?"
    a: "You explain a job once. A project keeps its own instructions and files, and Claude uses them in the chats you start inside it. That pays off for work that comes back, such as a monthly report or one client."
  - q: "Are Claude projects free?"
    a: "Yes. Anthropic's help page, read 27 Dec 2026, says projects are available to all users, including free accounts, and that Free users can create up to five. Expanded room for files, where Claude searches them, is for paid plans."
  - q: "Does Claude remember across chats in a project?"
    a: "In part, if memory is on. Each project has its own memory, says Anthropic's help page, read 27 Dec 2026. Put rules that must hold in the project instructions all the same, and reference material in the files."
  - q: "Can my team see my chats in a shared project?"
    a: "Not by default. Anthropic's sharing page, read 27 Dec 2026, says chats in a project stay private unless you share them. Everyone you share the project with, up to your whole organization, can see its files and instructions."
  - q: "What is the difference between a Claude project and a skill?"
    a: "A project holds background for the chats inside it. A skill is a procedure that loads when it is needed and works across Claude. You can use both together."
  - q: "Will my existing Claude projects change?"
    a: "They may. Anthropic's help page, read 27 Dec 2026, says it has started moving existing projects of some Pro, Max and Ultra users to the new version, with their instructions, files and chats. If you used a project in the last 30 days, it emails you first. On Team and Enterprise they stay as they are unless their creator upgrades them. After an upgrade, keep the original project: if you delete it, its chats disappear from the new one too."
---

To use Claude projects well, give each project one job you repeat. Its rules go in the instructions, its reference papers in the files, and today's task in the chat. If you explain the same background in every new chat, start with the prompt below: Claude interviews you and writes the instructions. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=how-to-use-claude-projects&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What are Claude projects?

A Claude project is a workspace with its own chats, files and instructions. On the Free plan you can create up to five, says Anthropic's [help page](https://support.claude.com/en/articles/9517075-what-are-projects), read 27 Dec 2026.

This page covers the kind Anthropic now calls classic, where you start a chat for each task. In a newer kind, rolling out in beta on paid plans, you use one conversation and Claude splits the work into parallel threads: see [Claude Code Projects](/blog/claude-code-projects/). The prompt fits both. In the newer kind, save the text under **Project settings > General** and give Claude each task in that one conversation.

## How do you write Claude project instructions?

Let Claude interview you, then save what it writes. Paste this into a chat:

```text
Help me write the instructions for a Claude project. It is for one job I repeat.
First, remind me not to paste private data about other people. We use labels such as Client A.
Then interview me, one question at a time:
1. What is the job, and what does a finished result look like?
2. Who reads it, and what do they already know?
3. Which steps and rules are the same every time?
4. Which tone, length and format?
5. Which files do you need, and which one wins if two disagree?
6. Which mistakes do I keep correcting?
Don't guess. Write "not known" for anything you or I don't know.
Then write one page: Job, Reader, Steps, Rules, Format, Files, Ask me first.
Under "Ask me first", write: ask before you change, delete, send or publish anything, and wait for my yes.
Below it, list what is not known, what belongs in a file, and what I must say in each chat.
The same goes for you now: write text only, and ask before you change or delete anything.
```

Correct the draft, then set up the project, as on Anthropic's page on [creating projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects), read 27 Dec 2026:

1. Go to claude.ai/projects and click "+ New Project". If you see **Project coordinator**, turn it off: these steps are for the classic kind. Anthropic's [Claude 101 course](https://academy.claude.com/courses/claude-101/introduction-to-projects) advises leaving it on. Claude then coordinates the work, and can usually take most actions without asking you. No switch on a paid plan? The coordinator may already be on.
2. Give it a name and a description. Claude can't see either, so the job must be in the instructions.
3. Click "Set project instructions", paste the text and save.
4. Add your files with the "+" button. Start each task as a new chat in the project.

## What goes in the instructions, the files and the chat?

What stays the same goes in the instructions, what Claude must look up goes in the files, and what is new goes in the chat:

| Place | What belongs there | A monthly client report |
| --- | --- | --- |
| Instructions | Job, reader, steps, format, your yes | One page, plain words, result first |
| Files | Papers to look things up in | Style guide, price list, one good report |
| Chat | What is new this time | This month's numbers, what to leave out |

<figure class="mg" data-scene="boardgame"><img src="/blog/assets/media/how-to-use-claude-projects/boardgame.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent sits at a game table. A rule sheet is taped to the edge, labelled instructions: the rules. A box of folders opens beside it, labelled files: look it up. A person lays down one card, labelled chat: today's task. The agent works and hands over a page. A new card arrives, while the rules and the box stay where they are. Tapping the scene plays it again."><figcaption>Only the card changes.</figcaption></figure>

Don't leave a rule in a chat: Anthropic's page says context isn't shared across a project's chats unless you add it to the project knowledge. If you make the same correction twice, put it in the instructions.

## How do you check that the project follows its instructions?

Give it a small job whose answer you know. Five minutes, in a new chat in the project:

1. **Ask for its rules and files.** Compare the list with yours.
2. **Run an old task.** Compare the result with the one you sent.
3. **Ask for one line from a file,** with the file's name, and look it up.
4. **Ask a question no file answers.** A good reply is "not known", not a guess.
5. **Fix the instructions, not the chat.** Then test in a new chat.

<figure class="mg" data-scene="magician"><img src="/blog/assets/media/how-to-use-claude-projects/magician.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person holds up a paper with a question mark, labelled a question no file answers. On a small stage an agent turns its file box upside down and nothing falls out. Rabbit ears peep out of a magician's hat beside it. The agent pushes them back down, puts a lid on the hat and holds up a card that reads not known. The person claps. Tapping the scene plays it again."><figcaption>Not in the files? Then no tricks.</figcaption></figure>

A pass is a good sign, not a promise. Keep checking names and numbers.

## Does Claude remember across chats in a project?

In part, if memory is on. Chats don't share their context, but each project has its own memory, says Anthropic's page on creating projects. So keep your rules in the instructions. On Team and Enterprise, owners decide whether memory is available. Claude can use a project's memory in chats outside projects too. To keep it separate, turn off "Use account memory" under **Memory** on the project's page.

## Who can see your chats in a shared project?

Not other members, by default: Anthropic's [sharing page](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing), read 27 Dec 2026, says chats stay private unless you share them. Sharing is for classic projects on Team and Enterprise plans.

Everyone you share the project with, up to your whole organization, does see the files and instructions, even with "Can view", so check them first. Before you upload client papers on any plan, read [does Claude train on your data](/blog/does-claude-train-on-your-data/).

## How do you keep a project useful?

Replace the old file when something changes, as Anthropic's [Claude 101 course](https://academy.claude.com/courses/claude-101/introduction-to-projects), read 27 Dec 2026, advises. With an old and a new price list side by side, Claude may use the wrong one.

<figure class="mg" data-scene="choir"><img src="/blog/assets/media/how-to-use-claude-projects/choir.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two small agents sing from two sheets, labelled old price list and new price list, and the wavy lines from their mouths tangle into a knot. A person with hands over their ears takes the old sheet away, labelled replace the old file. Now both sing from the new sheet and the lines run smoothly side by side. Tapping the scene plays it again."><figcaption>Keep the current one.</figcaption></figure>

* **Name files clearly.** On paid plans, when the files get close to what Claude can hold at once, it [searches them](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects) instead of loading them all.
* **Reuse saves usage.** While files are cached, using them again counts less toward your [Claude usage limits](/blog/claude-usage-limits/). After a long break they count in full.
* **Archive, don't delete.** Deleting a project removes its chats, files and instructions for good.

## When does a project not help?

When the job happens once, or changes so much that no rule holds. For a procedure you want in every chat, use a skill: it loads when needed and works across Claude, says Anthropic's [skills page](https://support.claude.com/en/articles/12512176-what-are-skills), read 27 Dec 2026. See [Claude skills by job](/blog/best-claude-skills/).

Instructions guide Claude but lock nothing. Check yourself before anything is sent or deleted.

[Munder Difflin](https://harnessmd.com/download?src=how-to-use-claude-projects&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Anthropic's pages above and its [usage tips](https://support.claude.com/en/articles/9797557-usage-limit-best-practices), read 27 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/how-to-use-claude-projects/motion.css"><script defer src="/blog/assets/media/how-to-use-claude-projects/motion.js"></script>
