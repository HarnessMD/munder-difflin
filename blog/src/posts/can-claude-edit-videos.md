---
title: "Can Claude Edit Videos? What It Does Alone, What Needs a Connector, and What It Costs"
seoTitle: "Can Claude Edit Videos? Plans, Connectors and Costs"
description: "Can Claude edit videos for marketing? Which plan Claude Motion, Descript and OpusClip need, what each uses up, and a prompt to paste. Checked 25 Dec 2026."
date: 2026-12-26
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "can claude edit videos"
secondaryKeywords: ["claude video editing", "claude motion", "descript claude connector", "opusclip claude connector", "is claude free for video editing"]
tags: ["Guides", "Claude", "Content"]
faq:
  - q: "Is Claude free for video editing?"
    a: "Partly. Claude's Free plan includes connectors, and Descript's Free plan gives 60 media minutes a month, 100 AI credits once and limited use of its AI editor, but its exported videos carry a watermark. Claude Motion and Claude Code are not on Claude's Free plan. Price pages read 25 Dec 2026."
  - q: "Can I upload a video to a Claude chat?"
    a: "Video is not on Anthropic's list of supported chat uploads, read 25 Dec 2026. The list has documents such as PDF and DOCX, and JPEG, PNG, GIF and WebP images. Claude Motion has its own button for adding video."
  - q: "Which OpusClip plan do I need for the Claude connector?"
    a: "OpusClip's connector page says Pro Beta, Max or Business. Its price page lists the MCP connector under Pro and Business, not Free or Starter. We read Pro Beta as the normal Pro plan, but ask OpusClip before you pay for a year. Pages read 25 Dec 2026."
  - q: "Can Claude cut a YouTube video into shorts?"
    a: "Yes, through the OpusClip connector, which takes a YouTube link or a video file. Descript's connector does not accept YouTube links. Pages read 25 Dec 2026."
  - q: "Does Claude Motion make realistic video?"
    a: "No. Anthropic's guide, read 25 Dec 2026, says Motion doesn't use a video generation model, so it doesn't create realistic footage or people. It animates text, charts, shapes and images, and can include your own clips."
---

Yes, Claude can edit your marketing videos, but video isn't on its list of chat uploads. Marketers have three routes: Claude Motion on a Team or Enterprise plan, a connected editor such as Descript or OpusClip, or Claude Code with a video skill. Each uses your Claude limits, and Descript and OpusClip meter your footage too. Checked 25 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=can-claude-edit-videos&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Which route fits your video?

Pick by the job. Plans and US dollar prices are from each maker's own pages, read 25 Dec 2026:

| I want to... | Route | Plan it needs | What it costs or uses |
| --- | --- | --- | --- |
| Trim and caption a short clip | Claude Motion | Claude Team (2 to 150 people) or Enterprise | Team standard seat: $20 a month billed annually, $25 monthly, before tax. Counts toward your plan's usage limits |
| Cut a webinar into shorts | OpusClip connector | Any Claude plan, plus OpusClip Pro (Beta), Max or Business | OpusClip Pro: $29 a month, or $174 a year billed annually. 1 credit per minute of video |
| Edit by transcript | Descript connector | Any Claude plan, plus a Descript account | Descript Free: $0, with limited AI tools and a watermark on exported videos. Hobbyist: $16 per person a month billed annually, $24 monthly. Uses media minutes and AI credits |
| Make an animated explainer | Claude Motion | Claude Team or Enterprise | Same Team price. Longer or more complex animations use more of your limit |

On Claude Team and Enterprise, an owner must first enable any connector that isn't already on.

## What should you paste into Claude?

Connect Descript and, as its guide asks, turn on network egress and code execution in Claude's Settings, under Capabilities. Then fill in the brackets and paste this:

```text
Use Descript. Import this webinar: [Google Drive or Dropbox link].
Audience: [who should care]. Offer: [what we sell].

1. Find the three strongest moments for that audience. Each one must
   make sense to somebody who missed the webinar.
2. Show me each quote with its start and end time. Stop and wait for my OK.
3. Then make each one a vertical clip under 45 seconds, with captions.
   Keep whole sentences.
4. Write one line of post text per clip, using only claims the speaker made.

Don't publish anything until I say so.
```

Step 2 lets you reject a weak pick before more AI credits go on cutting it. For OpusClip, change the first line. Step 2 saves nothing there: submitting the video uses the credits. OpusClip also takes a YouTube link; Descript's connector doesn't.

## What can't Claude do by itself?

