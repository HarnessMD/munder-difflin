---
title: "Claude for Blender: How to Connect It, What It Can Make and How to Stay Safe"
seoTitle: "Claude for Blender: Setup, Safety and 3 Prompts"
description: "Claude for Blender: two ways to connect Claude to your scene and who makes each, what it can make, what it runs on your computer, and three requests to copy."
date: 2027-01-02
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude for blender"
secondaryKeywords: ["claude blender", "blender mcp claude", "blender ai", "can claude use blender", "can claude make 3d models"]
tags: ["Guides", "MCP", "creators"]
faq:
  - q: "Is Claude for Blender free?"
    a: "Anthropic's tutorial, read 27 Dec 2026, says the Blender connector works on any Claude plan, including Free. Blender itself is free."
  - q: "Does Claude work with Blender in the browser?"
    a: "No. Anthropic's tutorial says the connector needs Blender running on the same machine as Claude, so it requires the Claude desktop app."
  - q: "Do I need to know Python?"
    a: "No. Anthropic's tutorial says you describe what you want, and Claude writes and runs the Python. You can ask to see the code first."
  - q: "Is the Blender connector made by Anthropic?"
    a: "No. Anthropic says the Blender developers created it, and Claude's marketplace lists Blender Lab as the maker. Other AI models can use it too. MCP for Blender is a separate community project, and its README says it is not made by Blender."
  - q: "Does MCP for Blender collect data?"
    a: "Yes. Its README, read 27 Dec 2026, says that by default it sends an anonymous usage record, such as the tool name, timing and versions. Prompts, code and screenshots are collected only if you opt in. The environment variable DISABLE_TELEMETRY=true turns all of it off."
---

For creators and small studios: yes, Claude can use Blender. Claude for Blender is a connector, made by the Blender developers, that links the Claude desktop app to your open scene. You describe a change, and Claude writes and runs the Python. Work on a copy, and read the code before it runs. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-for-blender&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Which Claude Blender connector should you pick?

Start with the one from the Blender developers. A community project has a similar name, but it is separate. From the makers' pages and Classmethod, read 27 Dec 2026:

