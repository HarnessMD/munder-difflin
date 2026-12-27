---
title: "Claude 3D Builds: which plans, what it exports, and what it can't do"
seoTitle: "Claude 3D Builds: Plans, Exports, Limits and a Prompt"
description: "Claude 3D Builds designs parts you can print. Which plans have it, STL, 3MF and STEP exports, a prompt to copy, and what to check before you sell one."
date: 2026-12-26
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude 3d builds"
secondaryKeywords: ["ai cad", "claude cad", "claude 3d builds export stl", "claude 3d printing", "ai cad for 3d printing"]
tags: ["Guides", "Claude", "solopreneurs"]
faq:
  - q: "Is Claude 3D Builds free?"
    a: "No. Anthropic's help page, read 26 Dec 2026, says it is available in beta on the Pro, Max and Ultra plans. A design counts toward your plan's usage limits and uses more than a typical chat."
  - q: "Can Claude 3D Builds export STL files?"
    a: "Yes. The help page, read 26 Dec 2026, lists three export formats: STL, 3MF and STEP. Meshes, such as scans and sculpted figures, can't be exported as STEP."
  - q: "Can I open my own CAD file in Claude 3D Builds?"
    a: "Yes. Drag a STEP, STL, 3MF or OBJ file onto an open design, or attach it in a chat, where DXF and SVG work too. STEP files can be up to 400 MB. For other CAD formats, Anthropic says to export a STEP file from your CAD program first. Help page read 26 Dec 2026."
  - q: "Does Claude 3D Builds work on a phone?"
    a: "Yes, on iOS and Android, but Anthropic says it works best on the web or in Claude Desktop. iPhone, iPad and Safari need iOS or Safari 26.2 or later. Help page read 26 Dec 2026."
  - q: "Can I trust the stress test?"
    a: "Only as a first look. Anthropic calls it an estimate and says a design that passes can still fail. It checks one part at a time and doesn't account for joints, tipping or sudden impacts. Help page read 26 Dec 2026."
---

Claude 3D Builds is AI CAD inside a Claude chat: you describe a part, and Claude makes a 3D model you can edit and print. Fit, strength, safety and your right to sell are yours to check. In the UK, the EEA and Switzerland, Anthropic's consumer terms rule out business use. Checked 26 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-3d-builds&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What should you ask Claude 3D Builds for?

Ask for one part, with its job, its sizes and how you'll make it. Those are the three things Anthropic's [help page](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds), read 26 Dec 2026, tells you to include. Fill in the brackets and paste this into a chat:

```text
Use 3D Builds to design [the part, for example a hook for headphones].

What it is for: [the job, and who will use it]
Sizes it must fit: [each one in mm, measured with a caliper]
What it must hold: [the weight, and where it sits]
How I will make it: [printer model and material]

1. Before you start, ask me for any size or load you still need.
2. Add a stress test for the part that carries the weight.
3. Tell me which sizes I can change myself, and where.
4. List every size I should measure on the printed part.
5. List what your stress test leaves out.
```

* **Add a picture.** You can attach a photo or a sketch.
* **Expect a wait.** A first design usually takes several minutes, and complex ones take longer.
* **Fix one spot.** Click "Change", circle it and say what's wrong. For an exact size, open **Parts** and type the number.

<figure class="mg" data-scene="ask"><img src="/blog/assets/media/claude-3d-builds/ask.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A grey blob floats beside a monitor. Three yellow notes land one after another: what it is for, sizes it must fit, how you will make it. With each note the blob becomes more like a hook, until a finished green hook clips onto the edge of a desk and a pair of headphones swings from it. Tapping the scene plays it again."><figcaption>Three facts turn a vague shape into a part. Based on Anthropic's help page, read 26 Dec 2026.</figcaption></figure>

## Which plans include Claude 3D Builds?

