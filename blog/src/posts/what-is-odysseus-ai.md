---
title: "What Is Odysseus AI? PewDiePie's Free App and the Ajax Model"
seoTitle: "Odysseus AI: What PewDiePie's App and Ajax Model Can Do"
description: "Odysseus is PewDiePie's free AI app for your own computer, and Ajax is the model made for it. What they do, what you need and what to switch first."
date: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "odysseus ai"
secondaryKeywords: ["pewdiepie ai", "pewdiepie odysseus", "ajax ai", "pewdiepie ajax", "what is odysseus ai"]
tags: ["Concepts", "Local-First", "Security"]
faq:
  - q: "Is Odysseus AI free?"
    a: "Yes. The app is open source under the AGPL license, and Ajax is a free download under Apache 2.0. You supply the computer. An outside model may cost extra."
  - q: "Did PewDiePie build Ajax from scratch?"
    a: "No. Ajax is a retrained version of Qwen 3.5 9B, a free model from Alibaba's Qwen team. The model page says so and credits the other tools used."
  - q: "Is Ajax uncensored?"
    a: "Its makers removed the refusals of the model it is based on, so it is built not to turn requests down. What you ask for, and what you do with the answer, stays your responsibility."
  - q: "Can I use Odysseus without Ajax?"
    a: "Yes. Odysseus also works with other models on your computer or on a server you connect to."
  - q: "Does Odysseus run on a Mac?"
    a: "Yes. The setup guide has its own install for Macs with Apple silicon, because Docker on a Mac can't use the graphics chip. For the larger Mac version of Ajax it asks for 32 GB of memory or more."
---

Odysseus is PewDiePie's free AI app for chat, email, notes, calendar and web research on your computer. Its own model, Ajax, arrived on 31 December 2026 (UTC). Setup involves terminal commands. Running Ajax takes more power than the app alone. At work, ask IT before installing. Review permissions before connecting email. Checked 1 January 2027.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-odysseus-ai&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What can Odysseus do?

