---
title: "Claude Code Memory: What It Remembers by Itself, and How to Correct It"
seoTitle: "Claude Code Memory: What It Keeps and How to Correct It"
description: "Claude Code memory is on by default in local sessions. Where the notes are, how to read, correct or turn them off, and what to write down yourself."
date: 2026-05-27
updated: 2026-12-31
category: memory
categoryLabel: Memory
type: Technical
primaryKeyword: "claude code memory"
secondaryKeywords: ["claude code auto memory", "claude code persistent memory", "claude memory", "claude code long term memory", "claude.md vs auto memory"]
tags: ["Memory", "Claude Code", "Guides"]
faq:
  - q: "Does Claude Code have persistent memory?"
    a: "Yes, in local sessions, where auto memory is on by default. Claude saves notes to a folder on your computer and loads the start of its index, `MEMORY.md`, when the next session opens. Instructions you write yourself go in `CLAUDE.md`. Checked 27 Dec 2026."
  - q: "Where does Claude Code store its memory?"
    a: "By default in a `memory` folder for each project under `~/.claude/projects/` on your computer. In a git repo, all worktrees and subfolders share one folder. The files are plain markdown, so you can open them in any editor."
  - q: "How do I turn off Claude Code auto memory?"
    a: "Type `/memory` and use the auto memory toggle, which saves the choice to your user settings. For one project, set `autoMemoryEnabled` to `false` in its settings file. Or set the environment variable `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`. To undo the toggle, run `claude` yourself in a terminal and use the toggle again. Undo a project setting or the variable where you set it."
  - q: "What is the difference between `CLAUDE.md` and auto memory?"
    a: "You write `CLAUDE.md`; Claude writes auto memory. The project `CLAUDE.md` holds rules your team can share through git. Auto memory holds your preferences, your corrections and project context Claude can't derive from the code."
  - q: "Does Claude Code delete old memories?"
    a: "Its cleanup of old session transcripts leaves the memory files alone, Anthropic's docs say. `MEMORY.md` and the topic files stay until you or Claude edits or deletes them. The command `claude purge` does delete a project's memory, along with its transcripts."
---

Claude Code memory is on by default in local sessions. Claude writes its own notes about you and your project, keeps them as plain files on your computer, and loads the start of its index when a session opens. Your part is to correct them, or switch them off. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=give-claude-code-long-term-memory&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

This guide is for people who already use Claude Code. Its facts come from Anthropic's [memory docs](https://code.claude.com/docs/en/memory), read 27 Dec 2026, unless a line names another page.

## What does Claude Code memory keep by itself?

Four kinds of notes, saved while it works, without you writing anything. Anthropic calls this auto memory:

* **You:** your role, expertise and working preferences.
* **Feedback:** corrections you give Claude and approaches you confirm.
* **The project:** ongoing work, deadlines and decisions it can't derive from the code or git history.
* **References:** where to look outside the project, such as an issue tracker or a dashboard.

<figure class="mg" data-scene="mug"><img src="/blog/assets/media/give-claude-code-long-term-memory/mug.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent brings an engineer tea in a big mint mug. The engineer points at the coffee pot, labelled you correct it. The agent writes a yellow tag and ties it to the mug, labelled it writes a note. The next morning the agent reads the tag, pours coffee into the same mug, and the engineer raises it, labelled next session. Tapping the scene plays it again."><figcaption>You correct it once, it writes a note, and the next session can start from there.</figcaption></figure>

It doesn't save something in every session. Claude decides what could be useful later, and skips what it can derive from the codebase or what your `CLAUDE.md` already says. A message such as "Saved 2 memories" or "Recalled 2 memories" shows it at work. If something matters, ask: "Remember that the API tests need a local Redis."

## Where are the notes, and how do you correct them?

By default in one folder per project on your computer: `~/.claude/projects/<project>/memory/`. Inside are an index, `MEMORY.md`, and one topic file per memory, all plain markdown. In a git repo, all worktrees and subfolders share that folder.

| You want to | Do this |
| --- | --- |
| Read the notes | Type `/memory` in a session and open the auto memory folder |
| Correct one | Edit its file, or ask Claude to fix the note |
| Delete one | Delete its file, and its line in `MEMORY.md` |
| Store one project's notes elsewhere | Set `autoMemoryDirectory` in its `.claude/settings.local.json` to an absolute path, or one that starts with `~/`; it counts once you trust the workspace |
| Turn it off | Use the toggle in `/memory`, which saves to your user settings |
| Turn it off for one project | Put `"autoMemoryEnabled": false` in that project's settings file |

