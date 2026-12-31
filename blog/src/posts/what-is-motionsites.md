---
title: "What Is MotionSites? What Is Free, the Claude Skill and Client Work"
seoTitle: "What Is MotionSites? Free Parts, Claude Skill, Rights"
description: "MotionSites sells website designs with their AI prompts and gives away a Claude skill. What is free, how to add it, a prompt to copy and what clients may get."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "motionsites"
secondaryKeywords: ["motionsites ai", "motionsites claude skill", "is motionsites free"]
tags: ["Guides", "Skills", "creators", "founders"]
faq:
  - q: "Is MotionSites free?"
    a: "Partly. On 27 Dec 2026 the site had a page of free designs that need no plan, and its Claude skill was free on GitHub. On 30 Dec 2026, lifetime access to the full library cost $299, shown as half price for the New Year."
  - q: "Is MotionSites AI the same as MotionSites?"
    a: "Yes, on motionsites.ai: its terms use the name MotionSites AI for the operator. They also say motionsites.ai is the only official domain and that MotionSites has no link to other sites using the name."
  - q: "Can I get a refund from MotionSites?"
    a: "Usually not. Its refund policy, updated 30 Sep 2026, says purchases are generally non-refundable once delivered. It lists exceptions, such as a double charge, and asks you to write within 14 days of the charge."
  - q: "Do I need to code to use the MotionSites Claude skill?"
    a: "No. In the Claude app you upload a zip file and describe the page you want. To put the finished page online you still need a web host, and a developer helps if the page takes bookings or payments."
  - q: "Can I use MotionSites for client websites?"
    a: "Yes. The site's terms let you publish or sell websites you create with its prompts, and the skill's licence names client work. The terms forbid reselling the library's prompts."
---

MotionSites is a paid library of website designs, each with the prompt that builds it. Some designs are free, and so is its Claude skill. You may build and sell websites with them, but not resell the library's prompts. This page is for creators and founders who build with Claude and don't code. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-motionsites&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is MotionSites, and what do you get?

MotionSites is a website where you pick a finished design, copy its prompt and paste it into an AI tool such as Claude or Lovable. You start from a finished design, then swap in your words and your pictures.

