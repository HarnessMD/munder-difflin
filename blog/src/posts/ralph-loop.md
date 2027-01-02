---
title: "Ralph Loop: What It Is and How to Run One Safely"
seoTitle: "Ralph Loop: What It Is and a Safe Script to Copy"
description: "A Ralph loop runs a coding agent on the same prompt file again and again. What it is, a capped script for Claude Code or Codex, and why tests must decide."
date: 2027-01-02
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "ralph loop"
secondaryKeywords: ["ralph wiggum loop", "ralph wiggum claude code", "claude code loop"]
tags: ["Guides", "Claude Code", "Automation", "founders"]
faq:
  - q: "What is a Ralph loop?"
    a: "A shell loop that starts a coding agent again and again on the same prompt file. Each pass starts with a fresh context, does one item and ends. The plan and the progress live in files, not in the chat. The idea is from Geoffrey Huntley's post of 14 July 2025."
  - q: "Why is it called the Ralph Wiggum loop?"
    a: "It is named after Ralph Wiggum, a character from The Simpsons. Huntley's post is titled \"Ralph Wiggum as a 'software engineer'\" and calls the technique deterministically bad: it makes mistakes, but ones you can see and fix with better prompts."
  - q: "Is there an official Ralph plugin for Claude Code?"
    a: "Yes. Anthropic's plugin directory lists Ralph Loop, read 27 Dec 2026. It repeats the prompt inside one session with a Stop hook, and it has no limit on passes unless you set `--max-iterations`."
  - q: "Can I run a Ralph loop with Codex?"
    a: "Yes, with `codex exec`. It runs in a read only sandbox by default, so OpenAI's docs, read 27 Dec 2026, give `--sandbox workspace-write` for runs that must edit files."
  - q: "Does a Ralph loop use up my Claude plan?"
    a: "It can. Anthropic's help page, read 27 Dec 2026, says `claude -p` draws from your subscription limits when you are signed in with your Claude plan. Cap the passes and watch your usage."
---

A Ralph loop runs a coding agent again and again on the same prompt file, each time with a fresh context. It suits engineers and solo founders with a long list of small, checkable tasks. To run one safely, cap the passes, use a separate branch and let your tests decide. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ralph-loop&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is a Ralph loop?

