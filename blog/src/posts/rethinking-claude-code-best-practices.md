---
title: "Rethinking Claude Code Best Practices: What Changed and How to Set It Up"
seoTitle: "Rethinking Claude Code Best Practices, Explained"
description: "Anthropic's new Claude Code best practices move from the prompt to your setup. What each part means, and how to set it up in Munder Difflin."
date: 2026-12-20
checked: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "rethinking claude code best practices"
secondaryKeywords: ["claude code auto mode", "claude code deny rules", "claude code stop hook", "long running claude code sessions", "claude code sandbox", "review.md claude code"]
tags: ["Guides", "Claude Code", "Security"]
author: { name: Chaitanya Giri, initials: CG }
hosts: [michael, jim, kevin, dwight, oscar, jim, michael, pam, oscar]
feature: team
takeaways:
  - title: "Shorter instructions"
    text: "Newer models read intent well. Cut the all caps rules and the folder tours, and turn hard rules into deny rules, hooks or CI."
    source: "Part 1, Steering"
  - title: "Rules that hold"
    text: "Deny rules hold in every permission mode. With the sandbox on, they also hold for what a command starts."
    source: "Part 2, Approving"
  - title: "Checks, not trust"
    text: "Tests written first, a Stop hook that sends Claude back, the same CI on every PR and a fresh reviewer."
    source: "Part 3, Checking"
faq:
  - q: "What is the main idea of Rethinking Claude Code best practices?"
    a: "That good practice has moved from how you prompt to how you set up the environment. Long sessions run without you watching, so the model, Claude Code itself or the environment has to do the steering, approving, saying no and checking you used to do by hand."
  - q: "Does Munder Difflin use Claude Code's auto mode?"
    a: "Not by default. The Autonomous setting starts Claude Code agents with bypassPermissions, which runs no classifier. To use auto mode for one agent, pick its model first, then change bypassPermissions to auto in its Command when you add it. Munder Difflin keeps a permission flag you type."
  - q: "Do deny rules work in bypassPermissions mode?"
    a: "Yes. Anthropic's permission modes page says deny rules block in every mode, including bypassPermissions. Allow rules have no effect there."
  - q: "Do my repo's deny rules and hooks apply to Munder Difflin agents?"
    a: "Yes, for agents on your computer whose folder is the repo root. Claude Code loads the repo's `.claude/settings.json` from there, and Munder Difflin adds its own settings in a separate file. Commit the file so worktrees get it."
  - q: "What exit code should a Claude Code Stop hook use when checks fail?"
    a: "Exit 2, with the failure on stderr. Claude then keeps working. Exit 0 lets Claude stop, and any other code is treated as a broken hook, so Claude just finishes."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Anthropic now says Claude Code best practice lives in your setup, not your prompt: short instructions, auto mode, deny rules, a sandbox, checks Claude must pass, CI with a fresh reviewer, and one session that starts the others. Munder Difflin can do each part. Look at its Autonomy setting first, because by default it skips auto mode's classifier.</p></div>

