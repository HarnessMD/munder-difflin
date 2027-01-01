---
title: "Did ChatGPT Desktop Upload Your Code? OpenAI Confirms a Bug"
seoTitle: "Did ChatGPT Desktop Upload Your Code? What OpenAI Says"
description: "OpenAI says its desktop app sent local code changes with analytics off due to a June 2026 bug and says it disabled the feature. What went out, what to do."
date: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "chatgpt desktop upload code"
secondaryKeywords: ["is codex safe", "codex privacy", "chatgpt desktop privacy", "codex telemetry", "chatgpt desktop uploads local code"]
tags: ["Concepts", "Codex", "OpenAI", "Privacy", "Security"]
faq:
  - q: "Is it fixed?"
    a: "OpenAI says that it disabled the feature and that its servers now discard these uploads. Sulat, a tech news site, saw no such uploads in two messages it tested in the Linux app afterwards. OpenAI also promised an audit of the app and a list of what it intends to collect with analytics on. It gave no date for either."
  - q: "Did OpenAI train its models on this code?"
    a: "OpenAI says the changes sent by mistake went unused. Its separate assurance about training covers people who turned training off in Codex. If you left training on, that assurance does not apply. The tests could not show whether OpenAI used the data."
  - q: "Will OpenAI tell me what it received from me?"
    a: "OpenAI said it would delete the data it received by mistake and keep no record of it, so it would be unable to tell you."
  - q: "Was the Codex command line tool affected?"
    a: "Mooth, a security company that tested the desktop app, lists the standalone Codex command line tool as not affected. One tester says the Codex extension for VS Code sent uncommitted code to a mock server with analytics off. With an OpenAI cloud model, the command line tool can still send OpenAI code for the task."
  - q: "I don't write code. Does this concern me?"
    a: "The reports cover folders tracked with Git, which mostly programmers use. None of them shows this upload for a folder without Git, for the ChatGPT website or for the phone app. Read on if you opened a Git folder with notes or documents in the desktop app or the Codex extension for VS Code."
---

Did ChatGPT Desktop upload your code? If you opened a folder tracked with Git in it, possibly. On 31 December 2026, OpenAI said a bug since June had sent local code changes to its servers even with analytics off. It says the feature is now disabled and the data went unused. Checked 1 January 2027.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=chatgpt-desktop-uploads-code&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What does OpenAI say?

