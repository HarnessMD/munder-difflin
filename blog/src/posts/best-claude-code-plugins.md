---
title: "Best Claude Code Plugins by Job, and What Each One Runs by Itself"
seoTitle: "Best Claude Code Plugins by Job: 6 Worth a Look"
description: "The best Claude Code plugins by job: six from the official marketplace, who makes each, what it adds, what runs by itself, and how to see its token cost."
date: 2027-01-01
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "best claude code plugins"
secondaryKeywords: ["claude code plugins", "official claude code plugins", "claude code plugin marketplace"]
tags: ["Guides", "Claude Code", "Tools", "Security"]
faq:
  - q: "Do Claude Code plugins use tokens when I don't use them?"
    a: "Yes, if they hold skills, agents or commands that Claude can call by itself. Anthropic's docs, read 27 Dec 2026, say their names and descriptions are in Claude's context on every turn while the plugin is enabled, and count toward your usage."
  - q: "Are the plugins in the official marketplace made by Anthropic?"
    a: "Some are. Anthropic's docs, read 27 Dec 2026, say most of the list comes from partners and other authors, and that Anthropic maintains a smaller set of its own."
  - q: "Do Claude Code plugins update by themselves?"
    a: "Those from the official marketplace do by default. For most other marketplaces auto update is off by default. You can change it for each marketplace on the Marketplaces tab of /plugin. Anthropic's docs, read 27 Dec 2026."
  - q: "Does a plugin I install in the terminal work in VS Code and the desktop app?"
    a: "At user scope, yes: Anthropic's docs, read 27 Dec 2026, say the terminal, the VS Code extension and the desktop app's local sessions on one computer read the same settings files. Cloud sessions don't."
  - q: "What is the difference between a plugin and a skill?"
    a: "A skill is a file of instructions that Claude loads when it is relevant. A plugin is a package that can hold skills, agents, hooks, MCP servers and more, installed as one unit."
---

The best Claude Code plugins are the few that do a job you have this week. Here are six from Anthropic's official marketplace, by job, with who makes each and what it runs by itself. For engineers who use Claude Code every day. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=best-claude-code-plugins&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is a Claude Code plugin?

It is a package of [skills](/blog/claude-code-skills/), agents, [hooks](/blog/claude-code-hooks-explained/), MCP servers or other parts that Claude Code installs as one unit. A skill is a set of instructions. An MCP server gives Claude tools from another system. Both also work without a plugin.

## Which Claude Code plugins are worth a look first?

These six, each for one job. We read their manifests, commands, hooks and server settings on GitHub on 27 Dec 2026:

