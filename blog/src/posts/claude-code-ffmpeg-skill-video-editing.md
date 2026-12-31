---
title: "How to Edit Video With Claude Code Using an FFmpeg Skill"
seoTitle: "FFmpeg Skill: Edit Video With Claude Code or Codex"
description: "Install ffmpeg-skill 5 with npx, then ask Claude Code or Codex to cut, caption, reframe and fix loudness on local video files. Checked 28 Dec 2026."
date: 2026-12-01
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "ffmpeg skill"
secondaryKeywords: ["claude code ffmpeg", "ffmpeg mcp server", "codex video editing", "edit video with claude code", "ai video editing locally"]
tags: ["Guides", "Claude Code", "Codex", "Skills", "MCP", "Open Source"]
faq:
  - q: "What is ffmpeg-skill?"
    a: "A free program and Agent Skill under the MIT licence. It lets Claude Code, Codex, Cursor and other agents edit video with your local FFmpeg. Its README, read 28 Dec 2026, describes three commands, `edit`, `make short` and `review`, plus 41 single tools, and says it needs no account and no API key."
  - q: "How do I install the FFmpeg skill for Codex?"
    a: "Run `npx ffmpeg-skill setup --codex`. It puts the skill in `~/.agents/skills/ffmpeg-skill` and gets FFmpeg when it is missing. As a plugin: `codex plugin marketplace add kajisho5/ffmpeg-skill`, then `codex plugin add ffmpeg-skill@ffmpeg-skill`. The plugin needs Node 18 or newer, and FFmpeg."
  - q: "Is there an FFmpeg MCP server?"
    a: "Yes. The same package runs as an MCP server with `npx -y ffmpeg-skill mcp`. Version 5 lists four tools: `edit`, `make_short`, `look` and `tool`, which runs any of the 41 single tools by name. Set `FFMPEG_SKILL_ROOTS` to the folders it may read and write. Without it, all folders are allowed."
  - q: "Does ffmpeg-skill need Python?"
    a: "Not since version 5.0.0 of 25 Dec 2026. It is one program now and needs FFmpeg 6.1 or newer. You need Node 18 or newer to install it with npx. Version 4 needed Python 3.10 or newer."
  - q: "Does ffmpeg-skill upload my video?"
    a: "Its `SECURITY.md`, read 28 Dec 2026, says nothing you edit ever leaves your machine. The network is for installing: the package, FFmpeg when it is missing, and a speech model if you ask for one. Your agent still talks to its own model provider, so pictures and transcripts that it reads go there."
  - q: "Can the agent check its own edit?"
    a: "Partly. The program opens each file it wrote and measures size, length, frame rate and sound, and says what it could not measure. That does not tell you whether the result looks or sounds right, so watch the file before you post it."
---

To edit video with Claude Code using an FFmpeg skill, run `npx ffmpeg-skill setup`, then ask for the edit in plain words. [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) gives Claude Code, Codex or Cursor one command that cuts, captions, reframes and fixes loudness on your own files, then measures the result. Checked 28 Dec 2026, at version 5.5.2.

## What is an FFmpeg skill?

An FFmpeg skill is a page of instructions that teaches a coding agent to edit video through FFmpeg. With ffmpeg-skill 5, `setup` puts one program on your computer and that page into each agent's skills folder.

