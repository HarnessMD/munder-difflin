---
title: "Claude Code Privacy: Saved Rules, .env Files and Leaked Logins"
seoTitle: "Claude Code Privacy: Saved Rules, .env and Leaked Logins"
description: "Claude Code privacy in four checks: update, clean out saved rules, deny .env reads and know your permission mode. Plus what to do if a login leaked."
date: 2026-11-09
updated: 2026-12-31
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude code privacy"
secondaryKeywords: ["claude code secrets", "claude code don't ask again", "claude code email address", "claude code settings.local.json", "claude code deny env file"]
tags: ["Guides", "Claude Code", "Security", "Privacy", "Guardrails"]
faq:
  - q: "Does Claude Code send my email address to websites?"
    a: "A user reported in issue 107757, on 5 Nov 2026, that it did so in the User-Agent header during web searches. Claude Code 2.1.317 added a check, and since 2.1.321 that check refuses such a call without asking. Anthropic's own readme calls it a courtesy, not a boundary, so some calls can still pass. Checked 28 Dec 2026."
  - q: "Where does Claude Code save Don't Ask Again approvals?"
    a: "Usually in .claude/settings.local.json at the root of the git repository, as an allow rule. That covers Bash commands and web fetch domains. A file edit approval lasts until the session ends. Since 2.1.323, a rule that looks like it holds a secret isn't saved either."
  - q: "How do I remove a saved Claude Code permission rule?"
    a: "Run /permissions. It lists every permission rule and the settings file each one comes from, and you can remove a rule there, even while Claude is working."
  - q: "How do I stop Claude Code reading my .env file?"
    a: "Under permissions.deny in ~/.claude/settings.json, add Read(./.env) and Read(./.env.*) for the folder you start in, and Read(~/**/.env) and Read(~/**/.env.*) for every project in your home folder. They cover Claude's file tools and commands it recognizes, such as cat, but can miss a script that opens the file itself. The Bash sandbox narrows that gap, though Anthropic says it isn't a security boundary."
  - q: "What should I do if my Claude login leaked?"
    a: "Revoke it first. On claude.ai, open Settings, then Account, and choose Log out of all devices, which also ends Claude Code sign ins and setup-token tokens. API keys are separate: delete them on the API keys page in the Claude Console. Checked 28 Dec 2026."
---

For Claude Code privacy, do four things today: update Claude Code, clean out the rules saved under `/permissions`, deny reads of your `.env` files, and check which permission mode your sessions start in. If a login or key has already leaked, revoke it first. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-code-privacy-and-secrets&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

This guide is for developers who run Claude Code next to passwords, keys or tokens. Too many prompts? Read [why Claude Code keeps asking for permission](/blog/why-does-claude-code-keep-asking-for-permission/).

## The four checks, in order

1. **Update.** `claude --version` shows yours. The newest release on 28 Dec 2026 is 2.1.358 ([changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)).
2. **Clean out saved rules.** In each repository, open `/permissions`, remove any allow rule with a password, token or key in it, and change that secret.
3. **Deny `.env` reads** with the rules below.
4. **Check your mode.** New terminal sessions now start in auto mode by default.

## Where does "Don't ask again" save your approvals?

