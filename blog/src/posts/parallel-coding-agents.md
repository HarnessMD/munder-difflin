---
title: "Parallel Coding Agents: Worktrees, Subagents or Cloud Agents?"
seoTitle: "Parallel Coding Agents: Worktrees, Subagents or Cloud?"
description: "Parallel coding agents compared: what subagents, worktrees and cloud agents keep apart, the start command in four tools, the cost, and a safe first try."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "parallel coding agents"
secondaryKeywords: ["claude code parallel agents", "cloud coding agents", "background agents", "git worktrees for ai agents"]
tags: ["Guides", "AI Agents", "Multi-Agent", "Claude Code"]
faq:
  - q: "What are parallel coding agents?"
    a: "Several AI agents that work on separate pieces of one software project at the same time. They can be subagents inside one session, separate sessions that each have their own git worktree, or agents that run on a provider's cloud computers. You still review and merge the results."
  - q: "Can Claude Code run agents in parallel?"
    a: "Yes. Its docs, read 30 Dec 2026, list five ways: subagents, agent view, agent teams, dynamic workflows and projects. Agent view is a research preview, projects are in public beta, and agent teams are experimental and off by default. Worktrees support these by giving a session its own files."
  - q: "Do I need git worktrees for parallel agents?"
    a: "Not if the agents only read. If two agents edit the same project at once, give each its own copy of the files. A git worktree is one way to do that on your computer. A cloud agent works on a separate copy too."
  - q: "What is the difference between background agents and cloud agents?"
    a: "A background agent can run on your computer while you do other work. A cloud agent runs on remote infrastructure, usually the provider's. Claude Code normally starts subagents in the background. In the terminal, use --cloud to start a cloud session."
  - q: "How many coding agents should I run at once?"
    a: "No more than you can review. Start with two. From version 2.1.349, Claude Code by default allows up to 64 subagents at once in a session, or 32 on a computer with 4 GB of memory or less. That is a cap, not a target, and every agent uses up the plan it runs on."
---

Parallel coding agents work on separate pieces of one project at the same time. Pick by what has to stay apart: subagents keep their reading out of your main chat, worktrees give each agent its own files, and cloud agents run on another computer. For a first try, take two worktrees and one reviewer. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=parallel-coding-agents&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What does each way keep apart?