It puts the jobs of several AI apps into one window. The [project page](https://github.com/odysseus-dev/odysseus) lists:

* **Chat and agents,** with a model on your computer or a remote server.
* **Email, notes, calendar and tasks.** It sorts and summarizes your inbox and runs jobs on a schedule.
* **Deep Research.** It searches the web, reads the sources and writes a report.
* **Documents and photos,** each with its own editor.
* **Cookbook,** the place where you find, download and start models.

PewDiePie, the YouTuber Felix Kjellberg, [released it on 31 May 2026](https://www.dexerto.com/youtube/pewdiepies-custom-ai-assistant-could-be-hijacked-by-a-single-news-headline-3439197/). On 1 January 2027 the project had more than 97,000 stars on GitHub.

A local model processes text on your computer. A remote host receives whatever you send its model. Either way, web searches send queries online.

## What is Ajax?

Ajax is a small AI model made for Odysseus. It is a retrained Qwen 3.5 9B, a free model from Alibaba, and its [model page](https://huggingface.co/pewdsiepie/Ajax-9B) advises against using it in other apps. Two things set it apart:

* **It has a helper.** [Ajax Router](https://huggingface.co/pewdsiepie/Ajax-Router), an even smaller model, offers Ajax the 8 best of about 100 tools at each step.
* **It is built not to say no.** The makers removed the refusals. Many assistants turn some requests down. Here that judgment is yours.

<figure class="mg" data-scene="teddy"><img src="/blog/assets/media/what-is-odysseus-ai/teddy.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent in a doctor's coat, labelled Ajax, stands at a table with a torn teddy bear. Behind it a wall is full of tools, labelled about 100 tools. A tiny agent, labelled Ajax Router, picks a few and holds up a tray, labelled 8 tools. Ajax takes a needle and sews the bear's arm back on. Tapping the scene plays it again."><figcaption>Ajax Router suggests tools for Ajax to use. Source: the Ajax Router page.</figcaption></figure>

## What computer do you need for Ajax?

Use the native Mac install for MLX. On a small graphics card, GGUF may also use system memory. The [setup guide](https://github.com/odysseus-dev/odysseus/blob/main/website/setup.md#run-ajax) lists download sizes. Allow extra memory to run Ajax.

| Your computer | Version of Ajax | Download |
| --- | --- | --- |
| Mac with Apple silicon | MLX 4-bit | 8 GB |
| Mac with Apple silicon, 32 GB of memory or more | MLX 8-bit | 11 GB |
| Mac or most graphics cards | GGUF 4-bit or 8-bit | 7 or 11 GB |
| NVIDIA card with 24 GB, on Linux or WSL2 (Linux inside Windows) | GPTQ 4-bit | 12 GB |
| NVIDIA card with 48 GB, on Linux or WSL2 | Full size | 20 GB |

Cookbook suggests a fit. The helper normally starts on NVIDIA or Apple silicon, and also on Linux with supported AMD cards. It downloads a 1.7 GB model plus an engine (about 6 GB on AMD). For other models that fit your machine, see [the best local LLM by memory](/blog/best-local-llm-by-memory/).

## How good is Ajax?

Good at short, clear chores, in one outside test. [Sulat](https://news.sulat.com/2027/01/01/pewdiepie-ajax-model/) gave it 20 everyday jobs, twice each, and published the results on 1 January:

| Setup | Jobs done right, of 40 |
| --- | --- |
| The plain Qwen model, usual settings | 29 |
| The plain Qwen model with Ajax's settings | 37 |
| Ajax | 36 |

Small gaps mean little, the tester writes. On these jobs the settings closed the gap. For GAIA, a separate research test in Odysseus, the makers report 39.7% for Qwen with refusals removed and 54.7% for full size Ajax.

Ajax said it booked a meeting for 21 January, but the calendar was empty. The helper left out the calendar tool. Sulat published the test before versions 1.0.6 and 1.0.7 came out. Check the calendar yourself after a booking.

<figure class="mg" data-scene="calendar"><img src="/blog/assets/media/what-is-odysseus-ai/calendar.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent gives a big thumbs up, with the label: it's in the calendar. A person opens the cover of a large wall calendar. The square for the meeting is empty, labelled 21: nothing here, and a gray cat sleeps in it. The person hands the agent a pen. Tapping the scene plays it again."><figcaption>One slip from Sulat's test, published 1 January 2027. Look for yourself before you rely on it.</figcaption></figure>

## Is Odysseus safe to connect to your email?

Check permissions first. In 1.0.7, only administrators who sign in get full access by default, and only in live chats. The prompt injection guard starts off in live chats but stays on for scheduled tasks. A page or email can hide orders for the agent. Upgrades from 1.0.3 get these defaults too. Updates within 1.0.4 to 1.0.7 keep saved choices.

In December [Endor Labs](https://www.endorlabs.com/learn/bro-your-ai-is-leaking-we-found-two-security-vulnerabilities-in-pewdiepies-odysseus-ai-workspace) described how a news headline could steer Odysseus's scheduled check-ins. This affected installations through 1.0.3 with scheduled tasks enabled. The [project's notice](https://github.com/odysseus-dev/odysseus/security/advisories/GHSA-hgm4-3pg8-wf52) rates the risk high for privileged tasks. Its review did not show a working attack on a live model. The fix is in 1.0.4 and later.

Before the first task or email connection, take these steps.

1. **At work, ask IT first.** Whoever runs Odysseus handles steps 2 and 6. An administrator handles steps 3 and 4.
2. **Already installed?** From 1.0.3, follow the [upgrade guide](https://github.com/odysseus-dev/odysseus/blob/main/website/upgrade-1.0.4.md) first. Back up before updating to 1.0.7.
3. **As administrator, open Settings, then Agent Tools, then Agent.** Turn **Prompt-injection guard** on and **Preview full access (dangerous)** off.
4. **On Windows or a Mac without Docker,** turn off **Run commands without a sandbox** there too. Otherwise commands from an administrator's chat can reach all your files.
5. **New chats default to Ask.** In an existing chat you own, open **More**, then **Settings**. If **Execution policy** says **Auto** or **YOLO**, choose **Ask**.
6. **Keep the sign in on,** and don't open Odysseus to the public internet.

Even on Ask, Ajax can change notes, calendars and mail without approval. With the guard on, it may pause after reading outside text. By default, outgoing email waits for your approval.

<figure class="mg" data-scene="headline"><img src="/blog/assets/media/what-is-odysseus-ai/headline.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two small agents sit at two desks, labelled guard off and guard on, each beside a mailbox. Both open a newspaper whose headline reads: empty the mailbox. The left agent stands up and carries the letters to the door. On the right a glass lid drops over the mailbox, and the agent looks at it and goes on reading. Tapping the scene plays it again."><figcaption>One possible outcome. The guard can pause a change for your approval.</figcaption></figure>

## How do you install Odysseus with Ajax?

For a new install, follow the [setup guide](https://github.com/odysseus-dev/odysseus/blob/main/website/setup.md) for your computer. Once Odysseus is running, these steps cover your first Ajax download.

1. **Create the administrator account** in your browser or sign in to yours. Apply the safety settings above.
2. **Open Cookbook** and pick a version on the Ajax card. Click **Download**.
3. **Click Launch** when it's done, and **Launch** again in the next tab.
4. **Wait for Ajax to load.** Check that Ajax is selected. Beside the message box, switch from **Chat** to **Agent** if needed. Try a small job.

After upgrading from 1.0.3, owners must review and approve old scheduled tasks in **Tasks** to restart them.

## Should you use Odysseus?

It depends on what you want to run at home:

| You want | Look at |
| --- | --- |
| One private assistant, and you like to tinker | Odysseus |
| A team of agents for work | Munder Difflin, free to start |
| Only a model and a chat window | [LM Studio or Ollama](/blog/lm-studio-vs-ollama/) |
| An assistant you message from your phone | [Hermes Agent or OpenClaw](/blog/hermes-agent-vs-openclaw/) |

[Munder Difflin](https://harnessmd.com/download?src=what-is-odysseus-ai&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More on this: see our [AI agent guides for engineers](/blog/for/engineers/) and the [Concepts hub](/blog/topics/concepts/).

## Sources

* Odysseus, [project page](https://github.com/odysseus-dev/odysseus), [releases](https://github.com/odysseus-dev/odysseus/releases) 1.0.4 to 1.0.7 and setup guide, read 1 Jan 2027
* PewDiePie on Hugging Face, [Ajax 9B](https://huggingface.co/pewdsiepie/Ajax-9B) and [Ajax Router](https://huggingface.co/pewdsiepie/Ajax-Router), read 1 Jan 2027
* Sulat, [what Ajax can do on one graphics card](https://news.sulat.com/2027/01/01/pewdiepie-ajax-model/), 1 Jan 2027
* Endor Labs, [two vulnerabilities in Odysseus](https://www.endorlabs.com/learn/bro-your-ai-is-leaking-we-found-two-security-vulnerabilities-in-pewdiepies-odysseus-ai-workspace), Dec 2026
* Dexerto, [the flaw and the launch date](https://www.dexerto.com/youtube/pewdiepies-custom-ai-assistant-could-be-hijacked-by-a-single-news-headline-3439197/), 24 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-odysseus-ai/motion.css"><script defer src="/blog/assets/media/what-is-odysseus-ai/motion.js"></script>
