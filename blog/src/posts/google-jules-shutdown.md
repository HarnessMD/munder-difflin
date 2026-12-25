---
title: "Google Jules Shuts Down 31 Dec: Export Your Data and Where to Move"
seoTitle: "Google Jules Shutdown: Export Your Data Before 31 Dec"
description: "Google Jules shuts down on 31 Dec 2026. What stays in GitHub, how to export your Jules data in six steps, what to delete after, and five places to move."
date: 2026-12-26
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "google jules"
secondaryKeywords: ["jules ai", "google jules shutdown", "jules export", "google jules alternatives", "migrate from jules to antigravity"]
tags: ["Guides", "AI Agents", "Antigravity", "solopreneurs"]
faq:
  - q: "Is Google Jules free now?"
    a: "The Jules FAQ, read 25 Dec 2026, still describes a plan available to all users without cost. That no longer helps with new work: Google's notice of 29 Oct 2026 makes Jules read only after 11 Nov 2026, until the end of the year."
  - q: "Can I still start a task in Jules?"
    a: "No, going by Google's notice of 29 Oct 2026. People had until 11 Nov 2026 to finish sessions, and Jules is read only after that until the end of the year."
  - q: "Will my Jules pull requests vanish?"
    a: "No. Google's notice says your code, branches and pull requests already live in GitHub, so they stay where they are. Changes you never pushed are different: look for patch files in the export's session folders."
  - q: "Is there an automatic move from Jules to Antigravity?"
    a: "Google's Migrate from Jules page, read 25 Dec 2026, describes none. You export, then set up repositories, secrets and schedules in Antigravity yourself. An optional prompt lets an agent draft some of the files for your approval. Past sessions don't import as chats you can resume."
  - q: "What if I miss 31 December?"
    a: "Google's Migrate from Jules page, read 25 Dec 2026, tells anyone moving after 31 Dec 2026 to skip the export. Your GitHub repositories, branches, pull requests and any committed AGENTS.md files remain intact."
---

Google Jules shuts down on 31 Dec 2026 and went read only after 11 Nov. If you work alone and let Jules do small coding jobs on a side project, your code, branches and pull requests stay in GitHub. Sessions, memories, setup scripts and scheduled tasks need an export before that date. Checked 25 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=google-jules-shutdown&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

The Jules facts below come from Google's [shutdown notice of 29 Oct 2026](https://jules.google/docs/changelog/2026-10-29/) and its [Migrate from Jules](https://antigravity.google/docs/migration/jules/) page, both read 25 Dec 2026.

## How do you export your Jules data?

You paste a prompt from Google into a coding agent on your own computer, and it saves your Jules data to a folder. You need npm and Python 3.9 or later. Google's prompt gives sign in checks for macOS and Linux only, so on Windows start early and confirm the folder is there.