Anthropic's [skills docs](https://code.claude.com/docs/en/skills) say personal skills in `~/.claude/skills/` "are available across all your projects" on that machine, but not in Cowork or cloud sessions. OpenAI's [Codex docs](https://learn.chatgpt.com/docs/build-skills) list `$HOME/.agents/skills` for skills "that apply to any repository the user may work in". Our [Claude Code skills guide](/blog/claude-code-skills/) explains the format.

The [repository](https://github.com/kajisho5/ffmpeg-skill/releases) on 28 Dec 2026:

| ffmpeg-skill | 28 Dec 2026 |
| --- | --- |
| GitHub stars | 18,960 |
| Licence | MIT |
| Commands | `edit`, `make short`, `review`, and 41 tools for single jobs |
| Agents `setup` looks for | Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot, OpenCode, Muse Code |
| Latest release | v5.5.2, published 28 Dec 2026 |

Version 5.6.1 followed on 30 Dec 2026. New since 5.6: help with building one video from [several takes](https://github.com/kajisho5/ffmpeg-skill/blob/main/docs/takes.md).

## What do you need before you start?

You need one of those agents, FFmpeg 6.1 or newer, and Node 18 or newer for `npx`. Version 5, out since 25 Dec 2026, no longer needs Python.

If FFmpeg is missing, `setup` runs your package manager. Its source code names these commands:

| System | What `setup` runs |
| --- | --- |
| macOS, with Homebrew | `brew install ffmpeg` |
| Ubuntu or Debian | `sudo apt-get install -y ffmpeg` |
| Windows | `winget install --id Gyan.FFmpeg -e`, accepting its agreements for you |

An older Linux release may carry an older FFmpeg, so check with `ffmpeg -version`. On a Mac, the single tools `caption`, `graphics` and `overlay --text` still need the fuller build, `ffmpeg-full`.

## How do you install the FFmpeg skill in Claude Code or Codex?

Run one `npx` command in your terminal. It sets up every agent it finds:

```bash
npx ffmpeg-skill setup
```

Add `--dry-run` to see what it would do first, or `--no-ffmpeg` to leave the package manager out. For one agent only, run one of these lines. The first is for Claude Code (`~/.claude/skills/ffmpeg-skill`), the second for Codex (`~/.agents/skills/ffmpeg-skill`):

```bash
npx ffmpeg-skill setup --claude
npx ffmpeg-skill setup --codex
```

Then `npx ffmpeg-skill doctor` says whether your machine is ready and what is missing. Captions from speech, and cutting ums, need a speech model, once. This fetches 250 MB from Hugging Face:

```bash
npx ffmpeg-skill setup speech
```

Prefer a plugin? Type this inside Claude Code 2.1.275 or later:

```text
/plugin install ffmpeg-skill --marketplace kajisho5/ffmpeg-skill
```

For Codex, run two commands in the terminal:

```bash
codex plugin marketplace add kajisho5/ffmpeg-skill
codex plugin add ffmpeg-skill@ffmpeg-skill
```

The plugin starts the program with `npx`, so it needs Node 18 too, and FFmpeg.

For an app without a shell, the README gives this MCP block. Put your own folder in place of the Mac path:

```json
{"mcpServers": {"ffmpeg-skill": {
  "command": "npx", "args": ["-y", "ffmpeg-skill", "mcp"],
  "env": {"FFMPEG_SKILL_ROOTS": "/Users/me/Movies"}}}}
```

`FFMPEG_SKILL_ROOTS` names the folders it may read and write. Leave it out and all are allowed, so we would set it. Version 5 lists four tools: `edit`, `make_short`, `look` and `tool`, which runs any of the 41 by name. Our guide to [adding an MCP server to Claude Code](/blog/how-to-add-an-mcp-server-to-claude-code/) covers scopes.

## What can you ask it to do?

Ask in plain words, with several wishes at once. The README's own example is "Cut the pauses, make it vertical, add captions."

**Take the dead air out.** For a talk, the agent can call `make short`. It takes out pauses and ums, keeps a face in the frame, lights the captions word by word and sets the loudness.

<figure class="mg" data-scene="filmreel"><img src="/blog/assets/media/claude-code-ffmpeg-skill-video-editing/filmreel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a mint film reel unspools a strip of soft white frames. A pair of blue scissors snips two quiet gaps out of the strip, the ends join, and a yellow tag on the shorter clip reads dead air out. Tapping the reel runs the cut again."><figcaption>The single silence tool keeps 0.2 s on each side of speech by default. Its help text, version 5.5.2.</figcaption></figure>

**Turn wide into tall.** `--frame 9:16` makes an upright picture from a 16:9 one and follows a face. If there are several, it takes the one that fills most of the picture. Add `--bars` to keep the whole picture.

<figure class="mg" data-scene="projector"><img src="/blog/assets/media/claude-code-ffmpeg-skill-video-editing/projector.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky projector throws a wide yellow screen, and a lilac tag under it reads 16:9. The screen narrows and stretches upward until it stands tall, and the tag changes to 9:16. Tapping the projector flips the screen between wide and tall."><figcaption>From 720p up, the 9:16 frame comes out at 1080×1920. ffmpeg-skill changelog, 5.0.0.</figcaption></figure>

**Burn your own captions.** `edit --captions talk.srt` puts them on the picture. The single `caption` tool says "caption text unchanged" when it burned the cues exactly as given.

<figure class="mg" data-scene="captioncard"><img src="/blog/assets/media/claude-code-ffmpeg-skill-video-editing/captioncard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, three soft white caption cards drop into place one at a time under a blue video frame, reading word, by and word. A mint stamp then lands beside them reading caption text unchanged. Tapping the frame drops the cards again."><figcaption>The caption tool says caption text unchanged when the cues burn exactly as given. Source code, version 5.5.2.</figcaption></figure>

**Set the loudness.** Ask for the sound of `talk.mp4`, cleaned, without the silence at both ends, at -16 LUFS. The call behind it:

```bash
ffmpeg-skill edit talk.mp4 -o episode.mp3 --trim --clean --lufs -16
```

## How does the agent check its own edit?

The program opens each file it wrote and measures it. The README lists size and shape, length, frame rate, and whether the sound is there and as loud as it should be. What it cannot measure "is reported as not measured".

Numbers do not tell you whether a cut feels right. So the routine is: install the skill, ask in plain words, check the file. To fix it by hand, `npx ffmpeg-skill review talk.mp4` opens an editor in your browser.

## What stays on your computer?

The editing does. [`SECURITY.md`](https://github.com/kajisho5/ffmpeg-skill/blob/main/SECURITY.md), read 28 Dec 2026, says "Nothing you edit ever leaves your machine". The network is for installing.

It reads the files you name and writes the output, sometimes with a picture beside it. It also keeps what it heard and saw in a cache folder; `FFMPEG_SKILL_CACHE=off` keeps nothing. It refuses web addresses, playlists, pipes and devices as input, and does not replace a file without `--overwrite`.

Our view: your agent still talks to its model provider, so a picture or transcript it reads goes into that conversation.

## What if you installed version 4?

Run setup again. It replaces the old skill folder, so first copy out anything you added there:

```bash
npx ffmpeg-skill@latest setup
```

The project's [change notes](https://github.com/kajisho5/ffmpeg-skill/blob/main/docs/changes-5.0.md) list what else to change:

- **MCP settings:** `python3` with `mcp/server.py` is gone. Use the block above.
- **Scripts:** `python3 scripts/cut.py` is now `ffmpeg-skill cut`.
- **Speech:** the program no longer uses your old speech engine by itself. Run `setup speech`, or name another listener in `FFMPEG_SKILL_LISTENER`.
- **Saved plans:** a version 4 plan is refused, with the call that makes a new one.

## Is there another open source option?

Yes, for picking clips. [AutoClip](https://github.com/zhouxiaoka/autoclip), MIT licensed with 25,433 GitHub stars on 28 Dec 2026, calls itself "local-first AI clipping for podcasts, interviews, and gaming streams". Not sure you need a terminal at all? See [can Claude edit videos](/blog/can-claude-edit-videos/). For game footage, there is our [GTA 6 clipping farm guide](/blog/gta-6-clipping-farm/).

## Can a team of agents run the whole edit?

It can, if you split the job: one agent cuts, one captions, one checks the exports, and you approve what gets posted. [Munder Difflin](https://harnessmd.com/download?src=claude-code-ffmpeg-skill-video-editing&cta=end) is free and open source. It runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/), or browse more [guides](/blog/topics/guides/).

<link rel="stylesheet" href="/blog/assets/media/claude-code-ffmpeg-skill-video-editing/motion.css"><script defer src="/blog/assets/media/claude-code-ffmpeg-skill-video-editing/motion.js"></script>
