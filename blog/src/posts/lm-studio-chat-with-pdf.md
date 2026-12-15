---
title: "How to ask questions about a PDF on your own computer with LM Studio"
seoTitle: "LM Studio: chat with a PDF on your own computer"
description: "LM Studio is a free app that answers questions about your own PDF on your own computer. What you need, the steps, long files, the limits and the fixes."
date: 2026-12-05
category: ai-tools
categoryLabel: "AI tools"
type: Guide
primaryKeyword: "lm studio chat with pdf"
secondaryKeywords: ["lm studio pdf", "chat with pdf locally", "lm studio documents", "ask questions about a pdf offline", "lm studio free"]
tags: ["Guides", "Getting Started", "Privacy"]
faq:
  - q: "Is LM Studio free?"
    a: "Yes. Its makers write that \"LM Studio is free to use both at home and at work\"."
  - q: "Does the PDF get uploaded?"
    a: "Not with a local model. The docs say \"that document stays on your machine\" and \"all document processing is done locally\"."
  - q: "Which files can it read?"
    a: "The docs list three: \".docx, .pdf, .txt\". They give no size limit."
  - q: "Does it work with no internet?"
    a: "Yes, once a model is on the computer. The docs say chatting with documents is among the functions \"none of which require the internet\"."
---

[LM Studio](https://lmstudio.ai/docs/app) answers questions about your own PDF on your computer. Download one model while online, drag the PDF into a chat and ask. With a local model, its [docs](https://lmstudio.ai/docs/app/offline) say "that document stays on your machine", and [its makers write](https://lmstudio.ai/blog/free-for-work) "LM Studio is free to use both at home and at work". Checked 4 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it for this guide; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Words in quotes are LM Studio's own.

## What is LM Studio?

LM Studio is a [free](https://lmstudio.ai/blog/free-for-work) desktop app that runs AI models on your own computer. Its [docs](https://lmstudio.ai/docs/app) say you can "attach documents to your chat messages and interact with them entirely offline". It is made by [Element Labs](https://lmstudio.ai/app-privacy). The [website](https://lmstudio.ai/) now leads with a second app, Bionic, which the [docs](https://lmstudio.ai/docs/bionic) call "a new, separate app from LM Studio". This guide covers LM Studio.

<figure class="mg" data-scene="desklamp"><img src="/blog/assets/media/lm-studio-chat-with-pdf/desklamp.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a mint desk lamp stands on a soft white desk and stays lit. A sky wifi sign beside it fades to off, while a lilac page under the lamp keeps glowing and a blue card below it reads entirely offline. Tap the lamp to turn the wifi sign back on, and tap again to turn it off."><figcaption>LM Studio's docs say you can attach documents to a chat and "interact with them entirely offline". LM Studio docs home page, read 4 Dec 2026.</figcaption></figure>

## What do you need?

You need a fairly recent computer with plenty of memory, plus internet for the first download.

* Mac: "Apple Silicon (M1/M2/M3/M4)" and "macOS 14.0 or newer". The [docs](https://lmstudio.ai/docs/app/system-requirements) say "16GB+ RAM recommended", and that on 8GB Macs you should "stick to smaller models and modest context sizes". Intel Macs "are currently not supported".
* Windows: x64 or ARM. The docs ask for AVX2 support on x64, recommend "at least 16GB of RAM" and "at least 4GB of dedicated VRAM".
* Linux: "Ubuntu 20.04 or newer is required", and the app comes "as an AppImage".
* A document in one of [three formats](https://lmstudio.ai/docs/app/basics/rag): ".docx, .pdf, .txt".

<figure class="mg" data-scene="magnifier"><img src="/blog/assets/media/lm-studio-chat-with-pdf/magnifier.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow magnifier slides slowly across three blue file cards lying on a soft white desk. The cards read .docx, .pdf and .txt, and each one turns mint as the glass passes over it. Tap the magnifier to slide it back and read the three cards again."><figcaption>LM Studio's docs list three document types you can attach to a chat: ".docx, .pdf, .txt". Chat with Documents page, read 4 Dec 2026.</figcaption></figure>

The pages read for this guide do not say whether an account is needed, and they give no size for a first model.

## How do you ask questions about a PDF, step by step?

You download one model while online, load it, then drag the PDF into a chat.

1. Open the [Downloads page](https://lmstudio.ai/download) on lmstudio.ai. Under "Download LM Studio", press the button for your system, such as "Download LM Studio for macOS" or "Download LM Studio for Windows". The Bionic button above it gets the other app.
2. Open the "Discover" tab. The [docs](https://lmstudio.ai/docs/app/basics) say to "pick one of the curated options or search for models".
3. Download one model. Where several versions are offered, the [docs](https://lmstudio.ai/docs/app/basics/download-model) say to choose a 4 bit option "or higher if your machine is capable enough for running it".
4. Go to the "Chat" tab and "open the model loader".
5. "Select one of the models you downloaded."
6. Drag and drop the PDF into the chat.
7. Type a question about the file.

## How do you ask about a long file?

You put the words you expect to find in the file into the question, because a long file is searched, not read from start to end. The [docs](https://lmstudio.ai/docs/app/basics/rag) describe two modes.

* Short file: if it "fits in the model's context", LM Studio "will add the file contents to the conversation in full".
* Very long file: LM Studio switches to retrieval, "attempting to fish out relevant bits of a very long document (or several documents) and providing them to the model for reference".

The docs' own tip: "provide as much context in your query as possible. Mention terms, ideas, and words you expect to be in the relevant source material."

Questions to try on a lease:

* "What does the notice period clause say about ending the tenancy early?"
* "Which clause covers the deposit, and what are the conditions for its return?"

Each names terms a lease is likely to use. "Can the landlord keep the money?" names none.

Our view: ask one topic per question.

## What does it get wrong?

It can miss the part of a long file that holds the answer. The [docs](https://lmstudio.ai/docs/app/basics/rag) say of retrieval: "This technique sometimes works really well, but sometimes it requires some tuning and experimentation."

* No page says the answer points to a page or a line, so finding the passage is your job.

Our view: treat every answer as a pointer. Find the clause and read it yourself before acting on anything about money or dates.

## Is it private?

Yes with a local model, by LM Studio's own account. The [privacy policy](https://lmstudio.ai/app-privacy) says: "If you download and run models locally, none of your messages, chat histories, and documents are ever transmitted from your system".

<figure class="mg" data-scene="folder"><img src="/blog/assets/media/lm-studio-chat-with-pdf/folder.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac folder marked .pdf rests on a soft white desk and never moves. A sky answer card rises out of the folder, a yellow tag beside it reads local model, and a mint check mark appears on the folder. Tap the folder to send a new answer card up while the folder stays on the desk."><figcaption>LM Studio's privacy policy says that if you run models locally, your documents are never "transmitted from your system". Privacy policy, read 4 Dec 2026.</figcaption></figure>

* Some actions still use the network: model search, model downloads and the update check when the app opens ([Offline Operation](https://lmstudio.ai/docs/app/offline)).
* Cloud processing is different. The policy says that if you "purchase and use features that include cloud processing", such as cloud models or web search, "your data is processed transiently and not stored after the request completes". What is sent includes "the prompt text and any attached files".
* The [pricing page](https://lmstudio.ai/pricing) puts cloud models under Bionic, the separate app: Bionic "supports local models alongside optional cloud models".

Our view: for a private file, use LM Studio with a downloaded model and leave cloud features alone.

Also on this blog, about privacy: [How to ask a private question with Lumo, Proton's free AI chat](/blog/lumo-ai/).

## What if it does not work?

Start with memory, because the [docs](https://lmstudio.ai/docs/app/system-requirements) warn that models "can consume a lot of RAM".

* The model will not load or the computer crawls. Pick a smaller model. On an 8GB Mac the docs say to keep to "smaller models and modest context sizes".
* Model search shows nothing. The [docs](https://lmstudio.ai/docs/app/offline) say "search will not work without internet connection".
* Answers ignore the file. Check that the format is one of the three listed, then add the file's own terms to the question.

Also on this blog: [How to run a free AI chat offline on your laptop with Jan](/blog/jan-ai-offline-chat/) and [Ask AI about a photo with no signal: Google AI Edge Gallery](/blog/google-ai-edge-gallery-offline/). More guides like these are on the [AI tools](/blog/topics/ai-tools/) page.

## Sources

LM Studio's pages, checked on 4 Dec 2026:

* Docs: [home](https://lmstudio.ai/docs/app), [Offline Operation](https://lmstudio.ai/docs/app/offline), [System Requirements](https://lmstudio.ai/docs/app/system-requirements), [Get started with LM Studio](https://lmstudio.ai/docs/app/basics), [Download an LLM](https://lmstudio.ai/docs/app/basics/download-model) and [Chat with Documents](https://lmstudio.ai/docs/app/basics/rag)
* Bionic docs, [Welcome to LM Studio Bionic](https://lmstudio.ai/docs/bionic)
* Blog, [LM Studio is free for use at work](https://lmstudio.ai/blog/free-for-work), published 8 Jul 2025
* [App privacy policy](https://lmstudio.ai/app-privacy), last updated 19 Oct 2026
* The [home page](https://lmstudio.ai/), [download page](https://lmstudio.ai/download) and [pricing page](https://lmstudio.ai/pricing)

This guide is independent. It is not made, checked or paid for by Element Labs.

<link rel="stylesheet" href="/blog/assets/media/lm-studio-chat-with-pdf/motion.css"><script defer src="/blog/assets/media/lm-studio-chat-with-pdf/motion.js"></script>
