---
title: "OpenCode 2.6: should you upgrade now, and what breaks?"
description: "OpenCode 2.6.4 brings back the sessions sidebar and supports older browsers. Check plugin changes, installer sizes and backup steps before upgrading."
date: 2026-12-18
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "opencode 2.6"
secondaryKeywords: ["opencode 2.6.0", "opencode 2.6.4", "opencode rune", "opencode desktop rust", "opencode upgrade", "opencode changelog"]
tags: ["Concepts", "Open Source", "CLI Agents", "Engines"]
faq:
  - q: "Does OpenCode still use Electron?"
    a: "No. The v2.6.0 notes of 17 Dec 2026 say OpenCode Desktop and the embedded web UI now run on Rune instead of Electron and SolidJS. The app is written in Rust and starts no Chromium at launch. When the browser feature is on, it downloads a separate browser engine shortly after launch."
  - q: "Will my OpenCode plugins work in 2.6?"
    a: "Server and terminal plugins keep working, per the v2.6.0 notes. Desktop plugins for the old graphical interface need an update. The experimental plugin tools in 2.6.4 support TypeScript and JSX as well as JavaScript."
  - q: "Does OpenCode 2.6.4 work on an iPhone?"
    a: "Yes, the project lists iOS 17.4 or later for OpenCode Web in 2.6.4. The initial 2.6.0 release required iOS 27."
  - q: "Why does Claude compact sooner in OpenCode 2.6?"
    a: "The v2.6.0 notes cap Claude models above 432k at 432,000 tokens and compact near 367,200, which they say matches Anthropic's default for 1M models. To opt out, add \"-opencode.provider.claude-context-caps\" to plugins, or set limit.context."
  - q: "Can I go back to OpenCode 2.5.1?"
    a: "Plan for it before you upgrade. The v2.6.0 notes say SQLite migrations are forward only, so copy your OpenCode data folder first. Keep a copy of the database from before the upgrade in case you need to go back."
  - q: "Which systems does OpenCode Desktop 2.6 support?"
    a: "macOS 13.0 or later, Windows 10 1803 or later, and Linux with glibc 2.31 or later, per the v2.6.0 notes. The installer also rejects Linux x64 processors without SSE4.2 and POPCNT, and Intel Macs without AVX."
---