Pro, Max and Ultra, in beta. Anthropic [announced it](https://claude.com/changelog/design-3d-parts-in-claude) on 21 Dec 2026 for the web, the desktop app, iOS and Android. The help page, read 26 Dec 2026, adds three things to know first:

* **A setting must be on.** In **Settings > Capabilities**, turn on **Cloud code execution and file creation**. In the newer layout it is called **Create and edit files**.
* **It uses more of your limit than a typical chat.** Measure before you start.
* **Use a computer for big designs.** Large ones can be slow or fail to open, especially on phones.

## What can Claude 3D Builds export?

STL, 3MF and STEP. Click "Share", then "Export", and pick by what happens next. Uses are from the help page, read 26 Dec 2026:

| File | Use it for | Watch out for |
| --- | --- | --- |
| 3MF | 3D printing with colors and print settings | Check those settings in your slicer |
| STL | Most 3D programs | Carries the shape only |
| STEP | Opening the design in other CAD programs | No feature history, and no meshes |

Meshes include scans and sculpted figures, so a sculpted figurine can't leave as STEP. If a manufacturer asks for STEP, settle that before you design.

<figure class="mg" data-scene="export"><img src="/blog/assets/media/claude-3d-builds/export.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A loading dock with three doors named STL, 3MF and STEP. Three green hooks roll through all three. Then a sculpted cat bust passes through STL, a second passes through 3MF, and a third stops at the STEP door, which stays shut with the label no meshes. Tapping the scene plays it again."><figcaption>Scans and sculpted figures can't leave as STEP. Anthropic's help page, read 26 Dec 2026.</figcaption></figure>

To print, open **Build it**, choose your printer and click "Download 3MF". Then open the file in your slicer, the software that prepares a model for printing.

## Can you sell a part it designed?

It depends on where you live. Claude's individual plans run on Anthropic's consumer terms, which differ by region. All read 26 Dec 2026:

* **UK, EEA and Switzerland.** The [UK](https://www.anthropic.com/legal/archive/b89e4193-277c-439a-9b0f-a19bdba17459) and [EEA and Swiss](https://www.anthropic.com/legal/archive/0f45e110-a632-4f9f-aaff-e140065a80d7) terms say you agree not to use the services "for any commercial or business purposes". Ask Anthropic before you sell.
* **The main version.** In our reading of [these terms](https://www.anthropic.com/legal/consumer-terms), usually yes. They assign you Anthropic's rights "if any" in what Claude makes, as long as you follow the terms. They give no warranty that a design doesn't infringe somebody else's rights, and you agree to cover Anthropic's losses from claims over products you make with it.

This is not legal advice. Then check three things:

* **Whose idea is it?** Claude is designed to decline copyrighted characters, weapons and weapon parts, props and replicas included. Don't count on it to spot every protected design.
* **Does a beta count as evaluation?** The terms keep use "for evaluation purposes" personal and non commercial. Ask Anthropic before a product line depends on 3D Builds.
* **Is it for children?** If a US children's product safety rule covers a product meant mainly for children 12 or younger, its US maker or importer needs a test by a lab the CPSC accepts, and must issue a written certificate. A testing exemption doesn't remove the certificate. Some general use products need one too. The rule is 16 CFR part 1110, from the [CPSC](https://www.cpsc.gov/Business--Manufacturing/Testing-Certification/Childrens-Product-Certificate), the product safety regulator, read 26 Dec 2026.

## What must you check by hand before you sell it?

Fit, load and harm, on a printed part and not on the screen. This list is ours; the limits in it are from Anthropic's help page, read 26 Dec 2026.

1. **Fit.** Print one and measure it with a caliper. Try it on the real object.
2. **Load.** Hang more than the real weight on it, in the material you'll sell. The stress test checks one part at a time. It doesn't account for joints, tipping or sudden impacts, and may not fully account for infill, how solid the print is inside.
3. **Harm.** If a failure could hurt someone, get a qualified person to review the part. That is Anthropic's own advice.
4. **Instructions.** If you edit by hand, the steps in **Build it** can go out of date. Click "Update".
5. **Secrets.** A STEP file can keep a little data from a part you deleted. If that part is confidential, share STL or 3MF.

<figure class="mg" data-scene="check"><img src="/blog/assets/media/claude-3d-builds/check.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left a monitor shows a hook with a tick, labelled stress test: an estimate. On the right an agent hangs one, two, then three weights on the real printed hook, labelled your own load test. At the third weight the hook slips off the desk, and the agent catches it and measures it with a caliper. The tick on the monitor stays. Tapping the scene plays it again."><figcaption>A pass on screen is an estimate. Anthropic's help page, read 26 Dec 2026.</figcaption></figure>

## When is it the wrong tool?

When a failure could injure someone and you have nobody qualified to review the part. Our view on two more:

* **You need the editable history of a CAD file.** STEP carries the shapes, not the steps that made them.
* **The part already exists.** Buying a standard bracket beats designing one.

## Who does the rest of the shop work?

[Munder Difflin](https://harnessmd.com/download?src=claude-3d-builds&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. It doesn't design parts itself. See [AI for a small online shop](/blog/ai-for-ecommerce/) for product pages, [can Claude edit videos](/blog/can-claude-edit-videos/) for product clips, and [all guides](/blog/topics/guides/).

## Sources

All read 26 Dec 2026.

* Anthropic, [Get started with Claude 3D Builds](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds), [changelog entry of 21 Dec 2026](https://claude.com/changelog/design-3d-parts-in-claude) and consumer terms ([main version](https://www.anthropic.com/legal/consumer-terms), [UK](https://www.anthropic.com/legal/archive/b89e4193-277c-439a-9b0f-a19bdba17459), [EEA and Swiss](https://www.anthropic.com/legal/archive/0f45e110-a632-4f9f-aaff-e140065a80d7))
* US Consumer Product Safety Commission, [Children's Product Certificate](https://www.cpsc.gov/Business--Manufacturing/Testing-Certification/Childrens-Product-Certificate)

<link rel="stylesheet" href="/blog/assets/media/claude-3d-builds/motion.css"><script defer src="/blog/assets/media/claude-3d-builds/motion.js"></script>
