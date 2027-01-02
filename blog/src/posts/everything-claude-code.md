---
title: "Everything Claude Code (ECC): What to Install First, and What to Leave"
seoTitle: "Everything Claude Code (ECC): What to Install First"
description: "Everything Claude Code, now ECC, holds 329 skills. What to install first, what each part costs in context, what runs by itself, and how to remove it."
date: 2027-01-02
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "everything claude code"
secondaryKeywords: ["everything claude code github", "ecc claude code"]
tags: ["Guides", "Claude Code", "Skills", "Security"]
faq:
  - q: "Is Everything Claude Code made by Anthropic?"
    a: "No. It is a third party project. Its plugin file names Affaan Mustafa as the author, and the README, read 27 Dec 2026, speaks of a single maintainer."
  - q: "Is ECC free?"
    a: "The repository is, under the MIT licence. ECC Pro, a hosted GitHub App for private repositories, is paid: the README, read 27 Dec 2026, says from $19 a seat a month."
  - q: "Does ECC work with Codex or Cursor?"
    a: "Yes, with limits. The README, read 27 Dec 2026, says ECC works best with Claude Code. Codex has a native plugin. Cursor has a beta adapter that doesn't claim every Claude Code feature."
  - q: "Does ECC update by itself?"
    a: "Not by default as a Claude Code plugin. Anthropic's docs, read 27 Dec 2026, say auto update is off by default for third party marketplaces. A skill folder you copied stays as it is until you replace it."
  - q: "Can I use ECC without its hooks?"
    a: "Yes. The plugin has a setting named hooks_enabled, which is on by default. Its own help text, read 27 Dec 2026, says turning it off keeps the skills and commands."
---

Everything Claude Code, now called ECC, is a free toolbox of skills, agents and hooks for Claude Code, made by an outside developer, not by Anthropic. If you use Claude Code every day, start with one skill copied by hand. Below: what the rest costs, what runs by itself, how to remove it. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=everything-claude-code&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Everything Claude Code?

