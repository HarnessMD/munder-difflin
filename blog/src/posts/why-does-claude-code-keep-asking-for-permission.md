---
title: "Why Does Claude Code Keep Asking for Permission?"
seoTitle: "Claude Code Keeps Asking for Permission? Fixes, Safest First"
description: "Claude Code keeps asking because Manual mode gates edits, shell commands and web requests. The fixes, safest first: modes, allow rules, sandboxing, then bypass."
date: 2026-09-14
updated: 2026-12-29
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "why does claude code keep asking for permission"
secondaryKeywords: ["how to stop claude code asking for permission", "claude code allow all permissions", "claude code settings.json permissions", "claude code dangerously skip permissions", "claude code auto accept edits", "claude code keeps asking for permission vscode"]
tags: ["Guides", "Claude Code", "Security", "Guardrails", "Human-in-the-Loop"]
faq:
  - q: "Why does Claude Code keep asking for permission in VS Code?"
    a: "The VS Code extension chooses its starting mode from its own list: the claudeCode.initialPermissionMode setting first, then the mode you last picked from the mode indicator, then your user or managed settings and your plan's default. It never reads a project's .claude/settings.json for the starting mode, so a defaultMode set there does nothing in the extension. Click the mode indicator at the bottom of the prompt box to switch."
  - q: "How do I make Claude Code allow all commands?"
    a: "Start it with --dangerously-skip-permissions, which is the same as --permission-mode bypassPermissions. Claude Code's docs say to use it only in isolated containers or VMs without internet access. It skips prompts for edits, shell commands and writes to protected paths such as .git. On your own machine, auto mode or the Bash sandbox cuts prompts with a safety layer still in place."
  - q: "Where do Claude Code permission rules go in settings.json?"
    a: "Under a permissions key, as allow, ask and deny lists. Personal rules for every project go in ~/.claude/settings.json, team rules in the project's .claude/settings.json, and your own rules for one project in .claude/settings.local.json. Run /permissions to see every rule and the file it came from."
  - q: "Does auto mode still ask for permission?"
    a: "Sometimes. Explicit ask rules still force a prompt, and if the classifier blocks actions 3 times in a row or 20 times in a session, auto mode pauses and Claude Code prompts again until you approve an action. Auto mode also needs a supported model, and an administrator can turn it off."
  - q: "Does Munder Difflin stop Claude Code agents asking for permission?"
    a: "Yes, by default. Its Auto Mode is on and starts each Claude Code agent with --permission-mode bypassPermissions, which is Claude Code's bypass mode, not its classifier based auto mode. Switch Autonomy to ask-first under Settings, Autonomy & Budgets, and agents you add after that start with no permission flag, so Claude Code uses its own starting mode, which can be auto."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Claude Code asks because the session is in <strong>Manual</strong> mode, or because a saved rule doesn't match the exact command. Fix it in order of safety: check the mode with <code>Shift+Tab</code>, add narrow allow rules, turn on the Bash sandbox with <code>/sandbox</code>, and save <code>--dangerously-skip-permissions</code> for a container.</p></div>

Claude Code keeps asking for permission because the session is in Manual mode, which stops before file edits, most shell commands and web requests, or because your saved rule doesn't match the command Claude actually wrote. Stop it by switching modes with Shift+Tab, adding narrow allow rules, turning on the Bash sandbox, and bypassing checks only inside a container.

Worried about a secret saved in a rule? See [Claude Code privacy and secrets](/blog/claude-code-privacy-and-secrets/).

Run four sessions and you have four queues of approvals: see [managing multiple Claude Code sessions](/blog/manage-multiple-claude-code-sessions/). The Claude Code facts below come from its docs, checked on 14 Sep 2026 against 2.1.270; starting modes, bypass mode and sandboxing were checked again on 28 Dec 2026.