Use [motionsites.ai](https://motionsites.ai/) itself: the maker says it is the only official domain.

<figure class="mg" data-scene="stage"><img src="/blog/assets/media/what-is-motionsites/stage.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a small bright theatre stage two agents roll in a complete set with an empty name board and a grey vase, labelled a finished design. An agent hangs lines of text on the board, labelled your words. A founder swaps the grey vase for a big yellow teapot, labelled your pictures, and the lamps come on. Tapping the scene plays it again."><figcaption>A finished design, then your words and your pictures.</figcaption></figure>

## Is MotionSites free?

Partly: some designs and the Claude skill are free, and the full library is paid. From the [pricing page](https://motionsites.ai/unlimited), the [free designs page](https://motionsites.ai/templates/free) and the [skill's page on GitHub](https://github.com/Motionsites-AI/claude-skill), read 27 Dec 2026, prices on 30 Dec 2026:

| What | Price | Good to know |
| --- | --- | --- |
| Free designs on the site | $0 | No plan needed |
| Claude skill | $0 | Three skills with 32 designs. Also works in Codex, Cursor and other agents, says the README |
| Lifetime Access | $299, once (next to a crossed out $599) | The full library. Final once access is granted. Lasts as long as the service exists |
| Lifetime Access + More | $399, once (next to a crossed out $799) | Adds paid skills, a course and a community |
| Prompt packs | $49, $99 or $149, once | 2, 5 or 10 prompt downloads |

Both lifetime prices carried a New Year offer of 50% off. Seen from India, both were a further 20% off. Three days earlier the page still sold plans for three months and for a year, so check it again before you pay.

* **Currency:** billing is in US dollars, also if you pay from India. Local taxes and payment fees are yours, say the [terms](https://motionsites.ai/terms).
* **Refunds:** purchases are [generally non-refundable once delivered](https://motionsites.ai/refund-policy), with a few exceptions. In the EU and UK, you agree at checkout to lose the 14 day right to withdraw, but keep your rights if the service is faulty.

So try the free skill before you pay.

## How do you add the MotionSites skill to Claude?

Upload it in the Claude app, or install it with two commands in Claude Code.

**In the Claude app**, per [Anthropic's help page](https://support.claude.com/en/articles/12512180-use-skills-in-claude):

1. On the skill's GitHub page, download one zip: `motionsites-web-builder` for a normal page, `cinematic-scroll-websites` for a film that plays as you scroll, or `walk-in` for a shop, gym or hotel.
2. In Claude, open Settings, then Capabilities, and turn on code execution and file creation (in the newer layout, "Create and edit files").
3. In the sidebar, click Plugins, Add, Upload plugin, and choose the zip. If you see Customize instead, go to Customize, Skills, +, Create skill, Upload a skill. Check the skill first (see below), then switch it on.

The help page includes the Free plan, but Anthropic's [developer docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) name paid plans for uploads, so look for the button in your account. On Team and Enterprise, an owner controls code execution and skills in the organization settings.

**In Claude Code**, this adds all three:

```text
/plugin marketplace add Motionsites-AI/claude-skill
/plugin install motionsites-web-builder@motionsites
```

Anthropic says to review a skill from a less trusted source before you turn it on: here are [eight checks](/blog/check-agent-skill-before-install/).

For your own film, Claude needs a picture and video tool, or your clips. Without them, the README says, you get a working site and a list of what to make.

## What prompt should you give Claude?

One that names your facts and makes Claude wait for your yes. The Web Builder skill tells Claude to keep going without a reply, so say it clearly:

```text
Use the motionsites-web-builder skill. Build ONE full page, not only the hero.
Business: [name and what you sell, in one line]
Visitor: [who]. The one thing they should do: [book, buy, call, write]
Facts you may use: [prices, address, hours, links]
My pictures: [attached files]
Never invent reviews, numbers, clients or prices. Write [MISSING] instead.
FIRST show me the design you picked, its link and a ten line plan. Wait for my yes.
Ask before you install anything, buy anything, use a paid tool, or change, overwrite, move or delete any file that was here before you started.
THEN build it. Check it at phone and desktop width. If you can't take screenshots, say so.
At the end, list: text you made up, the source of every picture, video and font, files that load from another server, and the size of each video.
Do not publish, upload or send anything. I do that myself.
```

## Can you use MotionSites designs for a client?

Yes, you may sell the website, but not the prompts from the library. Site and skill have separate rules:

<figure class="mg" data-scene="cake"><img src="/blog/assets/media/what-is-motionsites/cake.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At a sunny bakery counter a founder finishes a tall cake iced like a web page, and a client pays and carries it out, labelled sell the website. A second visitor points at the thick recipe book behind the counter and holds up a purse. The founder shakes their head and puts the book back on its shelf, labelled not the library's prompts. Tapping the scene plays it again."><figcaption>Sell the website, not the library's prompts.</figcaption></figure>

| From | You may | You may not |
| --- | --- | --- |
| The library ([terms](https://motionsites.ai/terms) of 22 Nov 2026) | Change it, then publish or sell the website | Resell or share the prompt text or source code itself |
| The skill's Web Builder examples and media | Build websites with the skill, also for clients | Resell or pass them on as a collection |
| The rest of the skill (MIT licence) | Use, change and sell it | Drop the copyright and licence text from copies or large parts of it |

If a client wants the prompt or MotionSites' source code, ask MotionSites first. This is not legal advice.

## What should you check before you publish?

Before you share the link, open the page on a real phone, on mobile data:

1. **Weight.** A film can be too heavy for a phone. The scroll skill aims for 15 MB of film or less on desktop, and a lighter copy for phones.
2. **Reduced motion.** Turn this setting on in your phone. The page should calm down but stay readable.

<figure class="mg" data-scene="reel"><img src="/blog/assets/media/what-is-motionsites/reel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent rolls a giant film reel up to a phone as tall as a door, and it does not fit in, labelled too heavy. A small reel, labelled a lighter copy, rolls straight in and clouds start to drift behind a headline. A visitor covers their eyes and flips a switch labelled reduced motion, the clouds stand still and the headline stays readable. Tapping the scene plays it again."><figcaption>Too heavy? Use a lighter copy, and respect reduced motion.</figcaption></figure>

3. **Alt text.** Every picture that carries meaning needs a short description.
4. **Borrowed files.** The skill's free background videos load from outside servers, so one can disappear. Check the licence of each font and photo too.
5. **Stand ins.** The walk in skill may start with another business's film. Replace it, and test every button.

## When does another skill fit better?

For a quiet page planned around your subject, use [Anthropic's frontend design skill](/blog/claude-frontend-design-skill/). For palettes and font pairs in Claude Code, see [UI UX Pro Max](/blog/what-is-ui-ux-pro-max-skill/), and for other jobs our [best Claude skills](/blog/best-claude-skills/). No skill fixes an offer nobody understands, even in slow motion.

[Munder Difflin](https://harnessmd.com/download?src=what-is-motionsites&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in [guides](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* MotionSites: [prices](https://motionsites.ai/unlimited), [terms](https://motionsites.ai/terms), [refunds](https://motionsites.ai/refund-policy), [skill](https://github.com/Motionsites-AI/claude-skill), [licence](https://github.com/Motionsites-AI/claude-skill/blob/main/LICENSE)
* Anthropic: [use skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [developer docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)

<link rel="stylesheet" href="/blog/assets/media/what-is-motionsites/motion.css"><script defer src="/blog/assets/media/what-is-motionsites/motion.js"></script>