Subagents keep the context apart, worktrees keep the files apart, and cloud agents keep the computer apart. Context is what a model has read so far in one conversation. A [worktree](https://git-scm.com/docs/git-worktree) is a second working folder of the same git repository.

| | Subagents | Worktrees | Cloud agents |
| --- | --- | --- | --- |
| Who works | Helpers inside your session | Sessions you start side by side | Remote sessions, usually on a provider's computers |
| Kept apart | What each one has read | The files | Files, processes, computer |
| Still shared | In Claude Code, your folder by default | Git history and any remote. Ports, databases and logins may be shared | Account limits and any connected repository |
| What comes back | A summary | Changes in their own folder | Changes to review |

They combine: a session in a worktree can send out subagents. More: [worktrees or a coordinated team](/blog/claude-code-git-worktrees-vs-hive/) and [subagents or a harness](/blog/claude-code-subagents-vs-multi-agent-harness/).

<figure class="mg" data-scene="campsite"><img src="/blog/assets/media/parallel-coding-agents/campsite.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a green meadow two agents share one tent, each with its own notebook, labelled own notes. Two smaller tents pop up, each with an agent and a folder, labelled own files. A balloon basket with a tent rises behind the trees, labelled own machine. Tapping the scene plays it again."><figcaption>Subagents have their own notes, worktrees their own files, cloud agents their own machine.</figcaption></figure>

## When should you pick which?

Start from the task. Three common cases:

* **A search.** "Where do we handle refunds, and which tests cover it?" Send subagents. OpenAI's [docs](https://learn.chatgpt.com/docs/agent-configuration/subagents) advise starting with reading work, and more care when several agents write at once.
* **Two features at once.** Give each its own worktree, if they touch different files.
* **A long job.** A library upgrade, say: a cloud agent, if it needs nothing from your computer.

For one tangled bug, stay with one agent. Anthropic's [best practices](https://code.claude.com/docs/en/best-practices) say a fresh subagent can end up slower, because it first gathers context your conversation already had.

Copy this and fill in the end:

```
Stop at the first yes.

[ ] One step needs the result of another, or two tasks change
    the same files: one agent, one task at a time.
[ ] I only need an answer: subagents that read and don't edit.
[ ] I have separate changes, and I'm at my desk:
    one worktree per change.
[ ] The job is long and needs nothing from my computer:
    a cloud agent.
[ ] None of these: one agent.

Done means: [test command] passes and [what I can see].
Must not touch: [files, data, services].
Checker: [name]. Merge order: [first], [second].
```

## How do you start parallel agents in each tool?

Reusing Claude worktree names can overwrite branches. Check what you can share. Claude can upload every branch's history and uncommitted edits to tracked files. Antigravity remote agents run commands without asking by default. Copilot's `/delegate` opens a draft pull request. Checked 30 Dec 2026.

| Tool and docs | Subagents | Own worktree | Cloud |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/agents) | Ask for subagents | `claude --worktree docs-fix` | `claude --cloud "your task"` |
| [Codex CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli) | Ask for subagents, watch with `/subagents` | `/worktree` in a local Git repository between tasks | In ChatGPT: **Work in**, then **Cloud** |
| [Antigravity CLI](https://antigravity.google/docs/subagents) | Ask for subagents, watch with `/agents` | Ask for subagents in their own worktrees | `agy --remote-agent` |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/reference/cli-command-reference) | `/fleet your task` | `copilot --worktree` | `/delegate your task` |

Claude needs a paid plan with cloud access. Codex Cloud requires an eligible ChatGPT plan from Plus up. Antigravity [remote agents](https://antigravity.google/docs/remote-agents) support personal accounts on any plan. Eligible work accounts need CLI 1.5.28 or later and an admin to enable Hosted remote agents. Only personal accounts can attach GitHub repositories. Gemini Enterprise is excluded. Check [Copilot](https://docs.github.com/en/copilot/get-started/plans) cloud access and organization policy. GitHub says Free qualifies, but its table says otherwise. For remote clones, push only approved commits you need.

## What do parallel agents cost?

Usually more plan usage, since each agent sends requests. Claude Code says parallel work "multiplies token usage". Tokens are pieces of text a model counts. OpenAI says subagents use more tokens than comparable solo runs. GitHub says `/fleet` may use more AI Credits.

So add an agent only for a separate piece of work. In Claude Code, `/tasks` lists background work and lets you stop it.

## How do you try it safely?

Take two small tasks in different folders, such as a docs gap and a missing test, and use [Claude Code's worktree option](https://code.claude.com/docs/en/worktrees):

1. Run `claude` once in a repository you trust, accept the trust dialog and exit.
2. Add `.claude/worktrees/` to your `.gitignore`.
3. Check which files .worktreeinclude would copy. Choose unused names for both worktrees. Open two terminals in the repository. In the first, run:

```
claude --worktree docs-fix
```

In the second, run:

```
claude --worktree test-gap
```

Check each starting commit, then give each session this order:

```
Your task: [one task].
Avoid [files, data, services]. Ask and wait for my yes before edits, installs or tests.
Change only the files this task needs.
Run [test command] and show me the command and its output.
Show the diff and any new files. Wait for my yes before committing.
Don't push, merge or delete. If something is unclear, ask.
```

Claude normally uses the remote default branch, sometimes from cache. Without a usable remote reference it can use your local HEAD, including unpushed commits. Dependencies may need setup. The .worktreeinclude file can copy ignored files like .env. Commands can still reach your main folder. Keep permissions tight.

Before exit, copy out ignored files you need. They do not prevent automatic removal of a clean worktree in an unnamed session. With changes or new commits, choose to keep yours until merged. Removal deletes the folder and its branch.

<figure class="mg" data-scene="twinroom"><img src="/blog/assets/media/parallel-coding-agents/twinroom.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two rooms look exactly alike, labelled your folder and new worktree. An agent moves into the second one and reaches for a kettle that isn't there. In the first room the kettle stands on its shelf, labelled .env. A person hands a second kettle and a toolbox through the window. Tapping the scene plays it again."><figcaption>By default, a fresh worktree leaves ignored files behind.</figcaption></figure>

## Who merges and reviews the work?

You do, with one checker that didn't write the code. Worktrees only put conflicts off until the merge.

1. **Small branches.** If you can't read the diff in one sitting, split the task.
2. **Tests first.** No test output, no review.
3. **A fresh checker.** Stage approved new files before Claude Code's `/code-review`, which checks tracked changes in a separate context. In Codex, `/review` reports findings without changing your working files.
4. **One merge at a time.** Then update the next branch and run the tests again. Two branches can pass alone and fail together.

<figure class="mg" data-scene="canal"><img src="/blog/assets/media/parallel-coding-agents/canal.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Small paper boats pass a canal lock one at a time. The lock keeper looks into each parcel, stamps it tests pass, and the boat floats out onto a lake labelled main. A huge cruise ship gets stuck at the gate, and the keeper hands its tiny captain a pair of scissors. Tapping the scene plays it again."><figcaption>Small branches go into main one by one, once the tests pass. The big one gets cut up first.</figcaption></figure>

## Do you need one place for all your agents?

Not for two. With more, write down who does what. See Claude Code's experimental [agent teams](/blog/claude-code-agent-teams/), [how to build an agent swarm](/blog/how-to-build-an-agent-swarm/) and the [Guides hub](/blog/topics/guides/).

[Munder Difflin](https://harnessmd.com/download?src=parallel-coding-agents&cta=end) runs Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

More: [AI agent guides for engineers](/blog/for/engineers/).

## Sources

Read 30 Dec 2026:

* Anthropic: [Run agents in parallel](https://code.claude.com/docs/en/agents), [Worktrees](https://code.claude.com/docs/en/worktrees), [Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web), [Best practices](https://code.claude.com/docs/en/best-practices)
* OpenAI: [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [Developer commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli), [Codex plans](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
* Google: [Custom subagents](https://antigravity.google/docs/subagents), [Remote Agents](https://antigravity.google/docs/remote-agents)
* GitHub: [Copilot CLI commands](https://docs.github.com/en/copilot/reference/cli-command-reference), [Delegating work with agents](https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/delegating-and-parallelizing-work-with-agents)

<link rel="stylesheet" href="/blog/assets/media/parallel-coding-agents/motion.css"><script defer src="/blog/assets/media/parallel-coding-agents/motion.js"></script>