1. Leave your GitHub account connected to Jules. Without it, the export has no repository data.
2. Install Jules Tools, the Jules command line app, with the first line below.
3. Sign in with the second line, which opens your browser. Do it just before the export: the access token expires about an hour later.
4. In your home directory, open a command line coding agent, such as Google's Antigravity CLI. Another private folder also works, if it's outside any Git repository and you replace "my home directory" in the prompt.
5. Open [Google's notice](https://jules.google/docs/changelog/2026-10-29/), choose "Show the export prompt", copy it and paste it in.
6. Wait for the summary. From your home directory, the data lands in `~/jules-export`.

```bash
npm install -g @google/jules
jules login
```

**Know what the script does.** It reads the access token that Jules Tools saved on your computer when you signed in, and uses it to ask Google's servers for your data. The prompt tells the agent not to print the token. It also says the addresses it calls are undocumented, so if one fails, the agent should tell you which, not guess at a fix.

## What stays and what goes?

What is in GitHub stays, and what lives only in Jules needs the export.

* **Stays:** code, branches and pull requests.
* **Export it:** account settings, environment variables, scheduled tasks, connected repositories, memories, setup scripts, and every session with its prompt, plan, activity log and patches.
* **Not in the export:** MCP connections. Reconnect those in the new tool.

<figure class="mg" data-scene="pack"><img src="/blog/assets/media/google-jules-shutdown/pack.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left, a mint shelf labelled GitHub holds code, branches and pull requests, which stay still and each get a tick. On the right, sessions, memories, setup scripts and scheduled tasks hop off a desk labelled Jules into a box labelled jules-export. The desk light dims and a calendar flips to 31 Dec. Tapping the scene plays it again."><figcaption>GitHub keeps the code. Jules data goes in the box. Google's Jules notice of 29 Oct 2026.</figcaption></figure>

## What should you check after the export?

Check that nothing failed, then move the secrets, then remove the app, in that order.

1. **The summary.** Google says to confirm `error_count: 0`. If it isn't zero, read the `errors` list.
2. **`sessions/`.** Each session has a readable `summary.md`. If its folder holds a patch you never pushed and still want, apply it to your own copy of the code.
3. **`repos/`.** Look for `setup.sh`, `test-command.txt` and `memories.md`. Move the useful lines of the last two into `AGENTS.md` in your repository, which everyone with access can read. Put `setup.sh` in your new tool's setup script, with no secrets in it. The export finds setup scripts only in sessions that produced code. If one is missing, copy it by hand from the repository's [Configuration page](https://jules.google/docs/environment) in Jules before 31 Dec.
4. **`env-variables.json`.** It holds your real values in plain text. Never commit it, and move it out before you ask an agent to sort the rest. Once the secrets are in your new tool, delete it. Replace any key you don't want sitting in a backup.
5. **The Jules GitHub app.** Last, once your new tool works, follow [GitHub's steps](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps) (read 25 Dec 2026). On a personal account: Settings, Applications, Installed GitHub Apps, then Configure next to `google-labs-jules`, then Uninstall. If you also installed it on an organization, remove it there too. Also remove it under Authorized GitHub Apps.

<figure class="mg" data-scene="check"><img src="/blog/assets/media/google-jules-shutdown/check.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An open box labelled jules-export sits on a desk beside a screen that reads error_count: 0 and gets a tick. A yellow file labelled env-variables.json slides out, its keys drop into a safe labelled secrets, and the empty file goes through a shredder. Last, the owner pulls a plug from a socket labelled Jules GitHub app. Tapping the scene plays it again."><figcaption>Check, move the secrets, then unplug the app. Based on Google's Migrate from Jules page, read 25 Dec 2026.</figcaption></figure>

Our guide to [Claude Code privacy and secrets](/blog/claude-code-privacy-and-secrets/) covers keeping keys away from an agent.

## What about scheduled tasks and API keys?

Rebuild the schedules in a new tool and delete the keys. Your tasks are in `scheduled-tasks.json`. Our advice: bring back only the ones whose pull requests you merged.

* **Schedules in Antigravity.** On a personal account, cloud automations need Google AI Pro or Ultra, and they start paused so you can test first. On Free or Google AI Plus, the desktop app runs local schedules while your computer is awake.
* **Keys.** Remove `JULES_API_KEY` from your build secrets, and revoke keys you made for Jules at other services, such as Render.
* **GitHub triggers.** Google says Antigravity has no native version of the `jules` issue label, replies to pull request comments, or CI Fixer.

## Where should you move?

Start with the plan you already pay for. All five can take a small coding job and leave you changes to review. Makers' pages read 25 Dec 2026:

| Choice | Runs where | Plan it needs | One thing to know |
| --- | --- | --- | --- |
| [Antigravity Remote Agents](https://antigravity.google/docs/remote-agents/) | Google's cloud | Any personal plan, Free included | Google's closest match for the Jules web app. By default it runs commands there without asking |
| Munder Difflin | Your own computer | Free app, on subscriptions you already pay for | A team of agents for all kinds of knowledge work |
| [Codex Cloud](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) | OpenAI's cloud | Eligible ChatGPT Plus, all Pro tiers, Business, Enterprise, Healthcare and Education, subject to rollout and workspace settings | Not included with Free or Go |
| [Claude Code in the cloud](https://code.claude.com/docs/en/web-quickstart) | Anthropic's cloud by default | Claude Pro, Max, Ultra, Team, some Enterprise seats | It pushes a branch, then you create the pull request |
| [GitHub Copilot in the cloud](https://docs.github.com/en/copilot/get-started/plans) | GitHub's cloud | Paid plans, subject to organization policy. Docs include Free, the [price page](https://github.com/features/copilot/plans) doesn't | Its [automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations) aren't available on Copilot Free or in public repositories |

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/google-jules-shutdown/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. The owner stands in a corridor with a box under one arm, facing five equal doors named Antigravity, Munder Difflin, Codex Cloud, Claude Code and Copilot. The name plates light up in turn under a sign that reads the plan you already pay for. One door opens and a paper labelled changes to review slides out. Tapping the scene opens another door."><figcaption>Five doors. Pick by the plan you already pay for. Makers' pages read 25 Dec 2026.</figcaption></figure>

In Antigravity you commit and push from its Review pane. [Codex Cloud](https://learn.chatgpt.com/docs/cloud) lets you commit or open a pull request when you're ready. Before you move a schedule, give the new tool one small job, such as a version bump. More: [what Google Antigravity is](/blog/what-is-google-antigravity/) and [Antigravity alternatives](/blog/antigravity-alternatives/).

## If coding is only part of your week

[Munder Difflin](https://harnessmd.com/download?src=google-jules-shutdown&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. If you only want small jobs run in a maker's cloud, start with one of the other four. More in our [guides](/blog/topics/guides/).

## Sources

* Google, [Jules Turndown](https://jules.google/docs/changelog/2026-10-29/), 29 Oct 2026, read 25 Dec 2026
* Google, [Migrate from Jules](https://antigravity.google/docs/migration/jules/) and [Remote Agents](https://antigravity.google/docs/remote-agents/), read 25 Dec 2026
* GitHub, [installed GitHub Apps](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps), [Copilot plans](https://docs.github.com/en/copilot/get-started/plans) and [automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations), read 25 Dec 2026
* OpenAI, [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), read 25 Dec 2026
* Anthropic, [Claude Code in the cloud](https://code.claude.com/docs/en/web-quickstart), read 25 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/google-jules-shutdown/motion.css"><script defer src="/blog/assets/media/google-jules-shutdown/motion.js"></script>
