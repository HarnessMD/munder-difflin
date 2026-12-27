---
title: "Claude Widgets: Make Your Own Home Screen Widgets (Beta, Dec 2026)"
seoTitle: "Claude Widgets: Home Screen Widgets on iOS and Android"
description: "Since 14 Dec 2026 you can ask Claude to build a Home Screen widget on iPhone, iPad or Android, in beta on Pro, Max and Ultra. Plans, limits and setup."
date: 2026-12-16
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude widgets"
secondaryKeywords: ["claude home screen widget", "claude widget iphone", "claude widget android", "claude custom widgets", "claude widgets beta"]
tags: ["Guides", "AI Agents", "Claude"]
faq:
  - q: "Which Claude plans can make Home Screen widgets?"
    a: "Pro, Max and Ultra, in beta, per Anthropic's announcement of 14 Dec 2026. On a plan without widgets, the help center says a widget shows \"This widget isn't available for this account.\""
  - q: "What do I need to use Claude widgets?"
    a: "The latest Claude app on an iPhone or iPad with iOS 26.4 or iPadOS 26.4 or later, or on Android 12 or later with Android System WebView 140 or later. On iOS, the extra large size needs an iPhone with iOS 27, the help center says."
  - q: "How often does a Claude widget update?"
    a: "Usually every 15 to 60 minutes, even while the app is closed, according to Anthropic. If you do not open the Claude app for about seven days, updates from Claude and your connected app pause until you open it again."
  - q: "Do Claude widgets count toward usage limits?"
    a: "Yes. Making or changing a widget counts, and so does each answer a widget gets from Claude. Each widget can ask Claude 30 times a day on each device, and past your plan's limit it uses usage credits if you turned them on."
  - q: "Can I share a Claude widget?"
    a: "No. Anthropic's help center says you can't share a widget, in the app or on the web; a copied link opens only for you. Another person can ask Claude for their own widget."
---

Since 14 Dec 2026, people on Claude Pro, Max and Ultra can ask Claude in a chat to build a Home Screen widget for iPhone, iPad or Android, in beta. You describe it, Claude makes it, and you add it to your Home Screen. Checked 16 Dec 2026.

This page is one of our [Guides](/blog/topics/guides/). It is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-widgets&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup. Our posts on [Claude Duet](/blog/what-is-claude-duet/) and on [Claude Sheets, Whiteboards and Data](/blog/claude-sheets-whiteboards-data/) cover other recent Claude app launches.

## What are Claude widgets?

They are small apps on your Home Screen that Claude writes for you. Anthropic's [announcement](https://claude.com/resources/articles/make-widgets) gives four examples, each made from one prompt: meeting prep with a button to join, a countdown to a team launch with what is left to do, a scrolling list of store orders on Android, and a retro pickleball scoreboard. The [changelog entry](https://claude.com/changelog/home-screen-widgets-from-claude) adds that after you allow access, a widget can use a connector or websites and ask Claude, even when the app is closed.

These are separate from the older Claude widget that starts a new chat (on iOS, also dictation or a photo). On a computer, the nearest thing is an artifact installed as an app: see [what a Claude artifacts app can do and touch](/blog/claude-artifacts-desktop-app/).

<figure class="mg" data-scene="ask"><img src="/blog/assets/media/claude-widgets/ask.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A chat bubble types Make me a water tracker widget, folds into a widget tile and flies onto a generic phone home screen, where it lands with a bounce and its glass fills to 5 of 8. Tap to cycle through a launch countdown (Launch in 12 days) and a retro pickleball scoreboard (W 7 L 4)."><figcaption>You ask in a chat, Claude makes the widget, and you add it to your Home Screen, per Anthropic, 14 Dec 2026.</figcaption></figure>

## What does Anthropic say, in one table?

Everything below is from Anthropic's help center articles for [iOS](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) and [Android](https://support.claude.com/en/articles/18999073-make-your-own-home-screen-widgets-with-claude-for-android) and the announcement, read 16 Dec 2026.

| Item | What Anthropic says |
|---|---|
| Launched | 14 Dec 2026, in beta |
| Plans | Pro, Max and Ultra |
| iPhone and iPad | iOS 26.4 or iPadOS 26.4 or later; extra large size needs an iPhone with iOS 27 |
| Android | Android 12 or later, Android System WebView 140 or later |
| What a widget can use | One connected app, websites you allow, Claude, and on iOS your location; a scheduled task can combine content from more apps |
| Refresh | Usually every 15 to 60 minutes; pauses after about seven days without opening the app |
| Asks to Claude | 30 a day per widget on each device |
| Usage | Making, changing, each answer, safety checks and scheduled task runs count toward plan limits; then usage credits if on |
| Android only | Scroll through lists, type into a widget (up to 500 characters), match it to your wallpaper |
| Not supported | Sharing; most finance, health and fitness apps; Claude Docs (Google Sheets works); Claude Data; the connector that starts Claude Code sessions |