**Rethinking Claude Code best practices** is a playbook by Lydia Hallie on the [claude.dev blog](https://claude.dev/blog/rethinking-claude-code-best-practices/), published 16 Dec 2026. Its one line summary: "Our best practices moved from the prompt to your setup." Sessions now run for hours, so you can't approve every step, and something else has to.

This page explains its four parts, then shows how to do each in <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="intro">Munder Difflin</a>, which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and our [Claude Code best practices](/blog/claude-code-best-practices/) page covers the basics.

## What does "Rethinking Claude Code best practices" say?

**That every job you did in the loop now has a new owner.** You used to steer, approve, say no, check and start every session. Hallie splits the fix into steering, approving, checking and orchestrating.

<figure class="mg" data-scene="loop"><img src="/blog/assets/media/rethinking-claude-code-best-practices/loop.png" width="1600" height="1160" loading="lazy" decoding="async" alt="Five jobs, steer, approve, say no, check and start sessions. Before, every line runs to one yellow box marked You. After, each goes to its own owner: the model, auto mode, deny rules and the sandbox, tests and CI, a main session."><figcaption>The article's closing table, drawn: the same five jobs, with new owners.</figcaption></figure>

## How do you steer a long session without shouting?

**Write less, and say why.** Newer models apply IMPORTANT and NEVER too widely, so a line like "IMPORTANT: always use the auth helper" can send Claude off track. Run `/doctor prompt-audit` to find what your model no longer needs. Keep what Claude can't see in the code, such as the test command. A rule that must never break should become a deny rule, a hook or a CI check.

**In Munder Difflin:** agents read the repo's own `CLAUDE.md`, and the app never writes one. Run the audit once at the repo root and every agent gets the shorter file. Keep each agent's **Description** to its job, and use **Goal**, sent at the start of every session, for what done looks like. See [CLAUDE.md best practices](/blog/claude-md-best-practices/) for what to keep.

## Who approves commands while you're away?

**Auto mode, which uses a second model as a classifier.** It has been Claude Code's default since August. It lets safe commands run and blocks things like a force push or `git reset --hard` you didn't ask for. After three blocks in a row, or twenty in total, it asks you. In a study Anthropic published in August 2026, about 14% of 1,053 paid testers caught a planted dangerous command, while auto mode blocked 89%. Hallie also warns that old allow rules skip it: `Bash(git push *)` matches `git push --force` too.

<figure class="mg" data-scene="layers"><img src="/blog/assets/media/rethinking-claude-code-best-practices/layers.png" width="1600" height="860" loading="lazy" decoding="async" alt="Three commands pass three layers: deny rules, the classifier and the sandbox. git reset --hard is stopped by a deny rule, git push --force by the classifier in auto mode, and npm test runs while a deny rule and the sandbox keep a dependency away from .env."><figcaption>Pick a mode. In Autonomous the classifier is skipped and the force push runs. The sandbox keeps .env shut only with a deny rule for it.</figcaption></figure>

**In Munder Difflin:** open **Settings, Autonomy & Budgets, Autonomy**. **Autonomous** starts Claude Code agents with `--permission-mode bypassPermissions`, which runs no classifier. Deny rules still block. To use auto mode for one agent, pick its model in the Add Agent dialog first, then change `bypassPermissions` to `auto` in its **Command**. Munder Difflin keeps a permission flag you type. If the classifier blocks three times in a row, that agent waits for you in its terminal.

## What should never run, whatever the mode?

**Anything you can't take back.** Hallie asks one question: "if Claude gets this wrong once, can you take it back?" Wrong code can be reverted. A secret read into a transcript or wiped uncommitted work can't, so those get deny rules in `.claude/settings.json` at the repo root. Deny rules are checked before the classifier and block in every mode, bypass included.

A deny rule only sees the command text, so `npm test` passes even if a dependency it runs opens `.env`. The sandbox closes that gap: with it on, the operating system applies your Read rules to everything the command starts. It catches mistakes but isn't a security boundary.

**In Munder Difflin:**

<ol class="steps">
<li><strong>Commit deny rules in the repo.</strong> Agents whose folder is the repo root load its <code>.claude/settings.json</code>, and a worktree only sees what is committed. Munder Difflin adds its own settings in a separate file and never edits yours.</li>
<li><strong>Keep the sandbox strict.</strong> Munder Difflin turns it on for each agent's shell commands, with writes limited to the project, its git data, the agent's folder and the office's shared folder. Bypass mode lets Claude retry a blocked command outside it, so add <code>"sandbox": {"allowUnsandboxedCommands": false}</code> to <code>~/.claude/settings.json</code>, then try your usual commands. On Linux, install bubblewrap and socat. Windows runs without it.</li>
<li><strong>Read a cloned repo's <code>.claude</code> folder first.</strong> The app trusts each agent's folder, so its hooks run without Claude Code's trust question.</li>
<li><strong>Move keys out of the environment.</strong> Save them under <strong>Integrations, Keys and secrets</strong>. Every agent can read them, but only by name, each read is logged, and <code>md-secret run NAME -- command</code> never prints the key.</li>
</ol>

A starting set of rules, which match command text only, so other spellings get through:

```json
{ "permissions": { "deny": [
  "Read(.env)", "Bash(git * --hard*)", "Bash(git clean *)",
  "Bash(git push --force*)", "Bash(gh pr merge *)"
] } }
```

For runs with the lid shut, our [Cloud Office](/blog/munder-difflin-cloud-office/) on Max plays the part of the article's cloud sessions.

## How do you know the work is right?

**Give Claude checks that pass or fail, and make it run them.** The same prompt can end three ways that all look fine. So Hallie has Claude write acceptance tests first, which you review before any code changes, and keep a `verify` skill for running the app like a user. Then a Stop hook runs `scripts/check.sh` each time Claude wants to stop.

<figure class="mg" data-scene="stop"><img src="/blog/assets/media/rethinking-claude-code-best-practices/stop.png" width="1600" height="880" loading="lazy" decoding="async" alt="A run reaches a Stop hook and two tests fail. With exit 2 the output goes back to Claude, the second try passes and the run reaches a green done flag. With exit 1 the run finishes anyway with tests still failing."><figcaption>Exit 2 sends Claude back. Any code but 0 or 2 counts as a broken hook.</figcaption></figure>

Exit 0 lets Claude stop, and exit 2 sends stderr back. Hooks run outside the sandbox, so Hallie's script only runs in cloud sessions, gives up after three tries, and deny rules keep Claude from editing the tests or the hook.

**In Munder Difflin:** give the tests their own card: "write the acceptance tests, show me which fail, then stop." Commit the `verify` skill at `.claude/skills/verify/SKILL.md`. Put "you're done when `bash scripts/check.sh` passes; run it and show the output" in each agent's Goal. Agents then run it inside the sandbox, and CI does the hard check. Token caps and the circuit breaker in Autonomy & Budgets limit what a stuck loop spends. See [Claude Code hooks explained](/blog/claude-code-hooks-explained/) for the events.

## Who reviews the pull requests?

**CI catches what you wrote a check for, and a fresh Claude reviews the rest.** Run the same CI on every PR, list the files that decide what passes in CODEOWNERS, and require the job, a code owner review and resolved threads. Let a reviewer that didn't write the code go first, guided by a short `REVIEW.md` that caps nits at five. Without that cap, one of Anthropic's own PRs went through more than fifty rounds of review and fixes overnight.

<figure class="mg" data-scene="review"><img src="/blog/assets/media/rethinking-claude-code-best-practices/review.png" width="1600" height="820" loading="lazy" decoding="async" alt="A pull request moves through three boxes: a fresh reviewer finds a bug in auth.ts, the agent that wrote it fixes it, and branch rules check CI, a code owner and resolved threads before it is stamped merged."><figcaption>Three jobs, three owners. Tap the picture to replay it.</figcaption></figure>

**In Munder Difflin:** hire the PR reviewer, Jim, from the [agent gallery](/blog/how-to-hire-from-the-agent-gallery/), pick a current model, and add "follow `REVIEW.md` on the default branch" to Jim's Goal. On Pro, a GitHub [webhook](/blog/munder-difflin-webhooks/) for new pull requests can start the review: pick Jim as the agent who answers it, or it goes to the orchestrator. Jim posts comments, so ask Michael to send the findings back to the agent that wrote the change. GitHub's branch rules decide the merge.

## Can one session start the others?

**Yes, and then you talk to one session instead of eight.** Hallie describes Claude Code Projects, where a coordinator splits your request into threads and tracks what comes back. You write once how work gets done, then only say what needs to happen. Cloud threads don't load the repo's deny rules or hooks, so CI and review catch the rest.

**In Munder Difflin:** Michael, the orchestrator, is the coordinator. Tell Michael the outcome and what done means, as in our [orchestrator briefing guide](/blog/how-to-talk-to-your-orchestrator/). Michael puts each piece on the board with one owner, and temps take single jobs in their own worktree. Agents on your computer run inside your repo, so its deny rules and hooks do apply. Schedules and webhooks start work without a first message.

## How do you set this up in Munder Difflin?

<ol class="steps">
<li><strong>Choose the mode.</strong> Auto mode per agent, or Autonomous with a strict sandbox.</li>
<li><strong>Commit the rules.</strong> A short <code>CLAUDE.md</code> and deny rules at the repo root.</li>
<li><strong>Add the checks.</strong> Acceptance tests, <code>verify</code>, <code>scripts/check.sh</code> and CI.</li>
<li><strong>Hire a reviewer and brief Michael.</strong> Then hand over bigger tasks.</li>
</ol>

Hallie ends with a habit worth keeping: "see where your sessions still get stuck or need you." That is the next job to hand over. Ready to try it: <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/), Lydia Hallie, claude.dev blog, 16 Dec 2026, read 19 Dec 2026
- [Choose a permission mode](https://code.claude.com/docs/en/permission-modes), Claude Code docs, read 19 Dec 2026
- [Munder Difflin source on GitHub](https://github.com/HarnessMD/munder-difflin), main branch, read 19 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/rethinking-claude-code-best-practices/motion.css"><script defer src="/blog/assets/media/rethinking-claude-code-best-practices/motion.js"></script>
