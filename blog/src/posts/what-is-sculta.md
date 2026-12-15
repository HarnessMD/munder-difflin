---
title: "What Is Sculta? The Text to 3D Tool AI Agents Use, Explained"
description: "Sculta turns a short text script into GLB, STL or STEP 3D files for AI agents. What it does, its limits, the GPL licence and how to try v0.4.7 safely."
date: 2026-12-15
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "what is sculta"
secondaryKeywords: ["sculta", "sculta 3d", "sculta mcp", "sculta-3d npm", "wrong-nebula sculta", "sculta github"]
tags: ["Concepts", "Open Source", "MCP", "Skills"]
faq:
  - q: "Is Sculta free and open source?"
    a: "Yes. The code is on GitHub at wrong-nebula/sculta under GPL 3.0 or later, per its README and LICENSE file, read 15 Dec 2026. It needs no account and no API key, and the npm package sculta-3d carries the same licence."
  - q: "Is Sculta made by Munder Difflin?"
    a: "No. Sculta is a third party open source project by wrong-nebula, and we have no partnership with its makers. We list it in our public awesome-agent-capabilities list, pinned to v0.4.7 with SHA-256 values, since 14 Dec 2026."
  - q: "Can Sculta animate a model or make a video?"
    a: "No. Sculta builds still 3D objects and renders still PNG previews. Its README points to separate projects from the same maker for rigging, animation and rendering: BoneDry and Jolteon. Those are other tools, and this page does not cover them."
  - q: "Does Sculta need a GPU or an API key?"
    a: "No. The README describes a renderer that needs no GPU and a program that runs on the CPU in about 6 to 14 MB of memory, which are the author's figures. There is no model inside it and no key to set."
  - q: "How do I add Sculta to Claude Code?"
    a: "Put the checked v0.4.7 program on your PATH, then run claude mcp add with the name sculta, the double dash separator and sculta-mcp. Add --root and an existing folder so the server can only write there, a flag added in v0.4.7. Or save its `SKILL.md` in your skills folder."
---