Video isn't on the list of files it takes in a chat. Anthropic's [upload page](https://support.claude.com/en/articles/8241126-upload-files-to-claude), read 25 Dec 2026, has documents such as PDF and DOCX, and four image formats: JPEG, PNG, GIF and WebP. So give it to an editor: Descript, OpusClip or Claude Motion's own timeline.

<figure class="mg" data-scene="door"><img src="/blog/assets/media/can-claude-edit-videos/door.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A PDF page and a framed image hop into a small hatch at a reception desk. A big film reel labelled video: not on the upload list bumps the frame and sits down. An agent points along the corridor, a second door labelled give it to an editor lights up, and the reel rolls through and unrolls on an editing table. Tapping the scene plays it again."><figcaption>Video is not on the chat upload list, so give it to an editor. Anthropic's upload page, read 25 Dec 2026.</figcaption></figure>

## What can Claude Motion do with your clips?

It can trim, caption and arrange them, and build animation around them from your text, charts and images. Claude's [price page](https://claude.com/pricing), read 25 Dec 2026, leaves Motion out of Free, Pro, Max and Ultra. It's on by default on Team, and from 6 January 2027 for most Enterprise organizations. Anthropic's [Motion guide](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion), read the same day, sets the limits:

* Add up to 12 videos, with up to 60 seconds from each. The whole animation can run up to five minutes.
* Export MP4 or GIF.
* No licensed music tracks and no audio uploads.
* An AI voiceover is left out of exported videos in the EU and EEA.

<figure class="mg" data-scene="trim"><img src="/blog/assets/media/can-claude-edit-videos/trim.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Twelve small film reels stand on a shelf, labelled up to 12 videos. One unrolls and a yellow bracket closes on a short stretch, labelled up to 60 seconds from each. The short stretches join on a timeline, a caption types itself underneath and a bar chart grows in the last frame. A finished card slides out, labelled export MP4 or GIF. Tapping the scene plays it again."><figcaption>Motion uses short pieces of your clips. Anthropic's Motion guide, read 25 Dec 2026.</figcaption></figure>

So a short customer quote or product demo fits. A full webinar doesn't. On Free, Pro, Max or Ultra, use Descript for the same job.

## Descript or OpusClip: which connector should you add?

Our view: Descript if you want to edit the whole recording by its text, OpusClip if you only want shorts from it.

**Descript.** Its [Claude listing](https://claude.com/marketplace/connectors/descript), read 25 Dec 2026, covers cuts by transcript, filler words, captions, vertical clips and an editable timeline for Premiere Pro, DaVinci Resolve or Final Cut Pro. Timeline export starts at Creator: $24 per person a month billed annually, $35 monthly. Descript's [Claude guide](https://help.descript.com/api-and-mcp/mcp-claude) names no minimum plan. To download a finished file from the chat, you [first publish it](https://help.descript.com/api-and-mcp/mcp) to a Descript web link.

**OpusClip.** It turns a long video into short clips, then trims them, fixes captions and prepares posts, which go out only after you confirm them in OpusClip. Its [connector page](https://help.opus.pro/api-reference/claude-connector), read 25 Dec 2026, says Pro Beta, its [API page](https://help.opus.pro/api-reference/overview) says Pro (Beta), and its price page lists MCP access, the link Claude uses, under Pro. We read that as normal Pro, but ask OpusClip before paying for a year. Through the connector, Pro Beta and Max are capped at 15 hours or 900 credits a month for each workspace, with at least 10 credits per project.

By the makers' own rules, read 25 Dec 2026, importing a 60 minute webinar uses 60 media minutes in Descript, a full month of the Free plan. Edits by Underlord, Descript's AI editor, can then use AI credits, with no fixed price per action. In OpusClip it uses 60 credits, and Pro gives 300 a month per pack.

<figure class="mg" data-scene="meter"><img src="/blog/assets/media/can-claude-edit-videos/meter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A long filmstrip labelled 60 minute webinar sends out two copies. The left copy feeds a machine named Descript and its dial turns to 60 media minutes. The right copy feeds a machine named OpusClip and coins stack up to 60 credits. Then Descript lays out a page of text beside one long strip, and OpusClip drops three short upright clips into a tray. Tapping the scene plays it again."><figcaption>One webinar, two meters. Descript's and OpusClip's help pages, read 25 Dec 2026.</figcaption></figure>

## Should a marketer use Claude Code instead?

Only if the files are on your computer and a terminal doesn't put you off. Claude Code is in every paid Claude plan and shares its limits. With the free [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill), it can cut pauses, make a clip vertical and caption it on your own machine. Its README, read 25 Dec 2026, says captions from speech need a speech model, set up once. Our [guide to editing video with Claude Code](/blog/claude-code-ffmpeg-skill-video-editing/) covers the route; it predates version 5.0, so follow the README where commands differ.

## When is Claude the wrong tool?

When you need footage that doesn't exist. Claude Motion doesn't use a video generation model, so it doesn't create realistic footage or people, and Descript's connector in Claude's directory leaves out generative video. Our view on two more:

* **One quick trim.** Your phone's own editor needs no setup.
* **A brand film.** Hire an editor.

Watch every export before you post. Anthropic's Motion guide itself says to check the caption words.

## Who does the work around the cut?

[Munder Difflin](https://harnessmd.com/download?src=can-claude-edit-videos&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. It doesn't cut video itself. See also our [OpusClip alternatives](/blog/opusclip-alternatives/) and [all guides](/blog/topics/guides/).

## Sources

All read 25 Dec 2026.

* Anthropic, [uploads](https://support.claude.com/en/articles/8241126-upload-files-to-claude), [Claude Motion](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion), [connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) and [plans](https://claude.com/pricing)
* Descript, [Claude guide](https://help.descript.com/api-and-mcp/mcp-claude), [usage](https://help.descript.com/billing-payments-plans/track-and-understand-your-media-minutes-and-ai-credits) and [prices](https://www.descript.com/pricing)
* OpusClip, [connector](https://help.opus.pro/api-reference/claude-connector), [limits](https://help.opus.pro/api-reference/limitation), [credits](https://help.opus.pro/docs/article/how-are-credits-consumed) and [prices](https://www.opus.pro/pricing)
* GitHub, [ffmpeg-skill README](https://github.com/kajisho5/ffmpeg-skill)

<link rel="stylesheet" href="/blog/assets/media/can-claude-edit-videos/motion.css"><script defer src="/blog/assets/media/can-claude-edit-videos/motion.js"></script>
