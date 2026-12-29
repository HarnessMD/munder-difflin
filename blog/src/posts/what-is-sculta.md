---
title: "What Is Sculta? The Free 3D Tool for AI Agents, Now MIT Licensed"
seoTitle: "Sculta: What It Is, the New MIT License, Safe Download"
description: "Sculta is a free program that turns a short script into 3D files for AI agents. What v0.6.0 changed, the new MIT license, and where to download it safely."
date: 2026-12-15
updated: 2026-12-29
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "what is sculta"
secondaryKeywords: ["sculta", "sculta 3d", "sculta mcp", "sculta-3d npm", "sculta download", "sculta github"]
tags: ["Concepts", "Open Source", "MCP", "Skills"]
faq:
  - q: "Is Sculta free?"
    a: "Yes. Since v0.6.0 of 28 Dec 2026 its code is under the MIT License. It needs no account and no API key. The npm package, sculta-3d, carries the same license."
  - q: "Is sculta.cc the official Sculta site?"
    a: "No. The project's README, read 29 Dec 2026, names that site as not affiliated with Sculta and warns not to run programs from sites like it. The official places are the GitHub releases page and the npm package sculta-3d."
  - q: "Can I use Sculta in a commercial product?"
    a: "From v0.6.0 on, yes, closed source products included, as long as you keep the copyright and license notice, say the release notes. Older versions stay under the license they came with, so check which one you have. This is not legal advice."
  - q: "Can Sculta animate a model or make a video?"
    a: "No. It builds still 3D objects and still previews. Its turntable option saves a turn around the object as separate pictures. For rigging and animation, the README points to BoneDry, another project by the same maker."
  - q: "How do I add Sculta to Claude Code?"
    a: "Download and check v0.6.0, put its two programs on your PATH and make a folder for your 3D files. Then run the `claude mcp add` command from this page. It adds the server for all your projects and keeps it inside that folder."
---