You can tune these rules by hand, or use [Munder Difflin](https://harnessmd.com/download), a free and open source desktop app that runs a team of AI agents for all kinds of knowledge work. Its Auto Mode is on by default and starts every Claude Code agent with `--permission-mode bypassPermissions`, so agents stop asking. That is the bypass mode Claude Code's docs keep for containers and VMs, not its classifier based auto mode. It also turns on Claude Code's Bash sandbox per agent (macOS, and Linux with bubblewrap and socat), but that covers shell commands only, a blocked command can be retried outside it, and file edits and MCP tools run outside it without a prompt. Deny rules in your `~/.claude/settings.json` still block. On your main machine, switch Autonomy to ask-first under Settings, Autonomy & Budgets; agents you add after that start with no permission flag, so Claude Code uses its own starting mode, which can be auto. To approve most edits and commands yourself, put `--permission-mode default` in the agent's Command field. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and [Rethinking Claude Code best practices, explained](/blog/rethinking-claude-code-best-practices/) shows how to give one agent auto mode.

## What does Manual mode ask about?

In Manual mode it asks before file edits, shell commands outside a short read-only list, web fetches and web searches. Reads inside your working directory run freely, and so do commands like `ls`, `cat`, `grep` and read-only `git` ([Configure permissions](https://code.claude.com/docs/en/permissions)). One reason prompts repeat: "Yes, and don't ask again" on a Bash command saves a rule to `.claude/settings.local.json` at the repository root, but a file edit approval lasts only until the session ends. Start a new session and the edit prompts come back.

## Which permission mode are you in, and how do you switch?

Check the status bar, then press Shift+Tab to cycle. Manual (config value `default`) prompts for edits and commands; `acceptEdits` approves file edits and common file commands such as `mkdir`, `mv`, `cp`, `rm` and `sed` in your working directory; `plan` usually holds edits until you approve, though shell commands can change files ([plan mode in practice](/blog/how-to-use-claude-code-plan-mode/)); `auto` hands approvals to a classifier; `dontAsk` denies anything that would prompt; `bypassPermissions` skips most checks. On Claude Code 2.1.283 or later, terminal and VS Code sessions start in `auto` by default, or in Manual if auto mode is unavailable. `claude -p` starts in Manual too ([Choose a permission mode](https://code.claude.com/docs/en/permission-modes), read 28 Dec 2026). Pass `--permission-mode` for one session, or set `permissions.defaultMode` in a settings file. A project's `.claude/settings.json` can't set `auto` or `bypassPermissions`.

{% img "note-1" %}

## How do you stop Claude Code asking for the same command?

Add a narrow allow rule, from `/permissions` or in a settings file. Rules live in `~/.claude/settings.json` (you, every project), `.claude/settings.json` (committed, the whole team), `.claude/settings.local.json` (you, this project) or managed settings from your organization. This docs example runs lint and tests unasked and blocks reads of the current folder's `.env` files ([Settings files and precedence](https://code.claude.com/docs/en/settings), checked 14 Sep 2026):

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Bash(npm run test *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

Rules are checked deny first, then ask, then allow, so a matching deny always wins. `Bash(npm run test *)` covers `npm run test` with or without arguments, and `Bash(npm run test:*)` is an equivalent spelling, while `Bash(npm run lint)` matches only that exact command. Claude Code reloads permission edits in a running session, so you don't need a restart. One catch: allow rules in a committed `.claude/settings.json` apply only after you accept that folder's workspace trust dialog.

{% img "note-2" %}

## Why doesn't my allow rule match?

Because Bash rules match the command text Claude writes, one subcommand at a time. `Bash(npm test *)` doesn't approve `npm test && rm -rf dist`, since each part joined by `&&`, `||`, `;` or `|` has to match on its own. Claude Code strips wrappers like `timeout`, `nice` and `nohup` before matching, but not `npx`, `docker exec` or `devbox run`, and `watch` or `find -exec` prompts in Manual mode unless you allow that exact command. Allow rules never pre-approve writes to protected paths such as `.git`, `.claude` and `.vscode`. And entering auto mode switches off broad rules like `Bash(*)`, `Bash(python*)` and package manager run rules until you leave it.

## Can sandboxing cut the prompts?

Yes, for shell commands. Run `/sandbox` and choose auto-allow, and most sandboxed Bash commands go ahead without a prompt outside auto mode, because the operating system limits what they can write and which hosts they can reach (Seatbelt on macOS, bubblewrap on Linux and WSL2; native Windows isn't supported). It isn't a security boundary. Anthropic said sandboxing cut permission prompts by 84% in its internal usage, in [Beyond permission prompts](https://www.anthropic.com/engineering/claude-code-sandboxing) on 20 Oct 2025, and named the problem it targets "approval fatigue". Deny rules still apply, and an ask rule like `Bash(git push *)` still prompts. A command that fails in the sandbox can be retried outside it through the normal permission flow; set `allowUnsandboxedCommands` to `false` under `sandbox` to close that door ([Configure the sandboxed Bash tool](https://code.claude.com/docs/en/sandboxing)).

## Can a hook approve tool calls for you?

Yes. A `PreToolUse` hook runs before the prompt and can return `allow` to skip it, `deny` to block the call, or `ask` to force a prompt, which suits checks a pattern can't express. Deny and ask rules still apply whatever the hook returns ([Extend permissions with hooks](https://code.claude.com/docs/en/permissions#extend-permissions-with-hooks)).

## Is `--dangerously-skip-permissions` safe?

Only inside a throwaway container or VM without internet access. The flag is equivalent to `--permission-mode bypassPermissions`, and `claude --help` recommends it only for sandboxes with no internet access:

```
$ claude --help
  --dangerously-skip-permissions        Bypass all permission checks.
                                        Recommended only for sandboxes with no
                                        internet access.
```

Bypass mode skips prompts for edits, shell commands and writes to protected paths like `.git`. Deny rules still block, explicit ask rules still prompt, recognized `rm` on critical paths such as your home directory is asked about or denied by default, and on Linux and macOS it refuses to start as root. The docs warn that in this mode "prompt injection or unintended actions can go unchecked" ([Choose a permission mode](https://code.claude.com/docs/en/permission-modes), read 25 Dec 2026). If you want fewer prompts on your own laptop, auto mode or the sandbox is the better trade; if you do run bypass unattended, [contain it first](/blog/agent-security-and-sandboxing/). The table: [is Claude's dangerously skip permissions flag safe](/blog/is-claude-dangerously-skip-permissions-safe/).