Usually in `.claude/settings.local.json` at the root of the git repository. Approvals such as a Bash command or a web fetch domain stay there for future sessions in that repository. A file edit approval lasts until the session ends ([permissions docs](https://code.claude.com/docs/en/permissions)).

Since 2.1.323, from 12 Nov 2026, a rule that "looks like it holds a secret" lasts for the session only and isn't saved. The same goes for any rule if git tracks the file. That's about new approvals, so read the older rules yourself.

<figure class="mg" data-scene="typewriter"><img src="/blog/assets/media/claude-code-privacy-and-secrets/typewriter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A typewriter types the line Bash(npm test *) onto a sheet headed settings.local.json, and the sheet rolls up to show the typed line. Tap the sheet and it rolls back down and the line types again."><figcaption>Yes, and don't ask again saves a Bash rule to .claude/settings.local.json. Claude Code docs, checked 28 Dec 2026.</figcaption></figure>

When Claude Code first writes the file in a git repository, it adds it to your global git excludes if needed ([settings docs](https://code.claude.com/docs/en/settings)). If you made it by hand, add it to `.gitignore`. Run `git ls-files .claude/settings.local.json` at the root: a printed path means git tracks it.

## How do you keep .env files out of reach?

Add `Read` deny rules. This is the deny part of the example in Anthropic's settings docs. Add it to `~/.claude/settings.json`, and keep what is already there:

```json
{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

These two cover the folder you start in. By default, auto mode also reads files outside it without asking. To cover subfolders and every other project in your home folder, add `Read(~/**/.env)` and `Read(~/**/.env.*)`. The rules cover Claude's file tools, edits included, and file commands it recognizes in Bash, such as `cat`. They can miss `grep -r pattern .`, which never names the file, or a Python or Node script that opens it. A `.claudeignore` file "has no effect", so move its entries into `Read` deny rules.

<figure class="mg" data-scene="strainer"><img src="/blog/assets/media/claude-code-privacy-and-secrets/strainer.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Small file cards pour into a kitchen strainer; cards named notes and README pass through, while the card named .env stays in the mesh under the words Read(./.env) denied. Tap the strainer and it shakes, and the .env card still stays."><figcaption>A Read deny rule such as Read(./.env) blocks Claude's file tools and recognized commands like cat. Claude Code docs, checked 28 Dec 2026.</figcaption></figure>

For those gaps, turn on the Bash sandbox, off by default, with `/sandbox` in each project (macOS, Linux and WSL2). It can apply your `Read` deny rules to Claude's shell commands and the programs they start. Pick strict sandbox mode too, or Claude can ask to rerun a command outside it, and auto mode can approve that. The [sandbox docs](https://code.claude.com/docs/en/sandboxing) say it "isn't a security boundary". Local MCP servers run outside it, and `Read` rules don't cover files they open. For a harder limit, use a container or VM.

## Which permission mode do new sessions start in?

Auto mode, for terminal and VS Code sessions on Claude Code 2.1.283 or later, unless a flag or setting says otherwise. If auto mode isn't available to the session, it starts in Manual, and so does `claude -p` ([permission modes docs](https://code.claude.com/docs/en/permission-modes)). The six modes:

* `default` (Manual): asks before most edits, shell commands and network requests.
* `acceptEdits`: accepts file edits and common file commands in your working directories.
* `plan`: explores first, but shell commands can change files.
* `auto`: a classifier model reviews actions instead of you.
* `dontAsk`: denies almost everything that would prompt.
* `bypassPermissions`: skips nearly all prompts; only for isolated containers and VMs.

By default, auto mode allows "Reading `.env` and sending credentials to their matching API". Manual doesn't ask before reads inside your working directories either. Deny rules block in every mode. For a repository with secrets nearby, our view is Manual: set `permissions.defaultMode` to `default` in `~/.claude/settings.json`, which a project's own settings can outrank, or press Shift+Tab.

## Does GitHub catch a leaked Claude login?

Sometimes. Since 26 Dec 2026, its secret scanning also finds Anthropic OAuth access tokens, refresh tokens and client secrets ([changelog](https://blog.github.com/changelog/2026-12-26-secret-scanning-adds-anthropic-and-baseten-detectors/)). That's free for public repositories; private and internal ones owned by an organization need GitHub Secret Protection. Where push protection is on, it blocks a push with one of them. On GitHub.com that's the default for your own pushes to public repositories, but you can bypass it ([docs](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)).

**If a login got out, revoke it first.** An alert or a deleted commit doesn't replace that. On claude.ai, "Log out of all devices" under Settings > Account signs you out everywhere and ends `setup-token` tokens ([Anthropic](https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions)). Delete API keys separately, [in the Claude Console](https://support.claude.com/en/articles/8384961-what-should-i-do-if-i-suspect-my-api-key-has-been-compromised).

[Lacuna](https://github.com/leverage-computer/lacuna), an Apache 2.0 tool by the team at Leverage, has a plugin for Claude Code 2.1.336 or later that, its readme says, checks prompts, file reads and shell output on your computer before they reach the AI provider. Its first release is from 23 Dec 2026, so read its code first.

## Does Claude Code still send your email address to websites?

It can. There is now a check against it, but not a complete one. In [issue 107757](https://github.com/anthropics/claude-code/issues/107757), opened 5 Nov 2026 and still open on 28 Dec, a user said Claude Code put their address in the `User-Agent` header during web searches. The check came in 2.1.317 and asked first. Since 2.1.321 it refuses without asking, at first only shell commands that hold the address and name a `User-Agent`. Later releases added scripts, web fetches, MCP calls and your git email.

<figure class="mg" data-scene="postcard"><img src="/blog/assets/media/claude-code-privacy-and-secrets/postcard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A postcard slides across a desk toward a slot and stops when a card pops up reading Send your email address? with two buttons, Allow and Deny. Tap Deny and the postcard slides back to the desk."><figcaption>The check as it began in 2.1.317, 3 Nov 2026: it asked first. Since 2.1.321 it refuses without asking. Changelog, checked 28 Dec 2026.</figcaption></figure>

It's a built-in mod, `cc-plugin-privacy`. On 6 Nov, someone who says they work on Claude Code [wrote on Hacker News](https://news.ycombinator.com/item?id=50388176) that the next release would stop giving Claude the address. The mod's [readme](https://github.com/anthropics/claude-code/tree/main/mods/privacy) still says the context hands it over, and calls the mod "a courtesy against a well-meaning model, not a boundary". Our view: leave it on.

## Where to read next

See [does Claude train on your data](/blog/does-claude-train-on-your-data/), [security for AI coding agents](/blog/security-for-ai-coding-agents/), [agent security and sandboxing](/blog/agent-security-and-sandboxing/) and our [guides](/blog/topics/guides/).

[Munder Difflin](https://harnessmd.com/download?src=claude-code-privacy-and-secrets&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. By default it starts Claude Code agents in `bypassPermissions`. Before you add agents near secrets, switch Autonomy to ask-first under Settings, Autonomy & Budgets. They then use Claude Code's own starting mode, which can be auto, so set Manual as above too.

## Sources

The pages of Anthropic, GitHub and Lacuna linked above, read 28 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/claude-code-privacy-and-secrets/motion.css"><script defer src="/blog/assets/media/claude-code-privacy-and-secrets/motion.js"></script>
