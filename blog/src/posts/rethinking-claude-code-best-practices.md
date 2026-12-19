---
title: "Rethinking Claude Code Best Practices, Explained (and Set Up in Munder Difflin)"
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
    text: "Deny rules hold in every permission mode, and the sandbox enforces limits at the operating system level."
    source: "Part 2, Approving"
  - title: "Checks, not trust"
    text: "Tests written first, a Stop hook that sends Claude back, the same CI on every PR and a fresh reviewer."
    source: "Part 3, Checking"
faq:
  - q: "What is the main idea of Rethinking Claude Code best practices?"
    a: "That good practice has moved from how you prompt to how you set up the environment. Long sessions run without you watching, so the model, Claude Code itself or the environment has to do the steering, approving, saying no and checking you used to do by hand."
  - q: "Does Munder Difflin use Claude Code's auto mode?"
    a: "Not by default. The Autonomous setting starts Claude Code agents with bypassPermissions plus the sandbox for shell commands. To get auto mode's classifier for one agent, type claude --permission-mode auto as its Command when you add it. Munder Difflin keeps a permission flag you type."
  - q: "Do deny rules work in bypassPermissions mode?"
    a: "Yes. Anthropic's permission modes page says deny rules block in every mode, including bypassPermissions. Allow rules have no effect there."
  - q: "Do my repo's deny rules and hooks apply to Munder Difflin agents?"
    a: "Yes, for agents on your computer. They work in your project folder or in a worktree of it, so Claude Code loads the repo's .claude/settings.json. Munder Difflin adds its own settings in a separate file and never edits yours. Commit the file so worktrees get it."
  - q: "What exit code should a Claude Code Stop hook use when checks fail?"
    a: "Exit 2, with the failure on stderr. Claude then keeps working. Exit 0 lets Claude stop, and any other code is treated as a broken hook, so Claude just finishes."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Anthropic's article says Claude Code best practice now lives in your setup, not your prompt: short instructions, auto mode, deny rules, a sandbox, checks Claude has to pass, CI with a fresh reviewer, and one session that starts the others. Munder Difflin can do each part. The one switch to look at first is Autonomy, because by default it skips auto mode's classifier.</p></div>

