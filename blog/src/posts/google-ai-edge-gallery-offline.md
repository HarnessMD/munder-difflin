---
title: "Ask AI about a photo with no signal: Google AI Edge Gallery"
description: "Google AI Edge Gallery, listed as \"Free\" on the App Store, answers questions about your photos offline. What you need, the steps, the models and the limits."
date: 2026-12-02
category: ai-tools
categoryLabel: "AI tools"
type: Guide
primaryKeyword: "google ai edge gallery offline"
secondaryKeywords: ["google ai edge gallery", "ask image offline", "ai about a photo without internet", "on device ai app", "gemma on phone offline"]
tags: ["Guides", "Getting Started", "Privacy"]
faq:
  - q: "Is Google AI Edge Gallery free?"
    a: "The App Store lists its price as \"Free\" and Google Play shows no price. Google calls it \"an open-source project\"."
  - q: "Does it work with no internet?"
    a: "Yes, once a model is on the phone. Google says \"No internet is required\". The model download does need a connection."
  - q: "Which phones run it?"
    a: "Google says \"Android 12 and up, and iOS 17 and up\". The picture models also need a lot of memory."
  - q: "Does anything leave the phone?"
    a: "Google says model inferences happen \"directly on your device hardware\". The app does collect \"aggregated usage metrics\"."
---