Sculta is a free program that turns a short text script into a 3D object file, so AI agents can build parts and props without Blender. It is GPL licensed, runs on the CPU, and makes objects only: no animation, no video. It is a third party open source project by [wrong-nebula](https://github.com/wrong-nebula/sculta), not ours. Checked 15 Dec 2026.

**Why it matters to you:** your agents can now make a real 3D file in one tool call. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Download it, then browse our [capabilities list](https://github.com/HarnessMD/awesome-agent-capabilities), where Sculta is listed. New here? Start with [your first hour in Munder Difflin](/blog/your-first-hour-with-munder-difflin/).

## What is Sculta?

**Sculta is one small Rust program that reads a script and writes 3D files**. You describe a shape in a few lines (a box, minus a cylinder, with four holes) and it builds a watertight solid. The [README](https://github.com/wrong-nebula/sculta#readme), read 15 Dec 2026, lists what comes out:

* **3D files:** GLB, STL, STEP, 3MF and OBJ.
* **A PNG preview:** one view or four views, with a transparent background if you ask.
* **An SVG blueprint:** a dimensioned drawing of the part.

You can drive it four ways: a command line program, an MCP server with four tools (`eval`, `inspect`, `tx` and `export`), an npm package called `sculta-3d` that runs as WebAssembly, and a [`SKILL.md`](https://github.com/wrong-nebula/sculta/blob/main/SKILL.md) file that teaches an agent the script format. The scene below types a shortened version of the README's flange example, saved as `flange.sculta`. If MCP is new to you, our explainer on [what an MCP server is](/blog/what-is-an-mcp-server/) covers it.

<figure class="mg" data-scene="script"><img src="/blog/assets/media/what-is-sculta/script.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a soft white code card headed flange.sculta types three lines one by one: flange = box(4, 2, 0.4), then | cut(cyl(0.5, 1)), then | cut(cyl(0.25, 1), at=[...]). Beside it a lilac plate drops in, a round hole is cut through its centre, then four small holes near its corners. A row of chips pops in under the plate: GLB, STL, STEP, 3MF, OBJ, PNG, SVG. A tag reads Illustration, not Sculta output. Tap the card to build it again."><figcaption>A shortened version of the flange example in Sculta's README, read 15 Dec 2026. Illustration, not Sculta output.</figcaption></figure>

## Why did Sculta take off so fast?

**It promises agents a 3D tool that is tiny, fast and cheap on tokens**. The repo was created on 2 Dec 2026. At 18:50 UTC on 14 Dec it had 25,920 stars, 2,014 forks and 256 open issues, per the GitHub API. That is about 25.9K stars in 12 days. It was twelve days old then, which in open source is roughly the age of a carton of milk.

The README pitches it against running Blender without a screen. These are the author's own figures, not ours:

* **Size:** about 1.7 MB as a native program and 0.8 MB as WebAssembly, against 953 MB for Blender.
* **Speed:** 15.3 ms to build and export its 8 model test suite as GLB, against 1,306.8 ms for Blender 5.3. A four view PNG takes about 2.8 ms.
* **Tokens:** the MCP server's four tools cost about 900 tokens of schema.

Seven releases shipped between v0.4.1 on 2 Dec and [v0.4.7](https://github.com/wrong-nebula/sculta/releases/tag/v0.4.7) on 14 Dec, and the v0.4.7 notes tell users of the old `forma-3d` package to switch to `sculta-3d`. The README says it takes contributions through GitHub issues only: "Pull requests are disabled."

## What can Sculta do, and what can it not do?

**It makes objects: mechanical parts, props, enclosures, gears and 3D text**. The [`SKILL.md`](https://github.com/wrong-nebula/sculta/blob/main/SKILL.md) names gears, enclosures, brackets, threads, lofts and pipes. Its strict mode refuses a result that is not a clean solid instead of saving a broken file.

<figure class="mg" data-scene="turntable"><img src="/blog/assets/media/what-is-sculta/turntable.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a lilac plate with a round centre hole and four small corner holes turns slowly on a sky disc, shown in three quarter view. A yellow tag reads PNG preview and a small tag reads Illustration, not Sculta output. Drag the plate, or use the arrow keys, to turn it."><figcaption>That flange as a 3D object. Illustration, not Sculta output.</figcaption></figure>

**It does not animate, and it has no characters, video or voice**. Sculta builds still objects and still previews. For rigging and animation the README points to BoneDry, and for lighting and rendering to Jolteon, both separate projects by the same maker. A talking character or a finished reel is not this tool: Sculta is one part of the pipeline.

<figure class="mg" data-scene="objects"><img src="/blog/assets/media/what-is-sculta/objects.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a yellow badge reads CPU only above two open trays. Chips fall into a mint tray labelled Objects: parts, props, 3D text, enclosures, gears. Other chips fall into a lilac tray labelled Not this tool: animation, characters, video, voice. Tap a tray to fill it again."><figcaption>Objects in; animation, characters, video and voice out.</figcaption></figure>

**CPU only: no GPU, no model and no key.** The README gives about 6 to 14 MB of peak memory. One more limit: shapes are built from flat faces (a polyhedral kernel, in the README's words), so a curve is many small facets.

## How do you try Sculta safely?

**Pin one release, check its checksum, and skip the one line installers**. It changes every few days, so:

1. Download the file for your system from the [v0.4.7 release page](https://github.com/wrong-nebula/sculta/releases/tag/v0.4.7). Each CLI archive holds `sculta` and `sculta-mcp`, per the release notes.
2. Check it before you unpack it. On a Mac with Apple silicon:

```
shasum -a 256 sculta-macos-aarch64.tar.gz
```

   The result must match `5dad2c36edd2341759995ee164d1462e0f54d67aeedbf73d1cc2a4467e7ae554`, the value on the release page and in its `.sha256` file, read 14 Dec 2026. If it differs, stop. Our [listing](https://github.com/HarnessMD/awesome-agent-capabilities/pull/40) has the values for all five platforms.
3. Unpack it, put `sculta` on your PATH and run `sculta spec` to read the script format.

Do not use the README's curl into sh installer, and do not paste its "set up Sculta for me" line into your agent. Both run whatever is on the main branch that day. If you use npm instead, pin it: `npx -y -p sculta-3d@0.4.7 sculta-mcp`.

**The licence:** using Sculta and the files it makes is fine. Bundling its code inside your own product is a GPL 3.0 question, so read the [LICENSE](https://github.com/wrong-nebula/sculta/blob/main/LICENSE) or ask a lawyer first.

## How do Munder Difflin agents use Sculta?

**Any Munder Difflin agent on the Claude Code engine can use an MCP server or skill you add to Claude Code, so you can give it Sculta today**. It is not yet in the app's built in Capabilities catalog: the app is at 0.6.3, and Sculta's catalog entry is set to arrive with 0.6.4. The steps for now:

1. Install and check the program as above.
2. Give it to your agents one of two ways. Save the v0.4.7 `SKILL.md` as `~/.claude/skills/sculta/SKILL.md`, and every Claude Code agent picks it up at its next start. Or make the folder, then add the MCP server fenced to it. sculta-mcp will not start if the folder does not exist:

```
mkdir -p ~/Documents/3d
claude mcp add --scope user sculta -- sculta-mcp --root ~/Documents/3d
```

3. Open **Capabilities**. It has three tabs: **Marketplace**, **Installed** and **Who has what**. Open **Installed**. It lists the skills and MCP servers it finds on this machine, including ones the catalog does not list, and **Who has what** shows which agent has which.
4. Brief an agent in plain words: "Make a desk lamp with Sculta, and save lamp.glb and a PNG preview, lamp.png, in ~/Documents/3d."

<figure class="mg" data-scene="flow"><img src="/blog/assets/media/what-is-sculta/flow.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, three cards joined by a dashed ink path with a yellow dot moving along it. Card 1 is a folder labelled skills folder holding a file labelled SKILL&#46;md. Card 2 is a panel headed Capabilities with tabs Marketplace, Installed and Who has what; Installed is yellow and shows a row reading sculta with a chip reading skill. Card 3 reads an agent and sends out two file chips, lamp.glb and lamp.png. A label reads Illustration of the flow, not the app. Tap to step through."><figcaption>The skill goes in the skills folder, Capabilities lists it, an agent makes the files. Illustration of the flow, not the app.</figcaption></figure>

For more on how skills load, see our guide to [Claude Code skills](/blog/claude-code-skills/), and before you add any skill, our checklist on [checking an agent skill](/blog/check-agent-skill-before-install/).

## Sculta at a glance

| Item | Detail |
| --- | --- |
| What it is | A text to 3D modelling program for AI agents |
| Made by | [wrong-nebula](https://github.com/wrong-nebula), not affiliated with us |
| Licence | GPL 3.0 or later |
| Created | 2 Dec 2026 |
| Latest release | v0.4.7, 14 Dec 2026 (checked 15 Dec) |
| Stars, forks | 25,920 and 2,014 at 18:50 UTC on 14 Dec 2026 |
| Outputs | GLB, STL, STEP, 3MF, OBJ, PNG, SVG |

**Ready to give your agents a 3D tool?** [Download Munder Difflin](https://harnessmd.com/download), then browse the [capabilities list](https://github.com/HarnessMD/awesome-agent-capabilities) for Sculta and the rest.

<link rel="stylesheet" href="/blog/assets/media/what-is-sculta/motion.css"><script defer src="/blog/assets/media/what-is-sculta/motion.js"></script>