## How do you add a Claude widget on iPhone or iPad?

Ask for it in a chat first, for example "Make me a water tracker widget", or start from a template in Settings, Widgets in the Claude app. Incognito chats can't make widgets. Then, per the iOS help article:

1. Open the Claude app once so your device gets the widget.
2. Touch and hold the Home Screen, then tap Edit.
3. Tap Add Widget, choose Claude, and swipe to Widgets in the size you want.
4. Tap Add Widget. In the sheet that opens, tap Choose, then tap your widget.
5. If it uses a connector, Claude or a website, tap Allow in the Claude app.

If Claude is missing from the Add Widget list, iOS hides widgets of apps that require Face ID or Touch ID: touch and hold the Claude icon and tap Don't Require Face ID.

## How do you add a Claude widget on Android?

The Android article gives two ways. From the chat: on the widget's card, tap Allow if it asks, pick a size, tap Add to home screen, and confirm. From the home screen: touch and hold it, tap Widgets, find Claude, add Widget in the size you want, and choose your widget from the list. Widgets work in your default home app and aren't made for the lock screen.

To change a widget on either platform, ask Claude in the chat where you made it. Updates usually install by themselves. On iOS, a widget that needs more access shows Update; on Android, it asks before updating.

<figure class="mg" data-scene="steps"><img src="/blog/assets/media/claude-widgets/steps.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two generic phones, iPhone and iPad and Android, light their step chips one at a time. On iPhone the chips are Touch and hold, Edit, Add Widget, Claude, then Widgets, and Choose your widget; on Android they are Tap Add to home screen on the chat card, or Touch and hold, Widgets, and Claude, then your widget. Each phone ends with a widget tile on its home screen. Tap to replay the steps."><figcaption>The add steps on iPhone and iPad and on Android, from Anthropic's help center, read 16 Dec 2026.</figcaption></figure>

## How often do widgets refresh, and what do they cost?

Usually every 15 to 60 minutes, even with the app closed. On iOS the system decides when a widget loads new data, and it can take longer at night. Open the Claude app at least once a week if the widget uses a connected app, Claude or your location, or after about seven days it can stop getting new content. Each widget can ask Claude 30 times a day on each device, then it may say Daily limit reached. Making or changing a widget, each answer it gets from Claude, its safety checks and its scheduled task runs all count toward your plan's usage limits, so a widget that asks Claude every hour draws steadily on the same budget as your chats.

<figure class="mg" data-scene="refresh"><img src="/blog/assets/media/claude-widgets/refresh.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A meeting widget that reads Next meeting, Join sits inside a clock ring that ticks round, with usually every 15 to 60 min on the left and a counter for 30 asks a day per widget on each device on the right. Below, a seven day strip advances until day 7 turns sky blue, the widget pauses and open the app weekly or updates pause appears. Tap to step the days forward."><figcaption>Usually refreshes every 15 to 60 minutes, 30 asks a day per widget on each device, and a weekly open to keep it updating, per Anthropic.</figcaption></figure>

## What do Claude widgets mean for people who run agents?

A widget is a window, not a worker: it shows content and runs small actions, and the heavy lifting still happens somewhere else. The part worth noticing is the scheduled task. For content such as a morning digest, the help center says Claude sets up a scheduled task that gathers from your connected apps and feeds the widget, and each run counts toward your usage limits. That is a small agent with a screen on your phone.

Two limits matter if your agents do the real work. A widget can't use the connector that starts Claude Code sessions, so it is not a remote for a coding agent. And Google Sheets works, so if your agents already write results to a sheet (in Munder Difflin, through an MCP server or a key you give them), a widget on that sheet could show the latest status at a glance. The scheduled task keeps running even if you remove the widget, so delete the task under Scheduled when you are done with it.

<figure class="mg" data-scene="agents"><img src="/blog/assets/media/claude-widgets/agents.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A scheduled task card, morning digest, 7:00, winds its clock to seven. It then gathers one small card each from boxes labelled mail, calendar and sheet into a digest, which slides into a widget tile on a generic phone, above the line a scheduled task can feed a widget. Tap to run the task again."><figcaption>A scheduled task can gather from your connected apps and feed one widget, per Anthropic's help center.</figcaption></figure>

It is a beta, and Anthropic says so plainly: "Claude may not get one right on the first try." If a widget fails to load, look for Fix with Claude.

Opened 16 Dec 2026, 01:10 IST: Anthropic's [announcement](https://claude.com/resources/articles/make-widgets) and [changelog entry](https://claude.com/changelog/home-screen-widgets-from-claude), both dated 14 Dec 2026, and the help center articles for [iOS](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) and [Android](https://support.claude.com/en/articles/18999073-make-your-own-home-screen-widgets-with-claude-for-android).

<link rel="stylesheet" href="/blog/assets/media/claude-widgets/motion.css"><script defer src="/blog/assets/media/claude-widgets/motion.js"></script>
