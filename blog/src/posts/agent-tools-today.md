---
title: "Agent Tools Today: Kimi K3.2 Flash, 25 Dec 2026"
seoTitle: "Agent Tools Today: Kimi K3.2 Flash, 25 Dec 2026"
description: "Kimi K3.2 Flash has a price, GLM-5.4 weights are out, Neutrino-2 fits in 4.8 GB, plus new agent skills and releases for 25 Dec 2026."
date: 2026-12-18
updated: 2026-12-25
category: news
categoryLabel: News
type: Non-technical
series: agent-tools-today
primaryKeyword: "agent tools today"
secondaryKeywords: ["Kimi K3.2 Flash", "GLM-5.4 weights", "Neutrino-2", "Hermes Agent 1.1"]
tags: ["Daily Brief", "MCP", "Skills"]
---

**Agent Tools Today. Updated 25 Dec 2026.** Price Kimi's first Flash model, download GLM-5.4, or run a 26.4 billion parameter model from a 4.8 GB file. Checked 25 Dec. Coverage runs from 22 Dec 10:00 UTC to 25 Dec 16:00 UTC, plus the Kimi launch earlier on 22 Dec. Older days: [17 Dec](/blog/agent-tools-today-2026-12-17/).

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agent-tools-today/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mint printing press feeds out three strips of paper on white. Yellow, blue and lilac tabs mark Kimi K3.2 Flash, GLM-5.4 and Neutrino-2. Tap the rollers to print again."><figcaption>Three stories from 22 and 23 Dec, checked on 25 Dec 2026.</figcaption></figure>

This brief is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agent-tools-today&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

## Top 3 launches

1. **Kimi K3.2 Flash, 22 Dec.** Moonshot AI calls it Kimi's first Flash model, made for speed and lower cost. On 25 Dec 2026 its quickstart listed $0.30 per million input tokens, $1.20 for output and $0.006 for cached input. The same page said the model was not on the Kimi API Platform yet and asked you to contact sales. Moonshot's [launch post](https://www.kimi.ai/blog/kimi-k3-2-flash) says it is available in Kimi's own apps and Kimi Code. [Kimi Code's plan page](https://www.kimi.com/code/docs/en/kimi-code/membership.html) asks for Plus or above, or Andante or above on a legacy plan. Our [Kimi K3.2 Flash page](/blog/kimi-k3-2-flash/) has the details. [Source](https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart)
2. **GLM-5.4 weights.** Z.ai's files are on Hugging Face, with setup links for SGLang and vLLM. The licence is Z.ai's own, with an extra condition for large companies that sell model access. Our [GLM-5.4 page](/blog/glm-5-4/) covers the size, the price and who can run it. [Source](https://huggingface.co/zai-org/GLM-5.4)
3. **Neutrino-2.** On 23 Dec, Fermion Research released a 26.4 billion parameter reasoning model compressed to 4.8 GB. By its own figures, the small file keeps 98.8% of the accuracy of the official 19.5 GB release of Inkling-2-Mini, the Thinking Machines Lab model it is built on, across nine benchmarks. It runs on a MacBook Air with 16 GB of memory. The weights come under the maker's own Fermion Community License 1.1, so read it before you use the model in a business. [Source](https://www.fermionresearch.com/research/neutrino-2/)

## Top 3 skills for agents

1. **Paywall Expert.** Give it the numbers from a price test in your subscription app. It answers ship, hold or roll back, and shows the money behind the answer. Its commands also include an audit of a paywall screenshot. Created 24 Dec. 1,183 stars, MIT license. [Source](https://github.com/adaptyteam/paywall-expert)
2. **Dotta Experiments.** Ask Claude Code for an object and get a real 3D model drawn as pixel art, which you can turn in the browser. Three finished examples come with it. Created 24 Dec. 287 stars, MIT license. [Source](https://github.com/aimrdy/dotta-experiments)
3. **Viral Hook Launch.** One website link goes in and a 7 second launch video comes out. The skill reads the name, logo, colour, fonts and screenshots from the site. Use it on a site you own. Created 23 Dec. 186 stars, MIT license. [Source](https://github.com/atharvamhaske/viral-hook-launch)

## Top 4 moves from agent tools

1. **Hermes Agent v1.1.0, 23 Dec.** Hand it photos of a person, a product or a place and it makes a video with them in it. You need a paid Nous subscription or your own FAL key. Computer use now plans several steps before it goes back to the model. A patch, [v1.1.1](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1), followed on 24 Dec and fixes sign in for its mobile apps. [Source](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0)
2. **Codex 0.180.0, 23 Dec.** Set how hard the model thinks with `--effort` in `codex exec` and `codex review`. Eligible sessions that can write to your workspace now start with automatic approval review, unless you or your company chose another reviewer. [Source](https://github.com/openai/codex/releases/tag/rust-v0.180.0)
3. **OpenCode v2.6.7, 22 Dec.** In the desktop app and OpenCode Web, export a whole session as Markdown or JSON. In the desktop app, preview a local HTML file inside the Files panel, or set the new screen reader mode to Auto, On or Off. [Source](https://github.com/anomalyco/opencode/releases/tag/v2.6.7)
4. **OpenClaw 2026.12.20, 24 Dec.** The project calls this a patch release. It helps chats recover after an interruption, improves Telegram attachments, and makes updates and memory search more reliable. [Source](https://docs.openclaw.ai/releases/2026.12.20)

## Top 2 rising repos

1. **Alma.** A window for [herdr](/blog/herdr-alternatives/), the tool that keeps coding agents running in panes. It shows every Claude Code, Codex and pi agent as a chat and tells you which one needs you. There are apps for macOS, Windows, Linux, iPhone and Android. Created on GitHub on 24 Dec. 4,291 stars, MIT license. [Source](https://github.com/yetone/alma)
2. **Madison.** This agent works on your Google and Meta ads. You can host it yourself or use the maker's cloud version. It reaches the ad accounts through the Zernio Ads API, so you need a Zernio account, plus a key for Claude, OpenAI or Gemini. If you host it yourself, your own Claude or OpenAI login works too. Created 23 Dec. 182 stars, Apache 2.0 license. [Source](https://github.com/zernio-dev/madison)

## Top 2 things people are talking about

1. **Did Codex stop writing music?** A GitHub issue opened on 24 Dec says Codex began refusing to compose original music as MIDI, notation or code, and that this started with the new Sound feature. On 25 Dec three people in the issue wrote that it works for them again. The issue was still open, and none of its 51 comments carries GitHub's label for a project member. The [Hacker News thread](https://news.ycombinator.com/item?id=51042083) had 501 points and 223 comments. [Source](https://github.com/openai/codex/issues/70477)
2. **How open is Neutrino-2?** Some readers like the speed on a laptop. Others point at the licence and at an engine whose source they could not find. The thread had 738 points and 344 comments on 25 Dec. [Source](https://news.ycombinator.com/item?id=51033885)

## How this list is built

We read the Hacker News front page, searched GitHub for new repositories, checked release notes and opened each source. GitHub stars and discussion counts are snapshots from 25 Dec 2026. Start with [how to use Claude Code](/blog/how-to-use-claude-code/) or read [how to get the most out of your Claude Code Max plan](/blog/claude-code-max-plan-tips/).

<link rel="stylesheet" href="/blog/assets/media/agent-tools-today/motion.css"><script defer src="/blog/assets/media/agent-tools-today/motion.js"></script>