While it is off, Claude neither reads nor writes the folder, says the [settings reference](https://code.claude.com/docs/en/settings-reference). Two cautions:

* **Keep secrets out.** The notes are plain files, so don't ask Claude to remember a password or a key.
* **`claude purge` takes the notes too.** It deletes a project's transcripts and its auto memory, says Anthropic's page on the [`.claude` directory](https://code.claude.com/docs/en/claude-directory). It asks first; `--dry-run` only shows the plan.

## What does Claude Code load when a session starts?

Two kinds of memory: your `CLAUDE.md` files (or `AGENTS.md` if the project has none), except those in subfolders other than `.claude`, and the start of the index. Of `MEMORY.md`, the first 200 lines or 25KB load, whichever comes first. Anything past that is left out.

Topic files don't load at the start. Claude opens them when it needs them. As the index nears the limit, Claude Code reminds Claude to shorten it.

<figure class="mg" data-scene="sizer"><img src="/blog/assets/media/give-claude-code-long-term-memory/sizer.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At a small airport gate an agent lowers a tall paper roll, labelled MEMORY.md, into a bag sizer, labelled 200 lines or 25KB. The part that sticks out is cut off and stays on a counter. The agent walks through the gate with the rest, opens one of four lockers, labelled topic files, when needed, and takes out one folder. Tapping the scene plays it again."><figcaption>The first 200 lines or 25KB of the memory index come along. Topic files are read when needed.</figcaption></figure>

So look at `MEMORY.md` now and then: one short line per note, the important ones near the top, old ones gone.

Loaded is not the same as obeyed. Claude treats both kinds as context, not enforced configuration. To block an action whatever Claude decides, use a [PreToolUse hook](/blog/claude-code-hooks-explained/).

## What belongs in `CLAUDE.md` instead?

Rules you want in every session, above all those your team needs too. The project's `CLAUDE.md` can go into git; the default memory folder sits outside your repo.

* **Write in `CLAUDE.md`:** build commands, conventions, project layout, "always do X" rules.
* **Leave to auto memory:** your preferences, your corrections, decisions that aren't in the code.
* **Move a note to `CLAUDE.md`** when Claude makes the same mistake a second time, or a new teammate would need it.

Your words decide where it lands: "remember this" goes to auto memory, "add this to `CLAUDE.md`" to the file. Aim for under 200 lines there; see our [`CLAUDE.md` best practices](/blog/claude-md-best-practices/).

## Where does auto memory not work?

In these four cases, don't count on your local notes:

* **Cloud sessions.** They start from a [fresh clone of your repo](https://code.claude.com/docs/en/cloud-environments), and your notes sit outside the repo by default. Put what a cloud session must know in the repo's `CLAUDE.md`. Projects in Claude Code, in public beta, keep a [project memory](https://code.claude.com/docs/en/claude-projects) of their own.
* **Self hosted environments.** Auto memory is [off by default](https://code.claude.com/docs/en/self-hosted-environments-configuration) there, outside Claude Tag sessions.
* **Another computer.** The default folder is in your home folder, so each computer has its own.
* **`--bare` and safe mode.** Both turn it off for the session, says the settings reference.

<figure class="mg" data-scene="balloon"><img src="/blog/assets/media/give-claude-code-long-term-memory/balloon.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a roof terrace an agent stands in the basket of a mint hot air balloon, labelled cloud session, beside a box labelled CLAUDE.md, in the repo. It takes a yellow notebook from a desk, labelled auto memory, on your computer, but the notebook is tied to the desk. The balloon rises, the string pulls the notebook back, and the agent reads the sheet from the box. Tapping the scene plays it again."><figcaption>A cloud session takes the instructions in the repo. Auto memory stays on your computer.</figcaption></figure>

## Is Claude memory in the chat app the same thing?

No, it is a separate memory with its own settings. Claude on the web, desktop and mobile saves topics from your chats, and you read or edit them under Settings, Your Claude (Memory in the older layout). Anthropic's [help page](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context), read 27 Dec 2026, says it is on by default on Free, Pro, Max and Ultra; on Team and Enterprise, owners control whether it is available. In organizations created before 31 October 2026, chat memory is off until a member turns it on. On 19 January 2027 it switches on for members who haven't chosen, with exceptions.

So fix a wrong fact where it lives: `/memory` for Claude Code, the app's settings for chats.

## When does an outside memory tool make sense?

When you have many repos, several agents, and decisions buried in months of old sessions. Before that, tidy the index and move firm rules to `CLAUDE.md`. More text in the window can also make answers worse; our page on [context rot](/blog/context-rot/) explains why.

If you do add one, first ask where your session text goes. [What is Hindsight?](/blog/what-is-hindsight/) answers that for one open source tool and says when a plain file is enough.

[Munder Difflin](https://harnessmd.com/download?src=give-claude-code-long-term-memory&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Memory hub](/blog/topics/memory/).

## Sources

* Anthropic, [How Claude remembers your project](https://code.claude.com/docs/en/memory), read 27 Dec 2026
* Anthropic, [settings reference](https://code.claude.com/docs/en/settings-reference), [the `.claude` directory](https://code.claude.com/docs/en/claude-directory) and [cloud environments](https://code.claude.com/docs/en/cloud-environments), read 27 Dec 2026
* Anthropic, [chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context), read 27 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/give-claude-code-long-term-memory/motion.css"><script defer src="/blog/assets/media/give-claude-code-long-term-memory/motion.js"></script>