| Job | Plugin and maker | What it adds | What runs by itself |
| --- | --- | --- | --- |
| Catch type errors after an edit | [typescript-lsp](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp), Anthropic; [others](https://code.claude.com/docs/en/plugins/code-intelligence) for Python, Go, Rust and more | Link to a language server you install | The server, once Claude edits a matching file |
| Commit and open a pull request | [commit-commands](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/commit-commands), Anthropic | Three commands | No hook or server in its folder, but Claude can start a command itself |
| Review a pull request | [pr-review-toolkit](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/pr-review-toolkit), Anthropic | One command, six review agents | No hook or server, but Claude may call an agent unasked |
| Check new code for security holes | [security-guidance](https://code.claude.com/docs/en/security-guidance), Anthropic | Hooks | At session start, on each prompt, after file edits, after each turn, and when Claude commits or pushes |
| Look up current library docs | [context7](https://github.com/anthropics/claude-plugins-official/tree/main/external_plugins/context7), Upstash | MCP server, two tools | Connects to Upstash's hosted server, which gets your lookups |
| Debug a page in Chrome | [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp), Google's Chrome DevTools team | MCP server and skills | Starts a local server through `npx`; sends usage statistics to Google by default |

**How we chose:** the marketplace file listed 316 plugins. We kept ones made by Anthropic or by the maker of the tool behind them, with one clear job and a change on GitHub since September 2026. It is a selection, not a ranking.

**Know this before you install:**

* `/commit-commands:clean_gone` deletes local branches whose remote branch is gone, even with commits that were never merged, and removes their worktrees by force, uncommitted changes included. The command has no step that asks you first; only Claude Code's own permission prompts can stop it. Push or copy what you still need.
* Some commands approve their own tools in advance. `commit-push-pr` can commit, push and open the pull request without a prompt. `review-pr` lists the whole Bash tool, not single commands.
* `security-guidance` needs Python and installs Anthropic's Agent SDK on first run. Its reviews at the end of a turn and on commits count toward your usage. It blocks nothing and can miss issues.
* Chrome's plugin shows the agent what is in the browser, so keep private pages out of it. The variable `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS` turns the statistics off.

<figure class="mg" data-scene="vacuum"><img src="/blog/assets/media/best-claude-code-plugins/vacuum.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a bright office corner a kettle stands still until a person presses its button, labelled runs when called. Beside it an agent eats a cookie at a desk. Each time a crumb falls, a round robot vacuum shoots out from under the armchair, eats it and rolls back, labelled runs by itself. Tapping the scene plays it again."><figcaption>Some parts run when you or Claude call them. Others run by themselves.</figcaption></figure>

## How do you install a Claude Code plugin?

In a terminal session, type its name and press Enter without picking a suggestion. That opens the details, where you read **Will install** and choose a scope:

```text
/plugin install commit-commands
```

With `@claude-plugins-official` after the name, or a picked suggestion, it installs at user scope without a confirmation step (Claude Code v2.1.339 or later). From your shell, you can name the scope:

```bash
claude plugin install commit-commands@claude-plugins-official --scope local
```

* **local: you, in this repository.** Our pick for a first week.
* **project: everyone in this repository.** It goes into the committed settings, and each person still installs it once per clone. Ask your team first.
* **user: you, in every project.** The default in the shell.

<figure class="mg" data-scene="parasol"><img src="/blog/assets/media/best-claude-code-plugins/parasol.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a sunny roof terrace a person opens a small parasol over one chair, labelled local: you, in this repository. An agent turns a crank and a wide mint awning rolls out along the team's table, and each person pulls a cord to open the part above their own seat, labelled project: everyone in this repository. The person puts on a hat with a tiny parasol and walks past other doors, labelled user: you, in every project. Tapping the scene plays it again."><figcaption>The scope decides who gets the plugin, and where.</figcaption></figure>

For `typescript-lsp`, install the server first: `npm install -g typescript-language-server typescript`.

**Other places:** in the desktop app's Code tab, use the + button, then **Add plugins** (or **Plugins**). In VS Code, type `/plugins`. Cloud sessions don't load plugins you installed at user or local scope; add them at [claude.ai/customize/plugins](https://claude.ai/customize/plugins). Language servers don't start in cloud sessions.

## What does a plugin cost in context?

Claude Code shows two estimates for plugins in the official marketplace. Run `/plugin`, open the plugin from the **Marketplaces** tab and look for **Context cost**:

* **Every turn:** what it adds to each message you send. From 2,000 tokens the line is highlighted.
* **When invoked:** what its skills and agents add once Claude loads them.

After the install, `claude plugin details commit-commands` prints the first figure as **Always-on**. Hooks and MCP servers get no estimate; `/context` shows what MCP tools add.

<figure class="mg" data-scene="backpack"><img src="/blog/assets/media/best-claude-code-plugins/backpack.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent climbs a bright staircase with a letter, one step for each message, and a backpack full of name cards, labelled Every turn. Halfway up it takes a heavy book from a locker, labelled When invoked, and climbs more slowly. At the top it drops three unused cards down a chute and hops up the last steps. Tapping the scene plays it again."><figcaption>Every turn: carried with each message. When invoked: picked up on use.</figcaption></figure>

## How do you check a plugin before you install it?

Read these in its folder: `hooks/hooks.json`, `.mcp.json`, `.claude-plugin/plugin.json`, `monitors/monitors.json` and everything in `bin/`. The servers of `typescript-lsp` and of Chrome's plugin are declared in `plugin.json`. **Will install** tells you that a hook exists, not what it runs. [Anthropic's security page](https://code.claude.com/docs/en/plugins/security) says permission rules and the sandbox cover Claude's tool calls, not the code a plugin runs by itself. Look at `allowed-tools` in its commands too.

The official marketplace updates its plugins automatically by default, so what you read can change. Our [skill check](/blog/check-agent-skill-before-install/) has the searches to run.

## How do you turn off or remove a plugin?

One command each, in your shell:

```bash
claude plugin disable commit-commands@claude-plugins-official
claude plugin uninstall commit-commands@claude-plugins-official --scope local
```

Without `--scope`, uninstall acts on user scope. Removing the last copy also deletes the plugin's saved data, unless you add `--keep-data`. Then restart open sessions.

Our rule: install for this week's job, and next Friday remove what you didn't use. Claude Code helps: a plugin that goes unused for at least 14 days and 10 sessions can move under **Not used recently** in `/plugin`.

## If you run several agents

[Munder Difflin](https://harnessmd.com/download?src=best-claude-code-plugins&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Not coding today? See the [best Claude skills by job](/blog/best-claude-skills/) and our [Guides hub](/blog/topics/guides/).

## Sources

Anthropic's docs, read 27 Dec 2026:

* [Install and manage plugins](https://code.claude.com/docs/en/discover-plugins), [measure what a plugin costs](https://code.claude.com/docs/en/plugins/measure), [official marketplace](https://code.claude.com/docs/en/plugins/anthropic-marketplaces)

<link rel="stylesheet" href="/blog/assets/media/best-claude-code-plugins/motion.css"><script defer src="/blog/assets/media/best-claude-code-plugins/motion.js"></script>
