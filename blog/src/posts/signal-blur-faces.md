---
title: "How to blur faces in a photo before you send it, with Signal"
description: "Signal, a messaging app, has a blur tool that finds and covers faces on your phone. The steps, what it misses, and what to check besides faces."
date: 2026-12-02
category: ai-tools
categoryLabel: "AI tools"
type: Guide
primaryKeyword: "signal blur faces"
secondaryKeywords: ["blur faces in a photo", "signal blur tool", "blur faces before sending", "signal image editor blur", "face blur app free"]
tags: ["Guides", "Getting Started", "Privacy"]
faq:
  - q: "Is Signal free?"
    a: "Yes. Signal's home page has a section headed \"Free for Everyone\" and says \"Signal is an independent nonprofit.\""
  - q: "Does the face blur run on your phone?"
    a: "Signal's post of 3 June 2020 says so: \"all of the processing happens locally on your own device.\""
  - q: "Does it find every face?"
    a: "No. Signal's post of 3 June 2020 says \"They don't detect every face 100% of the time\"."
  - q: "Which phones have it?"
    a: "Signal's post of 3 June 2020 introduced the blur tool in \"Signal for Android and iOS\". The App Store listing says \"Requires iOS 15.0 or later.\""
---

[Signal](https://signal.org/), a messaging app, can blur faces in a photo before you send it. In a chat, pick the photo, tap the blur tool and switch on "Blur faces". Then draw over any face it missed: Signal's [post of 3 June 2020](https://signal.org/blog/blur-tools/) says "They don't detect every face 100% of the time". Checked 1 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it for this guide; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Checked on 1 Dec 2026 against Signal's [website](https://signal.org/), its store listings ([App Store](https://apps.apple.com/us/app/signal-private-messenger/id874139669) and [Google Play](https://play.google.com/store/apps/details?id=org.thoughtcrime.securesms&hl=en)) and the app's own text ([Android](https://raw.githubusercontent.com/signalapp/Signal-Android/main/app/src/main/res/values/strings.xml) and [iPhone](https://raw.githubusercontent.com/signalapp/Signal-iOS/main/Signal/translations/en.lproj/Localizable.strings)). Names in quotes are theirs. Signal's help centre did not load for this guide, so check each label against your own app.

## What is Signal's blur tool?

It is a tool in Signal's image editor that covers faces in a photo before you send it. Signal's [post of 3 June 2020](https://signal.org/blog/blur-tools/) introduced it in "Signal for Android and iOS" as "a new blur feature in the image editor that can help protect the privacy of the people in the photos you share". Signal itself is a messaging app, and its [store listing](https://apps.apple.com/us/app/signal-private-messenger/id874139669) says "It is free and easy to use".

## What do you need?

You need the Signal app on an Android phone or an iPhone, and a photo to send.

* Signal [lists downloads](https://signal.org/download/) for "Android" and "iPhone or iPad". On iPhone, the [App Store](https://apps.apple.com/us/app/signal-private-messenger/id874139669) says "Requires iOS 15.0 or later."
* Setting up the app asks for a phone number and a code sent to it ([app text](https://raw.githubusercontent.com/signalapp/Signal-Android/main/app/src/main/res/values/strings.xml)).
* Signal needs your permission to see your photos.

## How do you blur faces, step by step?

You open the photo in a chat, turn on the face switch, check the result and send.

1. Open a chat and choose a photo to attach. The app's word for your pictures is "Gallery" on [Android](https://raw.githubusercontent.com/signalapp/Signal-Android/main/app/src/main/res/values/strings.xml) and "Photos" on [iPhone](https://raw.githubusercontent.com/signalapp/Signal-iOS/main/Signal/translations/en.lproj/Localizable.strings).
2. If the [Android app](https://raw.githubusercontent.com/signalapp/Signal-Android/main/app/src/main/res/values/strings.xml) says "Signal needs permission to show your photos and videos", tap "Allow Access".
3. Open the image editor on that photo before you send it. Signal [places the blur tool there](https://signal.org/blog/blur-tools/).
4. Tap the blur tool icon. [Signal's own instruction](https://signal.org/blog/blur-tools/) is "Simply tap on the new blur tool icon to get started." On Android the tool is labelled "Blur".
5. Switch on "Blur faces" (written "Blur Faces" on iPhone). The [app's notes](https://raw.githubusercontent.com/signalapp/Signal-iOS/main/Signal/translations/en.lproj/Localizable.strings) call it the switch "that detects and blurs faces in the photo".
6. A short message appears: "Draw to blur additional faces or areas". Zoom in and look at every face, one at a time.
7. Draw with a finger over any face the switch missed. The app's hint is "Draw anywhere to blur".
8. Made a mess? Android has "Undo" and "Clear all". iPhone has "Reset" and "Clear".
9. Send the photo.

<figure class="mg" data-scene="lightswitch"><img src="/blog/assets/media/signal-blur-faces/lightswitch.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac light switch stands beside a sky picture frame that holds a row of plain soft white round discs. The switch flips on, a yellow label beside it reads Blur faces, and the discs frost over one by one while a single disc stays clear. A blue banner then slides in under the frame and reads Draw to blur additional faces or areas. Tap the switch to flip it off, clear the frost and run it again."><figcaption>The switch "that detects and blurs faces in the photo" is "Blur faces" on Android and "Blur Faces" on iPhone. Signal's app text, read 1 Dec 2026.</figcaption></figure>

## What should you check besides faces?

A face is only one of the things that can identify someone, so look at the whole frame before you send. Signal gives you the brush for this: "draw a fuzzy trace over something you want to erase" ([Signal's post](https://signal.org/blog/blur-tools/)).

Our view: go through this list once for every photo with children or strangers in it.

* Name badges, lanyards and shirts with a name printed on them.
* School crests and uniforms.
* House numbers, street signs and shop fronts.
* Car number plates.
* Screens, letters and papers lying on a table.
* Mirrors and windows, which can show a face you did not notice.

<figure class="mg" data-scene="clipboard"><img src="/blog/assets/media/signal-blur-faces/clipboard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a mint clipboard holds a soft white checklist with the lines Name badges, House numbers and Car number plates. A blue label at the top of the sheet reads Our view. A yellow tick lands beside each line one by one. Tap the clipboard to clear the ticks and tick each line again."><figcaption>Our view: check name badges, house numbers and number plates as well as faces. This guide's checklist, 1 Dec 2026.</figcaption></figure>

Our view: when the photo shows other people's children, ask a parent before you send it, blurred or not.

## What does it get wrong?

It can miss faces, and Signal says so plainly: "These system libraries are not perfect." Its [post of 3 June 2020](https://signal.org/blog/blur-tools/) goes on: "They don't detect every face 100% of the time".

* Signal names "flaws and potential biases" in those libraries. It does not say which faces are missed or how often.
* The fix it offers is manual: "you can always draw with the blur brush to manually obscure additional faces or areas in a photo".
* The switch looks for faces only. We think a blurred face beside a clear name badge hides very little.

<figure class="mg" data-scene="paintbrush"><img src="/blog/assets/media/signal-blur-faces/paintbrush.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky picture frame holds a row of plain soft white round discs. Most are frosted, and a single disc at the end is still clear. A blue paintbrush glides in and draws a fuzzy trace over the clear disc until it frosts too. A lilac card above the frame reads They don't detect every face 100% of the time. Tap the paintbrush to wipe the trace away and draw it again."><figcaption>Signal's post of 3 June 2020 says "They don't detect every face 100% of the time" and gives you the blur brush for the faces it misses.</figcaption></figure>

Our view: treat the switch as a fast first pass, then finish by eye.

## Is it private?

The face finding stays on your phone, by Signal's account, and the photo itself is sent to the chat you choose. Signal's [post of 3 June 2020](https://signal.org/blog/blur-tools/) says: "In order to maintain your privacy, all of the processing happens locally on your own device."

* Signal's [home page](https://signal.org/) says it has "no ads, no affiliate marketers, and no creepy tracking".
* Our view: the blur covers the copy you send. The pages read for this guide do not say what happens to the original on your phone, so assume it is unchanged.

Our view: anyone who receives the photo can keep it and pass it on, so blur everything that matters before you send.

Also on this blog: [Ask AI about a photo with no signal: Google AI Edge Gallery](/blog/google-ai-edge-gallery-offline/).

## What if it does not work?

Start by updating the app, because the tool arrived in an update.

* There is no blur tool. Signal [wrote](https://signal.org/blog/blur-tools/) that the tool came in an update, so install the current version from your app store.
* No photos appear. On iPhone the [app says](https://raw.githubusercontent.com/signalapp/Signal-iOS/main/Signal/translations/en.lproj/Localizable.strings) "Signal does not have access to your photos or videos. To enable access open Settings and tap Photos".
* The switch covers nothing, or misses a face. Use the brush on each face yourself.
* The edit went wrong. On iPhone, "Discard Changes" drops every edit to the photo, and the app warns "You will lose any changes you have made to this photo".

Also on this blog: [How to remove a person from a photo with Magic Eraser, free](/blog/magic-eraser-google-photos/). More guides like these are on the [AI tools](/blog/topics/ai-tools/) page.

## Sources

Checked on 1 Dec 2026:

* Signal blog: [Blur tools for Signal](https://signal.org/blog/blur-tools/), 3 June 2020
* Signal's [home page](https://signal.org/) and [download page](https://signal.org/download/)
* Signal Private Messenger on the [App Store](https://apps.apple.com/us/app/signal-private-messenger/id874139669) and on [Google Play](https://play.google.com/store/apps/details?id=org.thoughtcrime.securesms&hl=en)
* The app's English text in Signal's public repositories, for [Android](https://raw.githubusercontent.com/signalapp/Signal-Android/main/app/src/main/res/values/strings.xml) and [iPhone](https://raw.githubusercontent.com/signalapp/Signal-iOS/main/Signal/translations/en.lproj/Localizable.strings)
* Signal's help centre, `support.signal.org`, did not load (HTTP 403) and is not quoted.

This guide is independent. It is not made, checked or paid for by Signal.

<link rel="stylesheet" href="/blog/assets/media/signal-blur-faces/motion.css"><script defer src="/blog/assets/media/signal-blur-faces/motion.js"></script>
