---
title: "Is Claude's Dangerously Skip Permissions Flag Safe? What It Turns Off and What Stays On"
seoTitle: "Claude Dangerously Skip Permissions: What Still Holds"
description: "Claude dangerously skip permissions, for engineers: which checks go off, which still hold, what a new system prompt changes, and what to use instead."
date: 2026-12-26
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude dangerously skip permissions"
secondaryKeywords: ["dangerously skip permissions claude code", "claude code bypass permissions", "claude code system prompt", "claude code output styles", "claude code auto mode"]
tags: ["Guides", "Claude Code", "Security", "Guardrails"]
faq:
  - q: "What does dangerously skip permissions do in Claude Code?"
    a: "It starts the session in bypassPermissions mode, which turns off most permission prompts and safety checks. Deny rules still block, ask rules still ask, and recognized rm and rmdir commands on critical paths still end in a prompt or a denial by default (Anthropic's docs, read 25 Dec 2026)."
  - q: "How do I enable dangerously skip permissions in Claude Desktop?"
    a: "In the Code tab it is the Bypass permissions mode. On Pro, Max and Ultra it needs the Allow bypass permissions mode toggle in Desktop settings; on Team and Enterprise, organization policy controls it. Anthropic's desktop guide, read 25 Dec 2026, says to use it only in sandboxed containers or VMs. Auto, in the same mode selector, keeps a safety check."
  - q: "Is Claude bypass permission safe?"
    a: "Not on a computer you care about. Anthropic says to use it only in isolated environments such as containers or VMs without internet access, because prompt injection or unintended actions can go unchecked."
  - q: "Do deny rules still work when I skip permissions?"
    a: "Yes. Anthropic's docs, read 25 Dec 2026, say deny rules block in every mode. A Bash deny rule matches the command as written, so it is not a security boundary, and a mod you installed can approve some denied calls."
  - q: "Does --system-prompt remove Claude Code's permission rules?"
    a: "No. Permission rules are enforced by Claude Code, not by the model. Replacing the prompt does remove the default tool guidance and safety instructions."
---

For engineers: no, not on your own computer. Claude's dangerously skip permissions flag turns off most prompts and safety checks, and Anthropic says to use it only in an isolated container or VM without internet access. Deny rules, ask rules and a check on some deletions still hold. Use auto mode instead. Checked 25 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=is-claude-dangerously-skip-permissions-safe&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Our own app uses this mode by default, so [read that part too](#does-munder-difflin-skip-permissions).

## What does the flag turn off, and what still holds?

It turns off most prompts and safety checks, but a short list still holds. The flag is the same as `--permission-mode bypassPermissions`. From Anthropic's [permission modes page](https://code.claude.com/docs/en/permission-modes), read 25 Dec 2026:

| Check | With the flag on |
| --- | --- |
| Prompts for file edits, shell commands and web requests | Off for most calls: no prompt |
| Protected paths such as `.git`, `.claude` and `.bashrc` | Off: writes are allowed |
| Auto mode's classifier | Not used: most calls run unreviewed |
| Allow rules | No effect |
| Plan mode's edit block, in an interactive terminal | Don't rely on it |
| Deny rules | Still block |
| Ask rules you wrote | Still ask |
| Recognized `rm` or `rmdir` on your home directory, working directory, root and other critical paths | By default, asks in the terminal; denied in the VS Code chat panel and desktop app |
| Tools that need your answer, such as `AskUserQuestion` | Still ask |
| Starting as root or with `sudo` on Linux and macOS | Refused |

<figure class="mg" data-scene="checks"><img src="/blog/assets/media/is-claude-dangerously-skip-permissions-safe/checks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A corridor has six shut gates. A switch marked bypassPermissions flips, and the first three gates lift: file edits, shell commands and .git, under a sign that reads no prompt. A small agent walks through them and stops at the fourth. Deny rules, ask rules and rm on your home directory stay shut under a sign that reads still on. Tapping the scene plays it again."><figcaption>Three checks that open and three that are still on by default. Anthropic's docs, read 25 Dec 2026.</figcaption></figure>

In a `claude -p` run with nothing to answer the prompt, calls that would ask are denied.

Two of these are weaker than they look, Anthropic says. A Bash deny rule matches the command's text, so `Bash(curl *)` stops `curl` but not `/usr/bin/curl`. And the `rm` check can miss some commands. If your shell profile or CI sets `CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS`, remove it: that variable can turn the `rm` prompt off too.

## What should you use instead?

Use auto mode, where a classifier model reviews actions before they run and blocks the ones it judges risky. A file edit in your project normally runs without asking; a force push is blocked by default. So are production deploys, `curl | bash`, and starting another agent loop with `--dangerously-skip-permissions`. In an interactive session, after 3 blocks in a row, or 20 in total, it pauses and asks you.

With Claude Code v2.1.283 or later, auto is the built in starting mode for interactive terminal and VS Code sessions, on every plan and provider. Earlier versions did this only on Pro, Max, Ultra and Team. `claude -p` and the Agent SDK start in Manual, so pass `--permission-mode auto` to `claude -p`. Auto needs a supported model, such as Opus 4.6 or later.

<figure class="mg" data-scene="auto"><img src="/blog/assets/media/is-claude-dangerously-skip-permissions-safe/auto.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A belt carries parcels past a booth marked classifier. A parcel marked file edit gets a nod and runs. A parcel marked force push meets a blue shutter and is blocked. Three lamps light one by one, a phone rings, and the owner picks it up near the words 3 blocks in a row: it asks you. Tapping the scene plays it again."><figcaption>After 3 blocks in a row, it asks you. Anthropic's docs, read 25 Dec 2026.</figcaption></figure>