Sculta is a free program that turns a short text script into a 3D object file, so an AI agent can build parts and props without Blender. Since v0.6.0 of 28 Dec 2026 it is under the MIT License. It makes still objects, no animation or video. Its maker is [wrong-nebula](https://github.com/wrong-nebula/sculta), not us. Checked 29 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-sculta&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Where do you download the real Sculta?

**From its GitHub releases page or from npm, as `sculta-3d`.** You can also build it from the source code. The [v0.6.0 README](https://github.com/wrong-nebula/sculta/blob/v0.6.0/README.md), read 29 Dec 2026, says there are no other official places. It names one site, sculta.cc, as not connected to the project and warns not to run programs from sites like it.

On a Mac with Apple silicon:

1. Download `sculta-macos-aarch64.tar.gz` from the [v0.6.0 release page](https://github.com/wrong-nebula/sculta/releases/tag/v0.6.0). Linux and Windows files are there too.
2. Check it before you unpack it:

```bash
shasum -a 256 sculta-macos-aarch64.tar.gz
```

3. Compare the result with `11931dc683487fd4a494975b23c4d63b44dd5b50ab285766d333528525a4b148`, the value on the release page, read 29 Dec 2026. If it differs, stop.
4. Unpack it, put `sculta` and `sculta-mcp` on your PATH, and run `sculta spec` to see the script format.

The README also has a one line installer, and a line to paste into your coding agent. Neither line pins a release. With npm, use `Node.js` 18 or newer and name the version. This example starts the server without a folder limit unless you set SCULTA_MCP_ROOT: `npx -y -p sculta-3d@0.6.0 sculta-mcp`.

## What changed in v0.6.0?

**The license, and files that come out the same every time.** From the [release notes](https://github.com/wrong-nebula/sculta/releases/tag/v0.6.0) of 28 Dec 2026:

* **MIT instead of GPL 3.0 or later.** You can use it, change it and ship it in closed source products if you keep the copyright and license notice. v0.5.1 and earlier keep the license they came with.
* **Same script, same file.** `hull` and `imprint` could write a different file on each run. Now they don't.
* **No more gaps from thin triangles.** They could be dropped from GLB files, which left open edges.
* **Before you update from v0.5.1:** automatic texture layouts changed, so bake textures again if you painted on them. Saved checksums for scripts with `hull` or `imprint` need an update too.

Three releases came just before it, on 24 and 25 Dec. They added more kinds of gears, your own fonts for 3D text, PDF drawings and previews with a ground shadow.

## What does Sculta do?

**It reads a few lines of text and writes a solid 3D object.** You describe a shape, such as a box minus a cylinder with four holes. In strict mode, the default of the command line program, it refuses a result that isn't a clean solid instead of saving a broken file. You get:

* **3D files:** GLB, STL, STEP, 3MF, OBJ, USDZ and more. It also converts between 20 formats.
* **A PNG preview:** one view or four.
* **A technical drawing** with dimensions, as SVG or PDF.

<figure class="mg" data-scene="script"><img src="/blog/assets/media/what-is-sculta/script.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a soft white code card headed flange.sculta types three lines one by one: flange = box(4, 2, 0.4), then | cut(cyl(0.5, 1)), then | cut(cyl(0.25, 1), at=[...]). Beside it a lilac plate drops in, a round hole is cut through its centre, then four small holes near its corners. A row of chips pops in under the plate: GLB, STL, STEP, 3MF, OBJ, PNG, SVG. A tag reads Illustration, not Sculta output. Tap the card to build it again."><figcaption>A shortened version of the flange example in Sculta's README. Illustration, not Sculta output.</figcaption></figure>

It runs on the processor, with no graphics card and no AI model inside. Curves are built from many small flat faces.

## What can Sculta not do?

**It has no characters, video or voice, and it doesn't animate.** It is made for objects: brackets, gears, enclosures, props and 3D text. The nearest thing to motion is a turntable option, which saves a turn around the object as separate pictures. For rigging and animation the README points to BoneDry, and for lighting and rendering to Jolteon, two other projects by the same maker.

<figure class="mg" data-scene="objects"><img src="/blog/assets/media/what-is-sculta/objects.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a yellow badge reads CPU only above two open trays. Chips fall into a mint tray labelled Objects: parts, props, 3D text, enclosures, gears. Other chips fall into a lilac tray labelled Not this tool: animation, characters, video, voice. Tap a tray to fill it again."><figcaption>Objects in; animation, characters, video and voice out.</figcaption></figure>

## How does Sculta compare with Blender?

**In the maker's own tests, AI models got simple parts right more often with Sculta, and with less text.** The [tests](https://github.com/wrong-nebula/sculta/blob/main/docs/BENCHMARKS.md) covered Sculta versions through v0.5.0. The maker hasn't repeated them for v0.6.0. Blender 5.3 ran Python scripts without a window.

| The maker's figures | Blender 5.3 | Sculta |
| --- | --- | --- |
| Right within three tries, 67 paired trials, 12 AI models | 79.1% | 95.5% |
| Text the models wrote, in tokens | 294,661 | 84,551 |
| Size | 953 MB | about 5.7 to 7.2 MB |

The tests were six small objects, among them a flange, a nut and a mug. They say nothing about scenes, characters or film, where Sculta isn't the tool. For more on this kind of work, see [what Claude can build in 3D](/blog/claude-3d-builds/).

<figure class="mg" data-scene="turntable"><img src="/blog/assets/media/what-is-sculta/turntable.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a lilac plate with a round centre hole and four small corner holes turns slowly on a sky disc, shown in three quarter view. A yellow tag reads PNG preview and a small tag reads Illustration, not Sculta output. Drag the plate, or use the arrow keys, to turn it."><figcaption>A flange like the one in the maker's tests. Illustration, not Sculta output.</figcaption></figure>

## How do you give Sculta to your agents?

**Add it as an MCP server and fence it into one folder.** New to the term? Read [what an MCP server is](/blog/what-is-an-mcp-server/). For Claude Code, after the download above:

```bash
mkdir -p ~/Documents/3d
claude mcp add --scope user sculta -- sculta-mcp --root ~/Documents/3d
```

`--root` keeps the server's reading and writing inside that folder. The maker recommends it whenever an agent reads content you don't fully trust. Then ask in plain words: "Make a desk lamp with Sculta, and save lamp.glb and a PNG preview, lamp.png, in ~/Documents/3d."

In Munder Difflin, agents that run on Claude Code can use what you add to Claude Code. **Capabilities**, under **Installed**, shows what it found on your computer. Our public [capabilities list](https://github.com/HarnessMD/awesome-agent-capabilities) still pins v0.4.7, so for v0.6.0 use the checksum above.

<figure class="mg" data-scene="flow"><img src="/blog/assets/media/what-is-sculta/flow.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, three cards joined by a dashed ink path with a yellow dot moving along it. Card 1 is a folder labelled skills folder holding a file labelled SKILL&#46;md. Card 2 is a panel headed Capabilities with tabs Marketplace, Installed and Who has what; Installed is yellow and shows a row reading sculta with a chip reading skill. Card 3 reads an agent and sends out two file chips, lamp.glb and lamp.png. A label reads Illustration of the flow, not the app. Tap to step through."><figcaption>Sculta also comes as a skill for your skills folder. Illustration of the flow, not the app.</figcaption></figure>

The [skill file](https://github.com/wrong-nebula/sculta/blob/v0.6.0/skills/sculta/SKILL.md) teaches an agent the script format. Before you add any skill, use our checklist on [checking an agent skill](/blog/check-agent-skill-before-install/).

## Sculta at a glance

| Item | Detail |
| --- | --- |
| Maker | [wrong-nebula](https://github.com/wrong-nebula), not connected with us |
| License | MIT since v0.6.0 |
| First published | 2 Dec 2026 |
| Newest release | v0.6.0, 28 Dec 2026 |
| Stars on GitHub | 41,122 on 28 Dec 2026 |
| Contributions | Through GitHub issues; pull requests are off |

[Munder Difflin](https://harnessmd.com/download?src=what-is-sculta&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

<link rel="stylesheet" href="/blog/assets/media/what-is-sculta/motion.css"><script defer src="/blog/assets/media/what-is-sculta/motion.js"></script>