It is a public GitHub repository, [affaan-m/ECC](https://github.com/affaan-m/ECC), under the MIT licence. The old address, `affaan-m/everything-claude-code`, forwards there. On 27 Dec 2026 its main branch held 329 skills, 72 agents and 99 commands, plus hooks and rule files, and GitHub showed about 330,000 stars. The newest release, 2.2.3 from 1 Oct 2026, held 293 skills.

Check the owner's name in the address before you copy anything. The README lists its official sources: this repository, the npm packages `ecc-universal` and `ecc-agentshield`, the plugin `ecc@ecc`, the ECC Tools GitHub App and ecc.tools. It warns that copies from elsewhere may contain malware.

## What should you install first?

One skill, in one project, copied by hand. It adds no hooks, and you remove it by deleting a folder. Look first. These three lines install nothing:

```bash
git clone --depth 1 https://github.com/affaan-m/ECC.git ~/ecc-look
claude --plugin-dir ~/ecc-look plugin details ecc
less ~/ecc-look/skills/search-first/SKILL.md
```

The second line lists every part of the plugin, with an estimate of the tokens it would add to each session. [Anthropic's docs](https://code.claude.com/docs/en/plugins/security) say it reads the files without starting a session. If you like what you read, go to your own project:

```bash
mkdir -p .claude/skills
cp -R ~/ecc-look/skills/search-first .claude/skills/
```

`search-first` tells Claude to look for an existing library or tool before it writes a new one. It can end in installing a package, so keep your permission prompts on.

Commit the folder only if your team wants it too. For features and bug fixes the README points to `tdd-workflow`. That skill tells Claude to make a Git commit after each stage, and calls a helper script that a copied folder doesn't bring.

**Want the whole set?** Add the plugin for yourself in one repository, with its hooks off. Check the switch in `/config` (Claude Code v2.1.269 or later):

```bash
claude plugin marketplace add https://github.com/affaan-m/ECC
claude plugin install ecc@ecc --scope local --config hooks_enabled=false
```

## Can you combine the plugin and the installer?

No, choose one way for Claude Code. The README says "Do not stack install methods": a second install in the same tool can duplicate skills, commands, hooks or settings, and hooks may fire twice. Claude Code and Codex side by side are fine, with one way for each. Rules are the exception: a Claude Code plugin can't carry them, so you copy those by hand.

<figure class="mg" data-scene="butlers"><img src="/blog/assets/media/everything-claude-code/butlers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A door bell rings and one agent in a bow tie opens, takes a parcel and bows, labelled installed once. In the same hall next door two identical agents run for the handle, bump heads and bring two trays of tea, labelled installed twice. Tapping the scene plays it again."><figcaption>Installed once. Installed twice: hooks may fire twice.</figcaption></figure>

On npm, `ecc-universal setup` adds the same plugin. `ecc-universal install` can copy files instead, with a trap: in release 2.2.3, `--skills tdd-workflow` points to a module that lists 47 skills, not one. Run it with `--dry-run` first: that prints the file list and copies nothing.

## What does ECC cost in context?

As a whole plugin, more than Claude Code sets aside for its list of skills. The names and descriptions of the 329 skills come to about 107,000 characters, roughly 27,000 tokens (our count, at four characters a token). The commands add about 4,000 tokens more. [Claude Code's docs](https://code.claude.com/docs/en/skills) give the list 1% of the model's context window by default: about 10,000 tokens in a window of 1 million.

When the list is too long, the names stay and some descriptions drop out, starting with the skills you use least. Claude then lacks the words that match a skill to your request. So a bigger set can make the right skill harder to find.

<figure class="mg" data-scene="tins"><img src="/blog/assets/media/everything-claude-code/tins.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent fills a pantry shelf with tins. When it gets tight, the big picture labels peel off the tins at the back, labelled some descriptions drop out, while the small tags on the lids hold, labelled names stay. The hungry agent opens a tin without a picture and finds a bone. Tapping the scene plays it again."><figcaption>Too many skills: the names stay, some descriptions drop out.</figcaption></figure>

The other parts, by our count of the files:

| Part | Size | When it loads |
| --- | --- | --- |
| 72 agent descriptions | About 16,000 characters | Every session |
| `rules/common`, if you copy it | About 20,000 characters | Every session |
| Notes from earlier sessions, by hook | Up to 8,000 characters by default | Session start |
| `search-first`, full text | About 7,300 characters | When the skill is used |

## What runs by itself?

The hooks, if you leave them on. The plugin turns them on by default, in a profile called `standard`. In that profile, among other things, by the hook files we read on 27 Dec 2026:

* **First edit of a file:** a gate refuses it once and asks Claude for answers first, such as which files import this one. The next try passes: nothing checks the answers. Some edits are exempt, for example comments.
* **Tool calls:** the first 5,000 characters of input and output are saved under `~/.local/share/ecc-homunculus/` on your computer. Text that looks like a secret is blanked out. Customer data isn't. The background agent that learns from these notes is off by default.
* **After a reply:** JavaScript and TypeScript files that Claude edited get formatted, TypeScript also type checked, if your project is set up for it. A session summary is saved. Every 50 messages, and at each reply once context runs low, a second Claude call, Haiku by default, writes it on your own login.
* **Linter and formatter settings:** Claude's edits to existing files such as `.prettierrc` are blocked, but not to `pyproject.toml`.

<figure class="mg" data-scene="goose"><img src="/blog/assets/media/everything-claude-code/goose.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A white goose guards a filing cabinet and spreads its wings before an agent with a pencil, labelled first edit of a file. The agent looks something up and holds up a filled sheet, labelled answers first. The goose steps aside, and the next goose waits at the next cabinet. Tapping the scene plays it again."><figcaption>First edit of a file: answers first.</figcaption></figure>

Set `ECC_HOOK_PROFILE=minimal` for fewer hooks, or name single ones in `ECC_DISABLED_HOOKS`. Hooks run outside Claude Code's permission rules and sandbox, so read `hooks/hooks.json` first. Our guides cover [how hooks work](/blog/claude-code-hooks-explained/) and [how to check a skill](/blog/check-agent-skill-before-install/).

## How do you remove ECC?

The same way you added it:

* **Copied skill:** delete `.claude/skills/search-first`.
* **Plugin:** in that repository, run `claude plugin uninstall ecc@ecc --scope local`, then restart open sessions. `claude plugin marketplace remove ecc` takes it out of every repository.
* **npm installer, if it copied files:** in the folder where you ran it, run `npx ecc-universal@2.2.3 uninstall --dry-run`, read the list, then run it without `--dry-run`. It removes only files it recorded.

Then look at what is left before you delete it, such as `~/ecc-look`, `~/.gateguard/`, rule folders you copied, `~/.local/share/ecc-homunculus/`, and in `~/.claude/`: `session-data/`, `metrics/` and `bash-commands.log`.

## When don't you need it?

When you have one job, not thirty. Anthropic's marketplace has smaller plugins for reviews, commits and type errors: see the [best Claude Code plugins by job](/blog/best-claude-code-plugins/). If your team has its own rules, a second set may contradict them.

[Munder Difflin](https://harnessmd.com/download?src=everything-claude-code&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* ECC: [README](https://github.com/affaan-m/ECC), [hook file](https://github.com/affaan-m/ECC/blob/main/hooks/hooks.json), [hooks README](https://github.com/affaan-m/ECC/blob/main/hooks/README.md)
* Anthropic: [skills](https://code.claude.com/docs/en/skills), [plugin security](https://code.claude.com/docs/en/plugins/security)

<link rel="stylesheet" href="/blog/assets/media/everything-claude-code/motion.css"><script defer src="/blog/assets/media/everything-claude-code/motion.js"></script>