[Google AI Edge Gallery](https://github.com/google-ai-edge/gallery) answers questions about a photo offline, with no signal: download one model on wifi, open "Ask Image", take a picture and type a question. Google [says](https://github.com/google-ai-edge/gallery) "No internet is required". The [App Store](https://apps.apple.com/us/app/google-ai-edge-gallery/id6749645337) lists it as "Free", [Google Play](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en) shows no price, and Google calls it "an open-source project". Checked 1 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it for this guide; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Checked on 1 Dec 2026 against Google's [repository](https://github.com/google-ai-edge/gallery), store listings ([App Store](https://apps.apple.com/us/app/google-ai-edge-gallery/id6749645337) and [Google Play](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en)), [wiki](https://github.com/google-ai-edge/gallery/wiki) and the Android app's [text](https://raw.githubusercontent.com/google-ai-edge/gallery/main/Android/src/app/src/main/res/values/strings.xml). Names in quotes are theirs. Check labels against your own app.

## What is Google AI Edge Gallery?

Google AI Edge Gallery is a phone app from Google that runs AI models on the phone itself. Its [listing](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en) describes "Generative AI directly on your hardware", "fully offline, private". Its "Ask Image" tile is there to "identify objects, solve visual puzzles, or get detailed descriptions using your device's camera or photo gallery".

<figure class="mg" data-scene="polaroid"><img src="/blog/assets/media/google-ai-edge-gallery-offline/polaroid.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white polaroid shows a yellow teapot. A sky question bubble pops up above it and reads what's in this image, then a mint answer card with three blue lines slides in below. A lilac tag on the polaroid's frame reads Ask Image. Tap the polaroid to pop the bubble away and slide the answer card in again."><figcaption>Google's listing says "Ask Image" can "identify objects, solve visual puzzles, or get detailed descriptions". Google Play listing, read 1 Dec 2026.</figcaption></figure>

## What do you need?

You need a recent phone with plenty of memory and storage, plus wifi for one large download.

* System: "Android 12 and up, and iOS 17 and up" ([README](https://github.com/google-ai-edge/gallery)).
* Storage: every picture model on Google's [Android list](https://raw.githubusercontent.com/google-ai-edge/gallery/main/model_allowlists/1_0_23.json) is over 2 GB.
* Memory: the smallest picture model on that list asks for 8 GB of device memory.

<figure class="mg" data-scene="jar"><img src="/blog/assets/media/google-ai-edge-gallery-offline/jar.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a blue jar sits under a sky wifi sign. While the sign glows, yellow beads pour into the jar until a soft white label on it reads 2.6 GB, and a mint tag beside it reads Gemma 4 E2B. A lilac card below the jar reads over 2 GB. Tap the jar to empty it and fill it again."><figcaption>Every picture model on Google's Android list is over 2 GB; Gemma 4 E2B is about 2.6 GB to download. Google's model list for app version 1.0.23, read 1 Dec 2026.</figcaption></figure>

## How do you ask about a photo, step by step?

You install the app, download one model, take a picture and type a question.

1. Install "Google AI Edge Gallery" from [Google Play](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en) or the [App Store](https://apps.apple.com/us/app/google-ai-edge-gallery/id6749645337). Check that the developer is Google.
2. Open it, read the first screen about terms and usage metrics, then tap "Accept & continue".
3. Tap "Ask Image".
4. Choose a model and tap "Download & Try it". On mobile data the [app warns](https://raw.githubusercontent.com/google-ai-edge/gallery/main/Android/src/app/src/main/res/values/strings.xml) that "Carrier charges may apply".
5. Wait. The app says the download "will continue in the background".
6. Tap the "+" sign. Choose "Take a picture", or "Pick from album" for a photo you already have.
7. Type a question and send it. The [wiki's](https://github.com/google-ai-edge/gallery/wiki/4.-Using-Core-AI-Capabilities) example is "what's in this image".
8. Before a trip, try it once at home. Switch on flight mode and ask again.

## Which model fits which phone?

We think a picture model that asks for 8 GB of memory, the lowest figure, is the one to start with. Google's [Android list](https://raw.githubusercontent.com/google-ai-edge/gallery/main/model_allowlists/1_0_23.json) for app version 1.0.23 has four, each with the device memory it asks for.

* Gemma 4 E2B: about 2.6 GB to download, 8 GB of memory.
* Gemma 3n E2B: about 3.7 GB, 8 GB of memory.
* Gemma 4 E4B: about 3.7 GB, 12 GB of memory.
* Gemma 3n E4B: about 4.9 GB, 12 GB of memory.

If a model is too large, the app shows a "Memory Warning": the model "may exceed your device's memory, which can cause the app to crash". With too little memory it [says](https://raw.githubusercontent.com/google-ai-edge/gallery/main/Android/src/app/src/main/res/values/strings.xml) "This model is not available on this device due to insufficient memory."

Our view: start with Gemma 4 E2B. Google's pages give no iPhone memory figures that match today's app, so on an iPhone follow the app's own list.

## What does it get wrong?

Google does not say how often it is right, and it calls the app unfinished. The [README](https://github.com/google-ai-edge/gallery) says "This is an experimental Beta release". The [store listing](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en) adds: "This app is in active development."

* Treat an answer as a first guess. Check anything about safety, money, medicine or food against a second source.
* Ask a narrow question. We think "What is this setting for?" leaves less room to wander than "Describe this".
* Expect slow answers on an older phone. The [wiki](https://github.com/google-ai-edge/gallery/wiki/7.-Troubleshooting-&-FAQ) says "Performance varies by device hardware and model size."

Also on this blog: [How to identify a plant with Seek by iNaturalist, free](/blog/seek-inaturalist-identify-plant/).

## Is it private?

Your questions and pictures stay on the phone by Google's account, but the app still reports how it is used. Google's [listing](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en) says: "All model inferences happen directly on your device hardware. No internet is required, ensuring total privacy for your prompts, images, and sensitive data."

<figure class="mg" data-scene="tincan"><img src="/blog/assets/media/google-ai-edge-gallery-offline/tincan.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, two yellow tin cans sit apart on a soft white shelf, joined by a slack lilac string. A sky cloud above them fades away, yet a mint answer card with three blue lines still slides up out of one can. A soft white label under the cans reads No internet is required. Tap a can to bring the cloud back and fade it away again."><figcaption>Google's listing says "All model inferences happen directly on your device hardware. No internet is required". Google Play listing, read 1 Dec 2026.</figcaption></figure>

* The [first screen](https://raw.githubusercontent.com/google-ai-edge/gallery/main/Android/src/app/src/main/res/values/strings.xml) says the app "collects aggregated usage metrics to understand user engagement, such as error messages, app actions, IP inferred approximate location, OS version".
* Settings has a switch named "Firebase Analytics", described as "Send usage data to help improve AI Edge Gallery".
* Other tiles can go online. "Agent Skills" uses "tools like Wikipedia" ([README](https://github.com/google-ai-edge/gallery)).

Our view: for a private question, stay in "Ask Image", switch the usage data setting off, and keep flight mode on while you ask.

## What if it does not work?

Start with storage and memory, because the models are large.

* "Not enough storage". Free some space, or delete a model with the delete icon next to it in the model list ([wiki](https://github.com/google-ai-edge/gallery/wiki/5.-Model-Management)).
* "No internet connection" or "Connection lost" during a download. Reconnect and tap "Resume".
* The model you want is not offered. The phone may have too little memory. Try one with a lower figure.
* The app closes by itself. The [wiki's](https://github.com/google-ai-edge/gallery/wiki/7.-Troubleshooting-&-FAQ) first fix: "Try restarting the app."
* No Google Play on the phone. The [README](https://github.com/google-ai-edge/gallery) says to "install the apk from the latest release" on Google's repository page.

Also on this blog: [How to blur faces in a photo before you send it, with Signal](/blog/signal-blur-faces/). More guides like these are on the [AI tools](/blog/topics/ai-tools/) page.

## Sources

Checked on 1 Dec 2026:

* Google's [gallery repository](https://github.com/google-ai-edge/gallery) and its README, its [latest release](https://github.com/google-ai-edge/gallery/releases/latest) (1.0.23), the Android [model list for app version 1.0.23](https://raw.githubusercontent.com/google-ai-edge/gallery/main/model_allowlists/1_0_23.json) and the Android app's [English text](https://raw.githubusercontent.com/google-ai-edge/gallery/main/Android/src/app/src/main/res/values/strings.xml)
* The project wiki: [Home](https://github.com/google-ai-edge/gallery/wiki), [Using Core AI Capabilities](https://github.com/google-ai-edge/gallery/wiki/4.-Using-Core-AI-Capabilities), [Model Management](https://github.com/google-ai-edge/gallery/wiki/5.-Model-Management) and [Troubleshooting & FAQ](https://github.com/google-ai-edge/gallery/wiki/7.-Troubleshooting-&-FAQ)
* Google AI Edge Gallery on the [App Store](https://apps.apple.com/us/app/google-ai-edge-gallery/id6749645337) and on [Google Play](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery&hl=en)

This guide is independent. It is not made, checked or paid for by Google.

<link rel="stylesheet" href="/blog/assets/media/google-ai-edge-gallery-offline/motion.css"><script defer src="/blog/assets/media/google-ai-edge-gallery-offline/motion.js"></script>