Also called the Ralph Wiggum loop, it is a shell loop around a command line agent, from [Geoffrey Huntley's post](https://ghuntley.com/ralph/) of 14 July 2025, read 27 Dec 2026. The post's own version is one line: `while :; do cat PROMPT.md | claude-code ; done`. Don't run that: it has no end.

Each pass does one thing, with a new context window. The plan lives in a file that the next pass reads.

That post also warns: Huntley would not use Ralph in an existing code base, and calls it best for starting new projects. In a [later post](https://ghuntley.com/loop/), dated 17 January 2026, they say the pattern can be used for all tasks and stress watching the loop. On an old repo, stick to tiny, mechanical items.

## How do you run a Ralph loop safely?

Give it its own branch, a pass limit and a test it can fail. The files below are ours, built on Huntley's idea, for Claude Code and `npm test`: put in your own test command in all three places, one that runs once and exits. Start with all tests green, or the loop stops after the first pass.

**1. Make a separate worktree** and set the project up there. Check `.gitignore`: the script commits every new file it finds.

```bash
git worktree add ../ralph-run -b ralph-run
cd ../ralph-run
npm install
```

**2. Write `TODO.md`,** one small item per line, an empty `progress.txt`, and this `PROMPT.md`:

```text
Read TODO.md and progress.txt. Do the most important open item, and only that one.
Search the code before you decide something is missing.
Add a test for the item, then run npm test. If it fails, fix your change.
Never delete, skip or weaken an existing test.
Tick the item in TODO.md and add one line to progress.txt.
If you are stuck, undo your edits, mark the item blocked in TODO.md, write why in progress.txt and stop.
If every item is ticked or blocked, add this line to progress.txt: STATUS: COMPLETE
Don't commit, push, deploy, install or delete anything.
```

**3. Save this as `ralph.sh`,** commit all the files so far, and start it with `bash ralph.sh`:

```bash
for i in $(seq 1 10); do
  claude -p "Read PROMPT.md and follow it." \
    --permission-mode dontAsk \
    --allowedTools "Edit(*)" "Bash(npm test)" \
    --settings '{"permissions":{"blockWritesOutsideWorkingDirectories":true}}' \
    --max-turns 30 || break
  npm test || break
  git add -A
  git commit -m "Ralph pass $i" || break
  grep -qx "STATUS: COMPLETE" progress.txt && break
done
```

Every pass gets a fresh start, does one item and leaves a note in `progress.txt`. The script, not the agent, runs the tests again and commits. If a run fails, a test fails or nothing changed, the loop stops. The last edits may stay uncommitted: check `git status` before you start again.

<figure class="mg" data-scene="dishes"><img src="/blog/assets/media/ralph-loop/dishes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In an office kitchen a small agent walks in and scratches its head, labelled fresh start. It reads a paper on the fridge, labelled progress.txt, washes one plate from a tall pile, labelled one item, adds a tick to the paper and leaves. A second agent does the same, then a third. The pile shrinks. Tapping the scene plays it again."><figcaption>Fresh start, one item, a note for the next one.</figcaption></figure>

What the flags do, by Anthropic's [headless](https://code.claude.com/docs/en/headless), [CLI](https://code.claude.com/docs/en/cli-reference) and [permissions](https://code.claude.com/docs/en/permissions) docs, read 27 Dec 2026:

| Part | What it does |
| --- | --- |
| `--allowedTools` | Lets Claude edit files and run `npm test` without asking. Anthropic warns not to rely on `(*)` to keep edits in the folder |
| `--settings` | Does that job for Claude's edit tools, apart from some of its own files (Claude Code 2.1.314 or later) |
| `--permission-mode dontAsk` | Denies calls that would otherwise ask you. Calls your own allow rules cover still run, and a mod you installed can approve some |
| `--max-turns 30` | Limits the turns in one pass; no limit by default |

With an API key, `--max-budget-usd 5` adds a spending cap per pass, checked against a cost estimate. Ten passes can reach ten times that, and each can go over its cap.

**With Codex,** replace the whole `claude` command, up to `|| break`, with `codex exec --sandbox workspace-write "Read PROMPT.md and follow it." || break`. By default `codex exec` can only read, say [OpenAI's docs](https://learn.chatgpt.com/docs/non-interactive-mode), read 27 Dec 2026.

## Is it safe to leave a Ralph loop alone?

Better not on your normal computer. An agent that edits files and runs your tests can run whatever it writes into them, and a worktree only separates files. Watch it, or use a container or virtual machine without secrets.

Use it only in a repo you trust: Anthropic's docs warn that `claude -p` runs the project's hooks and connects its MCP servers without a trust question. Don't fix a denied call with `--dangerously-skip-permissions`. Anthropic says to use that mode [only in isolated environments](https://code.claude.com/docs/en/permission-modes), such as containers without internet access. Allow the one command you need.

## How does a Ralph loop know it is done?

By the agent's line plus a green `npm test`. An agent can write `STATUS: COMPLETE` when it isn't true, so the script reads it only after the tests pass. They were green at the start too, so the prompt asks for a test per item.

<figure class="mg" data-scene="cake"><img src="/blog/assets/media/ralph-loop/cake.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent in a chef's hat takes a cake from the oven and plants a flag in it that reads STATUS: COMPLETE. A person pushes a wooden tester into the cake, labelled npm test, and it comes out covered in batter. The cake goes back in the oven. The second time the tester comes out clean and the flag goes back on top. Tapping the scene plays it again."><figcaption>The flag is a claim. The test decides.</figcaption></figure>

Before you merge, read the diff, test files first, against the ticks in `TODO.md`.

## What does a Ralph loop do to your usage limits?

It spends them, pass by pass. Signed in with a Claude plan, `claude -p` [draws from your subscription limits](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan), says Anthropic, read 27 Dec 2026. With `ANTHROPIC_API_KEY` set, it [always uses that key](https://code.claude.com/docs/en/authentication) instead, billed as API use. Start with two passes (`seq 1 2`), look at `/usage`, then go up to 10 passes.

<figure class="mg" data-scene="carousel"><img src="/blog/assets/media/ralph-loop/carousel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent with a list rides the only horse on a small carousel. A conductor punches one square on a paper strip per round, labelled 10 passes. At the tenth punch the conductor pulls a lever and the carousel stops, with two lines on the list still open. A person takes the list and sits down to read, labelled read the diff. Tapping the scene plays it again."><figcaption>After 10 passes it stops, finished or not. Then you read.</figcaption></figure>

One burst of heavy work can empty the weekly allowance before the session window resets, says the [error reference](https://code.claude.com/docs/en/errors). Claude Code then blocks requests until the reset. See [Claude usage limits](/blog/claude-usage-limits/).

## Do you need the plugin, or /goal?

No, but both save you a script. Both work inside one session, so passes don't start fresh:

* **[Ralph Loop](https://claude.com/marketplace/plugins/ralph-loop),** in Anthropic's plugin directory, feeds the same prompt back whenever Claude tries to stop. Set `--max-iterations`: the default is unlimited.
* **[`/goal`](https://code.claude.com/docs/en/goal)** is built in. After each turn a small model checks your condition, but only from the conversation: it runs no tests itself. Add "or stop after 20 turns".

## When does a Ralph loop not help?

When no command can say pass or fail. Skip it too for work that needs your judgment at each step, and on a branch other people use. [Overnight AI coding](/blog/overnight-ai-coding-realistic-expectations/) covers which tasks fit, and [loop engineering](/blog/loop-engineering-for-ai-agents/) the theory of stopping.

[Munder Difflin](https://harnessmd.com/download?src=ralph-loop&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

The pages above, plus Anthropic on [worktrees](https://code.claude.com/docs/en/worktrees), [sandboxes](https://code.claude.com/docs/en/sandbox-environments) and the [plugin's README](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-loop), read 27 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/ralph-loop/motion.css"><script defer src="/blog/assets/media/ralph-loop/motion.js"></script>