| | Blender connector | MCP for Blender |
| --- | --- | --- |
| Made by | [Blender Lab](https://claude.com/marketplace/plugins/blender), marked verified in Claude's marketplace | An independent developer; "not made by Blender", says its [README](https://github.com/ahujasid/mcp-for-blender) |
| You need | The Claude desktop app and Blender 5.1 or later, says [Classmethod's hands on test](https://dev.classmethod.jp/en/articles/claude-blender-connector-desktop-and-code/); [Anthropic's tutorial](https://academy.claude.com/tutorials/using-the-blender-connector-in-claude) says 4.2 | An AI app it supports, such as Claude's desktop app, Blender 3.0 or newer, Python 3.10 or newer, and an installer called uv |
| Named uses | Explain a setup, change many objects at once, clear unused data, add tools to Blender's interface | Modelling, materials, animation and rigging, plus Poly Haven and Sketchfab assets |
| Cost | Works on any Claude plan, Free included | Free, under GPL 3.0 since version 2.4.0; a paid [Premium](https://www.mcp-for-blender.com/premium) is optional |

Our view: pick the community one when you want its asset libraries or model generators. Don't run both at once: each uses port 9876 by default.

## How do you connect Claude to Blender?

Add the connector in Claude, then an add on in Blender. Anthropic's tutorial, read 27 Dec 2026, gives these steps; the version check and step 5 are ours:

1. **In the Claude desktop app,** browse connectors, search for Blender and add it.
2. **Open the Blender MCP Server page,** linked from the tutorial, next to your Blender window. Check the Blender version it asks for first.
3. **Drag the install link into Blender.** Allow the lab extension repository when asked. Then drag the same link in a second time, which installs the add on.
4. **Start it.** Open your project, then **Edit > Preferences > Add-ons**. Find BlenderMCP (Classmethod's test shows it as MCP), enable it and click to start the MCP server. You start the connection from Blender each time you work.
5. **Ask something harmless,** such as "List the objects in my open scene."

<figure class="mg" data-scene="bridge"><img src="/blog/assets/media/claude-for-blender/bridge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two tables stand apart, one with a computer and an agent, one with a camera and a grey cube on a grid. Half a bridge folds out from each side, labelled connector in Claude and add on in Blender, and they stop just short of each other. A creator presses a button labelled start MCP server, the halves lock, and the agent runs across and turns a grey cube into a stool. Tapping the scene plays it again."><figcaption>Two halves, then the button: start MCP server.</figcaption></figure>

**For the community version,** the README gives one command that sets up both sides. It downloads a script and runs it, so read it first or use the manual steps there. Then quit Claude fully and reopen it.

## What can Claude make in Blender, and what can't it?

It can build and change what Blender's Python reaches. [Anthropic's post](https://www.anthropic.com/news/claude-for-creative-work) of 28 Apr 2026, updated 1 May, gives three examples: debug a scene, change many objects at once, and add new tools to Blender's interface.

The limits, from the makers' pages read 27 Dec 2026:

* **It works on the open scene.** With the Blender connector, changes reach your file when you save in Blender.
* **Big jobs may need smaller steps,** says the community README.
* **Model generators are extra.** In MCP for Blender, services such as Meshy and Tripo make the model, on your own key or Premium.

Our view: good first jobs are a tidy up, a rough layout and a small tool. A finished character is not one.

## Is it safe to let Claude run code in Blender?

Treat it with care: Claude runs Python in Blender, on your computer. Blender's own page, [as quoted by Classmethod](https://dev.classmethod.jp/en/articles/claude-blender-connector-desktop-and-code/) in April 2026, warns that its server runs AI code "without any guards in place to protect your data from removal or being sent to a remote location." The community README says that by default the AI can run any Python code too, and tells you to always save first. Its safe mode, off by default, checks each script and blocks risky code, such as reading files directly, starting other programs or using the network.

With either connector:

1. **Protect the original.** Use **File > Save As** with a new name, in the same folder so linked images still load. Don't use Save Copy for this: [Blender's manual](https://docs.blender.org/manual/en/latest/files/blend/open_save.html) says it returns you to editing the original. A copy protects the scene, not your other files.
2. **Read it first.** Ask for the plan and the Python before it runs. Can't follow it? Ask what each part does.
3. **Refuse surprises.** Say no if it wants other files, the web or another program and you didn't ask.
4. **Make Claude ask.** Where you have them, choose Manual approval and, on the connector's Permissions tab, "Always ask". Anthropic is [rolling the second out gradually](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) on paid plans.
5. **Look, then save.** Orbit the scene before you save.

Client work? Check [what Claude keeps from your chats](/blog/does-claude-train-on-your-data/) first.

<figure class="mg" data-scene="dome"><img src="/blog/assets/media/claude-for-blender/dome.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A creator lowers a glass dome labelled the original over a small model house. A machine presses out a second house labelled a copy. An agent brings a long paper script, and the creator runs a magnifying glass along it, with the label read it first, before handing it back. The copy gets a new roof and a chimney while the house under the dome stays the same. Tapping the scene plays it again."><figcaption>Work on a copy, never the original.</figcaption></figure>

## Three requests to copy

We wrote these. The first and third start from examples in Anthropic's tutorial.

**1. Tidy a messy scene.**

```text
Look at my open scene. Do not change anything yet.
List each object, material and collection with a default or misleading name, and the name you suggest.
Then wait for my yes. Before you rename anything, show me the Python.
```

"Cube.001" might become "chair", and "Cube.002" "desk lamp". **Your check:** click five objects. Do the names fit?

<figure class="mg" data-scene="tags"><img src="/blog/assets/media/claude-for-blender/tags.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A chair, a lamp, a plant and a mug stand on a shelf with grey tags, two of them reading Cube.001 and Cube.002. An agent walks along and holds a new mint tag beside each, two of them reading chair and desk lamp, then stops at the creator, with the label wait for my yes. The creator nods, the grey tags drop and the mint tags snap on. Tapping the scene plays it again."><figcaption>Names first, changes after your yes.</figcaption></figure>

**2. Block out a set.**

```text
In a new collection called Blockout, build a [small coffee corner] from simple shapes: [a counter, two stools, a shelf].
Use real sizes in metres. Do not touch any other collection.
Show me the plan and the Python first. At the end, list each object with its size.
```

**Your check:** measure one object.

**3. Find what slows the render.**

```text
List the ten meshes with the most polygons, with the count and how large each looks from the active camera.
Say which I could simplify. Change nothing.
```

**Your check:** switch off the top one's camera icon, Disable in Renders, in the Outliner and render again.

## When is it the wrong tool?

When you want a part to print and don't use Blender. [Claude 3D Builds](/blog/claude-3d-builds/) makes those in a Claude chat. For props from a text script, see [what Sculta is](/blog/what-is-sculta/).

## When the job is bigger than one scene

[Munder Difflin](https://harnessmd.com/download?src=claude-for-blender&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Anthropic: [Claude for Creative Work](https://www.anthropic.com/news/claude-for-creative-work), [Using the Blender connector in Claude](https://academy.claude.com/tutorials/using-the-blender-connector-in-claude)
* Classmethod: [hands on test of the connector](https://dev.classmethod.jp/en/articles/claude-blender-connector-desktop-and-code/), 30 Apr 2026
* MCP for Blender, community project: [repository and README](https://github.com/ahujasid/mcp-for-blender)
* Blender: [manual, opening and saving](https://docs.blender.org/manual/en/latest/files/blend/open_save.html)

<link rel="stylesheet" href="/blog/assets/media/claude-for-blender/motion.css"><script defer src="/blog/assets/media/claude-for-blender/motion.js"></script>