Anthropic also says auto mode "does not guarantee safety", so keep reviewing sensitive work. If prompts are your real problem, start with [why Claude Code keeps asking for permission](/blog/why-does-claude-code-keep-asking-for-permission/).

## What changes if you also replace the system prompt?

You lose Claude Code's default safety instructions, but not its permission rules. Anthropic's [CLI reference](https://code.claude.com/docs/en/cli-reference), read 25 Dec 2026, says `--system-prompt` drops all of the default prompt, "including tool guidance and safety instructions". Its [permissions page](https://code.claude.com/docs/en/permissions) says rules are enforced by Claude Code, not by the model, so deny rules still block whatever your own prompt says.

<figure class="mg" data-scene="swap"><img src="/blog/assets/media/is-claude-dangerously-skip-permissions-safe/swap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A sheet on the wall lists tool guidance and safety instructions. A hand swaps it for a nearly empty sheet headed your own prompt, and the old one drops into a large bin. The agent reads the new sheet and pulls the handle of a steel cabinet marked deny rules. The lock holds and a tag reads still block. Tapping the scene plays it again."><figcaption>A new prompt removes instructions, not rules. Anthropic's docs, read 25 Dec 2026.</figcaption></figure>

With the flag and a new prompt together, most calls run unasked and without the default safety instructions. What is left is the lower half of the table and the container around it. Use `--append-system-prompt` instead: it keeps the defaults and adds your text.

A custom [output style](https://code.claude.com/docs/en/output-styles) is milder. On the full system prompt it drops the software engineering instructions, such as how to verify work, unless you set `keep-coding-instructions: true`. It is only an instruction, so block commands with a deny rule or a [hook](/blog/claude-code-hooks-explained/).

## What is the safest setup if you really need the flag?

Run it as a non root user in a container or VM, with little or no internet access and deny rules on top. From Anthropic's [isolation guide](https://code.claude.com/docs/en/sandbox-environments) and [dev container guide](https://code.claude.com/docs/en/devcontainer), read 25 Dec 2026:

* **Limit the network** to the domains Claude Code needs.
* **Keep host secrets out.** Don't mount `~/.ssh` or cloud credential files. A dev container doesn't stop a malicious project from sending out what is inside it, Claude Code's own credentials included.
* **Open only repositories you trust.**
* **Don't count on `/sandbox` alone.** It covers shell commands only, and in this mode a command can by default be rerun outside it with no prompt.

Then save rules like these in the project's `.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)",
      "Bash(git push *)",
      "Bash(curl *)",
      "WebFetch"
    ],
    "blockReadsOutsideWorkingDirectories": true,
    "blockWritesOutsideWorkingDirectories": true
  }
}
```

The two `block` keys make Claude's file tools refuse paths outside your working directories, in this mode too. They need v2.1.257 and v2.1.314. The read block also makes some shell commands ask. The write block doesn't limit shell commands; the container has to. More in [agent security and sandboxing](/blog/agent-security-and-sandboxing/) and [Claude Code privacy and secrets](/blog/claude-code-privacy-and-secrets/).

## Does Munder Difflin skip permissions?

Yes, by default. [Munder Difflin](https://harnessmd.com/download?src=is-claude-dangerously-skip-permissions-safe&cta=end) starts Claude Code agents with `--permission-mode bypassPermissions` when its Auto Mode is on, and Auto Mode is on by default. It also marks Claude Code's bypass warning (in `~/.claude/settings.json`) and the trust dialog for each agent's folder (in `~/.claude.json`) as accepted, so you see neither, with Auto Mode on or off. Give it only folders you trust. It turns on Claude Code's Bash sandbox for these agents where the system supports it. That covers shell commands only, and a command can be rerun outside it with no prompt. We read this in our [public source](https://github.com/HarnessMD/munder-difflin) on 25 Dec 2026. Our Auto Mode is not Anthropic's auto mode, and your own computer is not the isolated container Anthropic asks for.

To turn it off for agents you add from then on:

* **At setup**, untick the box under "How much can agents do on their own?"
* **Later**, open Settings, Autonomy & Budgets, switch Autonomy to ask-first and save.

With Auto Mode off, we add no permission flag, so Claude Code uses its own starting mode, which can be auto. To approve most edits and commands yourself, edit the Command field in the Add Agent dialog so it says `--permission-mode default`. More help is on our [guides page](/blog/topics/guides/).

## Sources

* Anthropic, [permission modes](https://code.claude.com/docs/en/permission-modes), [permissions](https://code.claude.com/docs/en/permissions), [CLI reference](https://code.claude.com/docs/en/cli-reference), [output styles](https://code.claude.com/docs/en/output-styles) and [settings](https://code.claude.com/docs/en/settings-reference), read 25 Dec 2026
* Anthropic, [sandbox environments](https://code.claude.com/docs/en/sandbox-environments), [Bash sandboxing](https://code.claude.com/docs/en/sandboxing), [dev containers](https://code.claude.com/docs/en/devcontainer) and [desktop](https://code.claude.com/docs/en/desktop), read 25 Dec 2026
* Munder Difflin, [agentProvider.ts](https://github.com/HarnessMD/munder-difflin/blob/main/src/shared/agentProvider.ts) and [config.ts](https://github.com/HarnessMD/munder-difflin/blob/main/src/main/config.ts), read 25 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/is-claude-dangerously-skip-permissions-safe/motion.css"><script defer src="/blog/assets/media/is-claude-dangerously-skip-permissions-safe/motion.js"></script>