If you use OpenCode in the terminal or the desktop app, upgrade to [OpenCode 2.6.4](https://github.com/anomalyco/opencode/releases/tag/v2.6.4) unless you depend on an older desktop plugin for the graphical interface (GUI). If you held off because your iPhone could not run OpenCode Web, check again. The minimum fell from iOS 27 in [2.6.0](https://github.com/anomalyco/opencode/releases/tag/v2.6.0) to iOS 17.4 in 2.6.4.

To run OpenCode beside other agents, there is [Munder Difflin](https://harnessmd.com/download), free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. OpenCode needs our Pro, Max or Teams plan. New to OpenCode? Read [what is OpenCode](/blog/what-is-opencode/), [OpenCode 2.4](/blog/opencode-2-4/) or the [Concepts hub](/blog/topics/concepts/).

## Should you upgrade to OpenCode 2.6 now?

Yes, unless a plugin or browser blocks you.

| Your setup | Recommendation |
| --- | --- |
| Terminal only | Upgrade after checking context limits and timeouts |
| Desktop without GUI plugins | Go to 2.6.4 |
| Desktop with an old GUI plugin | Wait until the author updates it |
| OpenCode Web | Upgrade if your browser meets the new minimums below |
| Proxy that signs you in with cookies or HTTP Basic | Upgrade to 2.6.4 and check that you can sign in again after a session expires |

<figure class="mg" data-scene="signpost"><img src="/blog/assets/media/opencode-2-6/signpost.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white signpost stands on a mint mound. Three boards swing into place one after another: a yellow board reading Terminal only: upgrade, a sky board reading Desktop: go to 2.6.4, and a lilac board reading Old GUI plugin: wait. A tap on the post makes the three boards swing again."><figcaption>Upgrade advice for terminal and desktop users on 18 Dec 2026.</figcaption></figure>

The [2.6.3 release notes](https://github.com/anomalyco/opencode/releases/tag/v2.6.3) say OpenCode Web sends credentials again when it sends requests to the same origin. That fixes [proxy sign in](https://github.com/anomalyco/opencode/issues/72149) with cookies or HTTP Basic. Version 2.6.4 also fixes a screen that could get stuck on “Connect to a server” after a proxy session expired.

## What changed in OpenCode 2.6?

OpenCode replaced Electron with Rust on Rune. The v2.6.0 notes say Desktop starts without launching Chromium. In 2.6.4, the sessions sidebar is back. You can keep tabs across the top or list them down the side and group them by project.

The v2.6.0 notes also describe these changes.

* **Subagents:** they can start their own subagents, as default nesting goes from 1 to 2.
* **Automations:** you can edit one in place without losing its history.
* **Updates:** the desktop app downloads only the changed parts of a release.
* **MCP servers:** connected servers now expose their own skills without a flag.

## How much smaller and faster is OpenCode 2.6?

The project claims "Up to 100× faster" and "up to 40% smaller installers" in its v2.6.0 notes of 17 Dec 2026. The notes do not say what the speed figure measures. They put UI memory as low as 40 MB with CPU rendering and 90 MB with GPU rendering in Windows Task Manager, which "excludes the separate `opencode` server process".

The table compares GitHub release files for [2.5.1](https://github.com/anomalyco/opencode/releases/tag/v2.5.1) and [2.6.4](https://github.com/anomalyco/opencode/releases/tag/v2.6.4). Each MB is one million bytes. Percentages use the exact file sizes before rounding.

| Installer | 2.5.1 | 2.6.4 | Smaller by |
| --- | --- | --- | --- |
| macOS, Apple silicon (.dmg) | 348.4 MB | 184.1 MB | 47% |
| Windows x64 (.exe) | 277.9 MB | 172.7 MB | 38% |
| Linux x64 (.deb) | 261.7 MB | 161.1 MB | 38% |
| Linux x64 (.rpm) | 231.1 MB | 171.0 MB | 26% |

<figure class="mg" data-scene="parcel"><img src="/blog/assets/media/opencode-2-6/parcel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two parcels tied with string drop onto a soft white shelf. The large blue parcel carries a tag reading 2.5.1 and 348.4 MB. The yellow parcel beside it is about half as big and carries a tag reading 2.6.4 and 184.1 MB. A mint label reading 47% smaller lands last. A tap on the yellow parcel makes it hop."><figcaption>The Apple silicon installer went from 348.4 MB in 2.5.1 to 184.1 MB in 2.6.4, 47% smaller, per GitHub on 18 Dec 2026.</figcaption></figure>

Part of that comes back later. With `browser` enabled, the notes say Desktop downloads a browser engine of about 134 to 186 MB shortly after launch. Disable `browser` to skip it.

## What breaks when you upgrade from 2.4 or 2.5?

Check plugins, browser support and automation limits first.

1. **GUI plugins.** The notes say "existing GUI plugins will need an update (`server` and `tui` entrypoints keep working)". The [GUI plugin docs](https://opencode.ai/docs/build/plugins/gui/) tell authors to rewrite that part.
2. **Web UI browsers.** Version 2.6.4 supports Chrome or Edge 114, Firefox 112, Safari 17.4 and iOS 17.4 or later. OpenCode stopped accepting its own `opencode_session` cookies in 2.6.0. Pair your browser again with `opencode pair`. This is separate from the cookies your proxy uses.
3. **Context limits.** Claude models above 432k now cap at 432,000 tokens and compact near 367,200. With direct OpenAI API keys, input limits vary by model.
4. **Timeouts.** Code automations no longer stop at 30 seconds, so set a `timeout` where you need one.
5. **Systems.** Desktop needs macOS 13.0, Windows 10 1803 or Linux glibc 2.31, or later.
6. **Links and layout.** The old Inbox layout is gone. Version 2.6.4 lets you group recent sessions by status in the sidebar.
7. **Coming from 2.4.** The [v2.5.0 notes](https://github.com/anomalyco/opencode/releases/tag/v2.5.0) made `plugin.use` policy stricter: a Git or URL plugin needs an allow rule for its exact source.

<figure class="mg" data-scene="sorter"><img src="/blog/assets/media/opencode-2-6/sorter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white toy shape sorter box labelled OpenCode 2.6 has a round hole and a square hole in its lid. A mint ball labelled server drops through the round hole, and a sky cube labelled tui drops through the square hole. A lilac star labelled old GUI plugin lands on the lid and stays there, with a yellow tag reading needs an update. A tap on the star makes it bounce on the lid."><figcaption>The v2.6.0 notes say server and tui plugins keep working. An old GUI plugin needs an update.</figcaption></figure>

To opt out of the Claude cap, add this entry to your plugins list.

```json
{
  "plugins": ["-opencode.provider.claude-context-caps"]
}
```

## How do you upgrade to OpenCode 2.6 safely?

Back up before opening the new version. The v2.6.0 notes say SQLite migrations only go forward. Installing an older app cannot undo a database migration.

OpenCode’s [troubleshooting guide](https://opencode.ai/docs/troubleshooting/) says the database normally lives in `~/.local/share/opencode`. Quit Desktop and all OpenCode terminals. On macOS or Linux, stop the service and copy the folder to a new private directory.

```bash
opencode service stop
backup=$(mktemp -d "$HOME/opencode.backup.XXXXXXXX") && cp -R "$HOME/.local/share/opencode" "$backup/"
```

If you set `OPENCODE_DB`, copy that database separately too. Check that the backup contains your data before going further. Keep it private because it contains your sessions.

For the terminal, the [command reference](https://opencode.ai/docs/cli/commands/) shows how to request a specific version. These commands install 2.6.4 and show the installed version.

```bash
opencode upgrade 2.6.4
opencode --version
```

For Desktop, choose the installer for your system on the [2.6.4 release page](https://github.com/anomalyco/opencode/releases/tag/v2.6.4). The 2.6.0 notes describe automatic migration of settings, tabs and plugins from 2.5.1. If you still use Desktop 2.4, allow time to check those settings after the move.

## Which OpenCode 2.6 issues are still open?

These two reports were open on GitHub at 14:44 UTC on 18 Dec 2026.

* **[Dotted window edges](https://github.com/anomalyco/opencode/issues/72129).** The reporter saw dots on an Intel Mac with GPU rendering in 2.6.0 and again in 2.6.3. Their workaround was to switch the renderer to CPU and restart.
* **[Allow once](https://github.com/anomalyco/opencode/issues/72109).** When a saved rule applies, Allow always is the main button and Allow once sits in a menu. The 2.6.0 notes describe that layout. The issue asks for a change.

The [macOS accent picker](https://github.com/anomalyco/opencode/issues/72199) and [Linux browser startup](https://github.com/anomalyco/opencode/issues/72190) reports were closed. The 2.6.3 notes say holding a letter brings up accents again. On Linux the browser engine can now start when a parent folder for its socket has permissions `0775` and belongs to your primary group.

## Can Munder Difflin run OpenCode?

Yes, on our Pro, Max and Teams plans. Its [README](https://github.com/HarnessMD/munder-difflin), read on 18 Dec 2026, lists OpenCode under Engines and says "Each agent runs the real CLI you already use". See [how to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/), or compare [OpenCode alternatives](/blog/opencode-alternatives/).

## OpenCode 2.6 facts, checked 18 Dec 2026

| Item | Detail |
| --- | --- |
| First release | 2.6.0 on 17 Dec 2026 at 08:44 UTC |
| Latest on GitHub | 2.6.4 on 18 Dec 2026 at 11:30 UTC |
| Latest on [npm](https://registry.npmjs.org/@opencode/cli) | `@opencode/cli` 2.6.4 |
| Desktop runtime | Rust on Rune, was Electron |

<link rel="stylesheet" href="/blog/assets/media/opencode-2-6/motion.css"><script defer src="/blog/assets/media/opencode-2-6/motion.js"></script>
