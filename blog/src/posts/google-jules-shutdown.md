---
title: "Google Jules Shutdown: What You Keep and Where to Move"
seoTitle: "Google Jules Shutdown: What You Keep, Where to Move"
description: "Google set 31 Dec 2026 as the last day for Jules. See what stays in GitHub, how to rebuild your setup without an export and where to move."
date: 2026-12-26
updated: 2027-01-01
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "google jules"
secondaryKeywords: ["jules ai", "google jules shutdown", "jules export", "google jules alternatives", "migrate from jules to antigravity"]
tags: ["Guides", "AI Agents", "Antigravity", "solopreneurs"]
faq:
  - q: "Can I still start a task in Jules?"
    a: "No, going by Google's notice of 29 Oct 2026. Google said Jules would be read only after 11 Nov 2026 and set 31 Dec 2026 as its last day."
  - q: "Can I still export my Jules data?"
    a: "Google's Migrate from Jules page, read 1 Jan 2027, tells anyone moving after 31 Dec 2026 to skip the export. Your GitHub repositories, branches, pull requests and any committed AGENTS.md files remain intact."
  - q: "Are my Jules pull requests gone?"
    a: "No. Google's notice says your code, branches and pull requests already live in GitHub, so they stay where they are. For changes you never pushed, check your saved copies and any patches in your export."
  - q: "Is there an automatic move from Jules to Antigravity?"
    a: "Google's Migrate from Jules page, read 1 Jan 2027, describes none. You set up repositories, secrets and schedules in Antigravity yourself. If you have an export, an optional prompt lets an agent draft some of the files for your approval. Past sessions don't import as chats you can resume."
---

Google set 31 Dec 2026 as the last day for Jules. Its migration guide says to skip the export after that date. Your pushed code, branches and pull requests stay in GitHub. For sessions, memories, setup scripts and schedules, look for an export or copies you saved. Checked 1 Jan 2027.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=google-jules-shutdown&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

The Jules facts below come from Google's [shutdown notice of 29 Oct 2026](https://jules.google/docs/changelog/2026-10-29/) and its [Migrate from Jules](https://antigravity.google/docs/migration/jules/) page, both read 1 Jan 2027. The [Jules home page](https://jules.google/) still showed “Try Jules” that day. The button alone cannot confirm access.

## What do you still have?

Everything that was in GitHub, plus whatever you exported or copied out of Jules in time.

* **Still in GitHub:** code, pushed branches, pull requests and committed `AGENTS.md` files.
* **Look in your export:** account settings, environment variables, scheduled tasks, memories, setup scripts and session files with prompts, plans, activity logs and patches.
* **In neither:** MCP connections. Reconnect those in the new tool.

<figure class="mg" data-scene="pack"><img src="/blog/assets/media/google-jules-shutdown/pack.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left, a mint shelf labelled GitHub holds code, branches and pull requests, which stay still and each get a tick. On the right, sessions, memories, setup scripts and scheduled tasks hop off a desk labelled Jules into a box labelled jules-export. The desk light dims and a calendar flips to 31 Dec. Tapping the scene plays it again."><figcaption>GitHub kept the code. Jules data had to go in the box. Google's Jules notice of 29 Oct 2026.</figcaption></figure>

## What if you didn't export in time?

Use the repository to rebuild your setup. The session logs were part of the Jules export. Google's page says to skip the export after 31 December and set up your project in the new tool. Our order:

1. **See what Jules did for you.** On GitHub, open the repository's Pull requests tab and search for `is:pr author:app/google-labs-jules`. This finds pull requests opened under the name of the Jules app. It misses requests opened by anyone else, including you. [Commit credit](https://jules.google/docs/changelog/) is a separate setting.
2. **Setup script and memories.** Ask a coding agent to read the README, the build files and those pull requests, and to draft a setup script and an `AGENTS.md`. Read both before you commit them.
3. **Secrets.** Make new keys at each service instead of hunting for the old values. Put them in the new tool and test them before you revoke the old ones. Once the new setup works, remove the Jules GitHub app as in step 5 below.

## What should you do with an export you saved?

Check that nothing failed, then move the secrets, then remove the app, in that order. Look for `jules-export` where you ran the script. Google suggested your home directory.