**Rethinking Claude Code best practices** is a long playbook by Lydia Hallie on the [claude.dev blog](https://claude.dev/blog/rethinking-claude-code-best-practices/), published 16 Dec 2026. Her one line summary: "Our best practices moved from the prompt to your setup." Sessions now run for hours, so you can't approve every step. Something else has to.

This page explains each of its four parts in plain words, then shows how to do it in <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="intro">Munder Difflin</a>, which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## What does "Rethinking Claude Code best practices" say?

**That every job you used to do in the loop now has a new owner.** Earlier this year you steered each session, approved most tool calls, said no to risky ones, read every change and started every session yourself. With many long sessions at once, that stops working. Hallie splits the fix into steering, approving, checking and orchestrating, and ends with a table of who does each job now.

<figure class="mg" data-scene="loop"><img src="/blog/assets/media/rethinking-claude-code-best-practices/loop.png" width="1600" height="1160" loading="lazy" decoding="async" alt="Five jobs, steer, approve, say no, check and start sessions. Before, every line runs to one yellow box marked You. After, each goes to its own owner: the model, auto mode, deny rules and the sandbox, tests and CI, a main session."><figcaption>The article's closing table, drawn: the same five jobs, with new owners.</figcaption></figure>

The rest of the article is about making each new owner trustworthy. It also has a long prompt at the end that audits a repo and sets the whole thing up with you.

## How do you steer a long session without shouting?

**Write less, and write why.** Newer models apply IMPORTANT and NEVER too widely, so an old line like "IMPORTANT: always use the auth helper" can send Claude off track. Hallie suggests running `/doctor prompt-audit`, which checks your `CLAUDE.md` and skills against the model you use and proposes cuts. Keep what Claude can't see in the code, such as the exact test command. A rule that must never break should become a deny rule, a hook or a CI check.

**In Munder Difflin:** your agents read the repo's own `CLAUDE.md`, and the app never writes one. So run the audit once in Claude Code at the repo root, and every agent gets the shorter file. Keep each agent's **Description** to its job. Use **Goal**, which is sent at the start of every session, for what done looks like. Lasting rules go under Rules in the agent's `memory.md`, each with a reason. Our [CLAUDE.md best practices](/blog/claude-md-best-practices/) page has more on what to keep.

## Who approves commands while you're away?

**Auto mode does, with a second model as a classifier.** Since August it is Claude Code's default mode. It lets safe commands run and blocks things like a force push or `git reset --hard` you didn't ask for. If it blocks three times in a row, or twenty in total, it asks you. In an Anthropic study of 1,053 paid testers, about 14% of people caught a planted dangerous command, while auto mode blocked 89%. Hallie notes the commands were planted, so this says who catches one, not how often one comes up.

She also warns that old allow rules can skip the classifier. `Bash(git push *)` matches `git push --force` too, so clear them out with `/permissions`.

<figure class="mg" data-scene="layers"><img src="/blog/assets/media/rethinking-claude-code-best-practices/layers.png" width="1600" height="860" loading="lazy" decoding="async" alt="Three commands pass three layers: deny rules, the classifier and the sandbox. git reset --hard is stopped by a deny rule, git push --force by the classifier in auto mode, and npm test runs while the sandbox keeps a dependency away from .env."><figcaption>Pick a mode: in Autonomous the classifier layer is skipped, and the force push runs.</figcaption></figure>

**In Munder Difflin:** check **Settings, Autonomy & Budgets, Autonomy** first. **Autonomous** starts Claude Code agents with `--permission-mode bypassPermissions`, not auto mode. That mode doesn't run the classifier. Deny rules and the sandbox still hold, which is why the next section matters more for our users than for anyone. To use auto mode for one agent, type this as its **Command** in the Add Agent dialog:

```bash
claude --permission-mode auto
```

Munder Difflin keeps a permission flag you type and doesn't add its own. If the classifier blocks three times in a row, that agent waits for you in its terminal.

## What should never run, whatever the mode?

**Anything you can't take back.** Hallie's test is one question: "if Claude gets this wrong once, can you take it back?" Wrong code can be reverted. Reading a secret into a transcript or wiping uncommitted work can't, so those get deny rules in `.claude/settings.json` at the repo root. Deny rules are checked before the classifier and, per Anthropic's docs, block in every mode, bypass included.

Deny rules only see the command text. `npm test` looks harmless, but a dependency it runs can still open `.env`. That's what the sandbox is for: the operating system limits the files and hosts everything the command starts can reach. It catches mistakes but isn't a security boundary, and a cloned repo's own settings can loosen it, so read them first.

**In Munder Difflin:**

<ol class="steps">
<li><strong>Put your deny rules in the repo.</strong> Agents on your computer work in your project folder, so Claude Code loads its <code>.claude/settings.json</code>. Munder Difflin adds its own settings in a separate file and never edits yours.</li>
<li><strong>Commit them.</strong> An agent with Git isolation works in a worktree cut from your branch, so it only sees what is committed.</li>
<li><strong>Keep the sandbox.</strong> Munder Difflin already turns it on for each agent's shell commands, with writes limited to the project and the agent's own folders. On Linux, install bubblewrap and socat. Windows runs without it.</li>
<li><strong>Move keys out of the environment.</strong> Agents start with the app's environment. Save keys under <strong>Integrations, Keys and secrets</strong> instead: agents ask for one by name when they need it, and every read is logged.</li>
</ol>

For runs with the lid shut, the article uses Anthropic's cloud sessions. Our version is the [Cloud Office](/blog/munder-difflin-cloud-office/) on Max: push your branch, then use **Run in, Cloud Office** on the agent. Keys don't move with it.

## How do you know the work is right?

**Give Claude checks that pass or fail, and make it run them.** The same prompt can end three ways that all look fine. So Hallie asks Claude to write acceptance tests first, which you review before any code changes, and to keep a `verify` skill for running the app like a user. Then a Stop hook runs `scripts/check.sh` each time Claude wants to stop.

<figure class="mg" data-scene="stop"><img src="/blog/assets/media/rethinking-claude-code-best-practices/stop.png" width="1600" height="880" loading="lazy" decoding="async" alt="A run reaches a Stop hook and two tests fail. With exit 2 the output goes back to Claude, the second try passes and the run reaches a green done flag. With exit 1 the run finishes anyway with tests still failing."><figcaption>The exit code decides: 2 sends Claude back, anything but 0 or 2 counts as a broken hook.</figcaption></figure>

Exit 0 lets Claude stop. Exit 2 sends stderr back and Claude keeps working. Any other code reads as a broken hook, so Claude just finishes. Her script gives up after three tries so a check that can never pass doesn't run forever, and deny rules protect the tests and the hook from edits.

**In Munder Difflin:** hand the first step to an agent as its own card: "write the acceptance tests, show me which fail, then stop." Commit the `verify` skill at `.claude/skills/verify/SKILL.md` and the hook in the repo's settings. Agents pick up both, next to the app's own Stop hook. Hooks run outside the sandbox, so the article's script only runs in a cloud session. On your computer, swap its first check for `[ -n "$AGENT_ID" ]`, which Munder Difflin sets for every agent, and give the tests fake keys. Token caps and the circuit breaker in Autonomy & Budgets limit what a stuck loop can spend. Our [hooks explainer](/blog/claude-code-hooks-explained/) covers the events.

## Who reviews the pull requests?

**CI catches what you wrote a check for, and a fresh Claude reviews the rest.** Run the same CI on every PR, list the files that decide what passes in CODEOWNERS, and require the job, a code owner review and resolved threads in your branch rules. Then let a reviewer that didn't write the code go first, guided by a short `REVIEW.md` that caps nits at five. Without that cap, one of Anthropic's own PRs went through more than fifty rounds of review and fixes overnight.

<figure class="mg" data-scene="review"><img src="/blog/assets/media/rethinking-claude-code-best-practices/review.png" width="1600" height="820" loading="lazy" decoding="async" alt="A pull request moves through three boxes: a fresh reviewer finds a bug in auth.ts, the agent that wrote it fixes it, and branch rules check CI, a code owner and resolved threads before it is stamped merged."><figcaption>Three jobs, three owners. Tap the picture to replay it.</figcaption></figure>

**In Munder Difflin:** hire the PR reviewer, Jim, from the [agent gallery](/blog/how-to-hire-from-the-agent-gallery/), and add "follow REVIEW.md on the default branch" to his Goal. A GitHub [webhook](/blog/munder-difflin-webhooks/) on new pull requests starts him. The agent that wrote the change fixes his findings, and GitHub's branch rules decide the merge. Dwight, the QA hire, and Creed, the security hire, cover tests and attacks the same way.

## Can one session start the others?

**Yes, and then you talk to one session instead of eight.** Hallie describes Claude Code Projects, where a coordinator splits your request into threads and keeps track of what comes back. You write once how work gets done here, and after that you only say what needs to happen. Her warning: cloud threads don't load the repo's deny rules or hooks, so CI and review have to catch the rest.

**In Munder Difflin:** Michael, the orchestrator, is the coordinator. Tell him the outcome and what done means, as in our [orchestrator briefing guide](/blog/how-to-talk-to-your-orchestrator/). He puts each piece on the board with one owner, and temps take single jobs in their own worktree. Because agents on your computer run inside your repo, its deny rules and hooks do apply to them. Schedules and webhooks start work without a first message, like the article's scheduled tasks.

## How do you set this up in Munder Difflin?

**Work through it in this order, riskiest first:**

<ol class="steps">
<li><strong>Read the Autonomy setting.</strong> Choose auto mode per agent with its Command, or keep Autonomous and lean on the steps below.</li>
<li><strong>Trim <code>CLAUDE.md</code>.</strong> Run <code>/doctor prompt-audit</code> at the repo root and give each rule a reason.</li>
<li><strong>Commit deny rules.</strong> Secrets, history rewrites, merges, publishing and deploys.</li>
<li><strong>Move keys.</strong> Use Keys and secrets, not the environment.</li>
<li><strong>Add the checks.</strong> Acceptance tests, a <code>verify</code> skill and <code>scripts/check.sh</code> with a Stop hook that exits 2.</li>
<li><strong>Protect the branch.</strong> Same CI on every PR, CODEOWNERS, required reviews.</li>
<li><strong>Hire a reviewer.</strong> Jim from the gallery, started by a pull request webhook.</li>
<li><strong>Brief Michael.</strong> Say what done means, then hand over bigger tasks.</li>
</ol>

Hallie's last advice is the right habit: "see where your sessions still get stuck or need you." That is the next job to hand over. If you are new to the tool, our earlier [Claude Code best practices](/blog/claude-code-best-practices/) page covers the basics. Ready to try it: <a href="https://harnessmd.com/download" data-event="download_clicked" data-placement="end">get Munder Difflin</a>.

## Sources

- [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/), Lydia Hallie, claude.dev blog, 16 Dec 2026, read 19 Dec 2026
- [Choose a permission mode](https://code.claude.com/docs/en/permission-modes), Claude Code docs, read 19 Dec 2026
- [Munder Difflin source on GitHub](https://github.com/HarnessMD/munder-difflin), main branch, read 19 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/rethinking-claude-code-best-practices/motion.css"><script defer src="/blog/assets/media/rethinking-claude-code-best-practices/motion.js"></script>