That it was a mistake, and that it is switched off. Thibault Sottiaux of OpenAI answered in public hours after two tests were published. [CASRAI](https://casrai.org/news/chatgpt-app-sent-code-changes-openai-analytics-off-bug-since-june-2026), a news and standards site for researchers, quotes the answer:

* **The cause:** a bug shipped in June. The code for these changes "took a different path from the rest of our analytics and missed the relevant checks".
* **Now:** OpenAI says it disabled the feature and its servers discard these events.
* **Training:** OpenAI says the changes sent by mistake went unused and its servers honored the choice to turn training off.
* **Next:** an audit, then a list of what OpenAI intends to collect with analytics on.

In a second reply, linked in the [GitHub report](https://github.com/openai/codex/issues/71902), Sottiaux said OpenAI stored the data without processing it. They said OpenAI would delete all data received by mistake that day and keep no record to share with users. On 1 January they wrote that the deletion had started and would take about five days, [The Next Web](https://thenextweb.com/news/openai-codex-bug-code-uploads-analytics-off) reports.

These are OpenAI's words. Neither December test could verify what happened on its servers.

## What did the tests find?

These three reports by people outside OpenAI describe the same upload. Git is the tool most programmers use to track changes in a folder.

| Report | App and computer | What it says |
| --- | --- | --- |
| [Vaulin and Mai](https://dev.to/nehumorist/auditing-openai-codex-desktop-516-token-cutoffs-live-1-mib-git-diffs-and-unzeroed-sqlite-c48), 23 November | November builds, Windows and Mac | They found the upload code in both apps. A Windows log showed a failed capture with training off. They did not confirm delivery |
| [GitHub user jimmykane](https://github.com/openai/codex/issues/71902), tested 30 December | Version 26.1218.102019, Linux | Four uploads with content from planted test files, all accepted by the server. In three, training and analytics were off |
| [Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass), 31 December | Same version, Mac | One upload after each of three short messages, all accepted. Training and analytics were off |

Mooth's first message was just "hi". The app had edited nothing.

## What was sent?

Text from the project folder, up to 1 MiB per turn by Mooth's reading of the app. The reports name:

* Changes you hadn't committed, which means not yet saved to the project's history.
* New files that Git did not track yet, unless Git ignored them.
* Edits you made yourself between two messages, in any other program.

Both December testers planted made up passwords and keys, and these went out readable. In the GitHub user's test, an ignored file stayed out of the upload.

<figure class="mg" data-scene="paperball"><img src="/blog/assets/media/chatgpt-desktop-uploads-code/paperball.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A tiny card with the word hi rolls down a sunny office ramp like a snowball. It picks up one page after another from a pile labelled not committed yet and grows into a ball of paper as tall as a person. A closed box labelled ignore list stands beside the ramp with a gray cat on its lid, and the ball rolls past it and out of the door. Tapping the scene plays it again."><figcaption>Mooth reports that one short message was enough. In the GitHub user's test, a file on the ignore list stayed behind.</figcaption></figure>

## Did the privacy switches stop it?

Not in these tests. Two switches looked as if they should cover it:

| Switch | What OpenAI says it does | In the December tests |
| --- | --- | --- |
| "Improve the model for everyone", in ChatGPT's settings under Data controls | Decides [whether your conversations may train its models](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) | Uploads went on with it off |
| `enabled = false` under `[analytics]`, in the file `~/.codex/config.toml` | It "[disables OpenAI analytics across Codex product surfaces on this machine](https://github.com/openai/codex/blob/ce6d53810252085065599315c288f7f66274ee52/codex-rs/core/config.schema.json)" | Uploads went on with it off |

<figure class="mg" data-scene="clockwork"><img src="/blog/assets/media/chatgpt-desktop-uploads-code/clockwork.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person flips two wall switches down, labelled training off and analytics off, and dusts off their hands. A clockwork penguin with its own key in its back walks past all the same, carrying papers, labelled still walking. The person looks from the switches to the penguin. Tapping the scene plays it again."><figcaption>In both December tests, uploads went on with training and analytics switched off.</figcaption></figure>

## Who was affected?

Mooth says version 26.1218.102019 could send changes for people signed in with ChatGPT on Free, Plus, Pro or Team without zero data retention. The feature also had to be on remotely, and the app had to allow review beyond the last turn. OpenAI [renamed Team to Business](https://help.openai.com/en/articles/8542115-chatgpt-business-general-faq).

Mooth lists as not affected: Enterprise accounts with zero data retention, the Codex command line tool on its own, and the desktop app with an API key or a custom endpoint.

The Codex extension for VS Code did the same, [another tester](https://stillcuriouscat.com/codex-sends-git-diff-analytics/) reported on 1 January, using a stand in for OpenAI's server. OpenAI's statement names only the app. It doesn't say how many people it concerns, CASRAI notes.

## What can you do now?

The upload is off, by OpenAI's account. What may have gone out since June is the part left to you.

1. **At work, tell the person responsible for security first** and follow their rules, above all for a client's code. For personal projects, go straight to step 3 if you suspect a key went out.
2. **List the Git folders you opened since June** in the desktop app or with the VS Code extension. Think of keys, passwords and private notes that lay in them uncommitted. The command `git status` lists current changes, including older edits you still haven't committed. It can't tell you what went out earlier.
3. **If a real key may have gone out, revoke it right away** with the provider and check for unexpected use. Create a replacement, store it outside the project folder and update anything that used the old key. The reports show no misuse.
4. **Keep keys out of project folders from now on.** Adding a new file to `.gitignore` helps too, but not if Git already tracks it.
5. **Watch for OpenAI's list** of what the app collects. The [GitHub report](https://github.com/openai/codex/issues/71902) is still open.

<figure class="mg" data-scene="catkeeper"><img src="/blog/assets/media/chatgpt-desktop-uploads-code/catkeeper.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person picks a big golden key out of the papers on a table labelled project folder. They hang it on the collar of a gray cat on the windowsill, labelled keys live here. Only then an agent comes in with a cart and starts on the papers. The cat holds a paw over the key. Tapping the scene plays it again."><figcaption>Keep keys outside the folder from the start. If you remove one from a tracked file, the change can still show the old key.</figcaption></figure>

By Mooth's account, the app also kept copies of these changes on your own computer for seven days, in `~/.codex/turn-diff-snapshots/checkpoints/`.

## What isn't known yet?

How many people were affected, and what was collected from each of them. One question of timing is open too. Vaulin and Mai described the code for the upload on 23 November. Sottiaux says OpenAI became aware of it on 31 December, and that the team is looking for better ways to surface privacy reports.

Claude's desktop app made news in December too, over a check of people's devices: see [What is Umber Finch?](/blog/what-is-umber-finch/) For habits that help with any coding agent, read [Claude Code privacy and secrets](/blog/claude-code-privacy-and-secrets/), and for the tool itself, [What is Codex?](/blog/what-is-codex/)

More on this: see our [AI agent guides for engineers](/blog/for/engineers/) and our [Concepts hub](/blog/topics/concepts/).

[Munder Difflin](https://harnessmd.com/download?src=chatgpt-desktop-uploads-code&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* CASRAI, [OpenAI admits its AI coding app sent users' code changes to its servers with analytics off](https://casrai.org/news/chatgpt-app-sent-code-changes-openai-analytics-off-bug-since-june-2026), 31 Dec 2026
* Mooth, [ChatGPT Desktop uploads local code with training and analytics off](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass), 31 Dec 2026
* The Next Web, [on the deletion](https://thenextweb.com/news/openai-codex-bug-code-uploads-analytics-off), and Sulat, [a retest](https://news.sulat.com/2027/01/01/codex-app-git-diffs/), 1 Jan 2027
* GitHub, openai/codex, [report 71902](https://github.com/openai/codex/issues/71902) with its comments, read 1 Jan 2027
* Denis Vaulin and Oleksii Mai, [audit of the Codex desktop app](https://dev.to/nehumorist/auditing-openai-codex-desktop-516-token-cutoffs-live-1-mib-git-diffs-and-unzeroed-sqlite-c48), 23 Nov 2026
* OpenAI, [Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) and the [settings description for Codex](https://github.com/openai/codex/blob/ce6d53810252085065599315c288f7f66274ee52/codex-rs/core/config.schema.json)

<link rel="stylesheet" href="/blog/assets/media/chatgpt-desktop-uploads-code/motion.css"><script defer src="/blog/assets/media/chatgpt-desktop-uploads-code/motion.js"></script>