1. **The summary.** It should say `error_count: 0`. If it doesn't, `errors` lists up to ten failures. Compare the count with the list.
2. **`sessions/`.** Each session has a readable `summary.md`. If its folder holds a patch you never pushed and still want, apply it to your own copy of the code.
3. **`repos/`.** Look for `setup.sh`, `test-command.txt` and `memories.md`. Move the useful lines of the last two into `AGENTS.md` in your repository, which everyone with access can read. Copy the contents of `setup.sh` into your new setup script without secrets. For Antigravity, replace `/home/jules` with `/home/antigravity`. The export found setup scripts only in sessions that produced code, so one may be missing.
4. **`env-variables.json`.** It holds your real values in plain text. Never commit it, and move it out before you ask an agent to sort the rest. Replace keys you made for Jules. Delete the file once the new keys work and you have moved any other settings you need.
5. **The Jules GitHub app.** Last, once your new tool works, follow [GitHub's steps](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps) (read 1 Jan 2027). On a personal account: Settings, Applications, Installed GitHub Apps, then Configure next to `google-labs-jules`, then Uninstall. If you also installed it on an organization, remove it there too. Also remove it under Authorized GitHub Apps.

<figure class="mg" data-scene="check"><img src="/blog/assets/media/google-jules-shutdown/check.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An open box labelled jules-export sits on a desk beside a screen that reads error_count: 0 and gets a tick. A yellow file labelled env-variables.json slides out, its keys drop into a safe labelled secrets, and the empty file goes through a shredder. Last, the owner pulls a plug from a socket labelled Jules GitHub app. Tapping the scene plays it again."><figcaption>Check, move the secrets, then unplug the app. Based on Google's Migrate from Jules page, read 1 Jan 2027.</figcaption></figure>

Our guide to [Claude Code privacy and secrets](/blog/claude-code-privacy-and-secrets/) covers keeping keys away from an agent.

## What about scheduled tasks and API keys?

Rebuild the schedules in a new tool and retire the old Jules keys. If you have an export, your tasks are in `scheduled-tasks.json`. Otherwise, use old pull requests as clues to what ran. Our advice: bring back only the ones whose pull requests you merged.

* **Schedules in Antigravity.** On a personal account, cloud automations need Google AI Pro or Ultra, and they start paused so you can test first. On Free or Google AI Plus, the desktop app runs local schedules while your computer is awake.
* **Keys.** Remove `JULES_API_KEY` from your build secrets, and revoke keys you made for Jules at other services, such as Render, after testing any replacements.
* **GitHub triggers.** Google says Antigravity lacks the `jules` issue label trigger, webhooks for pull request comment replies and CI Fixer.

## Where should you move?

Start with the plan you already pay for. All five can take a small coding job and leave you changes to review. Makers' pages read 1 Jan 2027:

| Choice | Runs where | Plan it needs | One thing to know |
| --- | --- | --- | --- |
| [Antigravity Remote Agents](https://antigravity.google/docs/remote-agents/) | Google's cloud | Any personal plan, Free included | Google's closest match for the Jules web app. By default it runs commands there without asking |
| Munder Difflin | Your own computer | Free app, on subscriptions you already pay for | A team of agents for all kinds of knowledge work |
| [Codex Cloud](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) | OpenAI's cloud | Eligible ChatGPT Plus, all Pro tiers, Business, Enterprise, Healthcare and Education, subject to rollout and workspace settings | Not included with Free or Go |
| [Claude Code in the cloud](https://code.claude.com/docs/en/web-quickstart) | Anthropic's cloud by default | Claude Pro, Max, Ultra, Team or an Enterprise seat with Claude Code. For business in the [European Economic Area, Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf) or the [UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf), use Team or eligible Enterprise seats | It pushes a branch, then you create the pull request |
| [GitHub Copilot in the cloud](https://docs.github.com/en/copilot/get-started/plans) | GitHub's cloud | Paid plans, subject to organization policy. Docs include Free, the [price page](https://github.com/features/copilot/plans) doesn't | Its [automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations) aren't available on Copilot Free or in public repositories |

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/google-jules-shutdown/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. The owner stands in a corridor with a box under one arm, facing five equal doors named Antigravity, Munder Difflin, Codex Cloud, Claude Code and Copilot. The name plates light up in turn under a sign that reads the plan you already pay for. One door opens and a paper labelled changes to review slides out. Tapping the scene opens another door."><figcaption>Five doors. Pick by the plan you already pay for. Makers' pages read 1 Jan 2027.</figcaption></figure>

In Antigravity you commit and push from its Review pane. [Codex Cloud](https://learn.chatgpt.com/docs/cloud) lets you commit or open a pull request when you're ready. Before you move a schedule, give the new tool one small job, such as a version bump. More: [what Google Antigravity is](/blog/what-is-google-antigravity/) and [Antigravity alternatives](/blog/antigravity-alternatives/).

## If coding is only part of your week

[Munder Difflin](https://harnessmd.com/download?src=google-jules-shutdown&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. If you only want small jobs run in a maker's cloud, start with one of the other four. More in our [guides](/blog/topics/guides/).

## Sources

* Google, [Jules Turndown](https://jules.google/docs/changelog/2026-10-29/), 29 Oct 2026, read 1 Jan 2027
* Google, [Migrate from Jules](https://antigravity.google/docs/migration/jules/) and [Remote Agents](https://antigravity.google/docs/remote-agents/), read 1 Jan 2027
* GitHub, [installed GitHub Apps](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps), [Copilot plans](https://docs.github.com/en/copilot/get-started/plans) and [automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations), read 1 Jan 2027
* OpenAI, [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), read 1 Jan 2027
* Anthropic, [Claude Code in the cloud](https://code.claude.com/docs/en/web-quickstart), read 1 Jan 2027

<link rel="stylesheet" href="/blog/assets/media/google-jules-shutdown/motion.css"><script defer src="/blog/assets/media/google-jules-shutdown/motion.js"></script>
