---
title: "Nano Banana 3: Price, API and Where to Use It (Dec 2026)"
description: "Nano Banana 3 is Google's new image model, launched 8 Dec 2026. Price per image, the API model ID, where to use it and its SynthID watermark."
date: 2026-12-10
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "nano banana 3"
secondaryKeywords: ["nano banana 3 api", "nano banana 3 price", "gemini image model", "nano banana 3 how to use", "gemini-nano-banana-3"]
tags: ["Concepts", "AI Agents", "Models"]
faq:
  - q: "What is Nano Banana 3?"
    a: "Nano Banana 3 is Google's image generation and editing model, launched 8 Dec 2026. Google calls it \"our best and most precise image model yet\". It can isolate objects, split an image into layers, make transparent backgrounds and output up to 8K."
  - q: "How much does Nano Banana 3 cost?"
    a: "On Google's Gemini API pricing page, read 9 Dec 2026, a Standard image costs $0.0336 at 1K, $0.0504 at 2K, $0.113 at 4K and $0.3402 at 8K. Batch is about half, $0.0168 at 1K. Input is $1.50 per 1M tokens."
  - q: "Is Nano Banana 3 free?"
    a: "In the Gemini app, Google says all users 18 and older have access, though limits vary by subscription. In the Gemini API it is on the paid tier only: the changelog of 8 Dec 2026 says \"no Free tier\"."
  - q: "What is the Nano Banana 3 model ID?"
    a: "gemini-nano-banana-3. Google's model page, read 9 Dec 2026, lists it as stable, with text, image and video in and image and text out."
  - q: "Does Nano Banana 3 add a watermark?"
    a: "Yes. Google's launch post says every image generated or edited with Nano Banana 3 carries an imperceptible SynthID watermark and C2PA Content Credentials."
---

Nano Banana 3 is Google's new image model for precise edits, and in the Gemini API it costs the same per image as Nano Banana 2.1 up to 4K. Google launched it on 8 Dec 2026 in the Gemini app, Google AI Studio, the Gemini API, Google Flow and more. Checked 9 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 9 Dec 2026 |
| --- | --- | --- |
| Launch date | 8 Dec 2026 | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) |
| API model ID | `gemini-nano-banana-3`, stable | [Model page](https://aistudio.google.com/docs/models/gemini-nano-banana-3) |
| API tier | Paid tier only, "no Free tier" | [Gemini API changelog](https://aistudio.google.com/docs/changelog) |
| Standard price per image | $0.0336 (1K), $0.0504 (2K), $0.113 (4K), $0.3402 (8K) | [Pricing page](https://aistudio.google.com/docs/pricing) |
| Batch price per image | $0.0168 (1K), $0.0252 (2K), $0.0567 (4K), $0.1701 (8K) | [Pricing page](https://aistudio.google.com/docs/pricing) |
| Token limits | 131,072 input, 65,536 output | [Model page](https://aistudio.google.com/docs/models/gemini-nano-banana-3) |
| Watermark | SynthID plus C2PA Content Credentials | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) |

## What is Nano Banana 3?

Nano Banana 3 is Google's image generation and editing model, which Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) of 8 Dec 2026 calls "our best and most precise image model yet".

Google lists these new abilities in the post:

- **Isolate anything:** pick out an object "from a simple tap, doodle, or prompt description" and edit only that.
- **Background, Objects, Text layers:** "Prompt a flat image into separate layers: the background, the objects, and the text."
- **Transparent backgrounds:** "Make any background transparent", for stickers, icons and cutouts.
- **Colour and fonts:** "Recolor an object with a specific hex code, or restyle text by naming a font."
- **SVG output:** "Request SVG outputs in the API or Google Flow" to get live editable text.

The Gemini API [changelog](https://aistudio.google.com/docs/changelog) of 8 Dec 2026 adds the developer detail: layer decomposition splits an image into 3 to 6 layers, "3 to 6 full-canvas raster PNG layers in one call", and the model can upscale existing images to 2K, 4K or 8K.

<figure class="mg" data-scene="paintbox"><img src="/blog/assets/media/nano-banana-3/paintbox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white paintbox opens and its picture lifts into three stacked panes in sky, mint and lilac, labelled Background, Objects and Text. A yellow brush tints the mint pane while a blue tag reading 3 to 6 layers slides in beside it. Tap the paintbox to stack the panes back into one picture."><figcaption>Nano Banana 3 splits a flat image into 3 to 6 layers, per the Gemini API changelog of 8 Dec 2026.</figcaption></figure>

## What changed from earlier Nano Banana versions?

The changelog's "Key additions" include native alpha transparency, layer decomposition, object segmentation and "Up to 8K output". Per image prices match Nano Banana 2.1 up to 4K. Google's [image generation guide](https://aistudio.google.com/docs/image-generation), read 9 Dec 2026, lists the family: Nano Banana (`gemini-2.5-flash-image`, "The legacy model"), Nano Banana Pro (`gemini-3-pro-image`), Nano Banana 2 (`gemini-3.1-flash-image`), Nano Banana 2 Lite and Nano Banana 2.1.

The same guide describes Nano Banana 2.1 as working "across 1K, 2K, and 4K resolutions", while Nano Banana 3 adds 8K. For Nano Banana 2 it says: "Use Nano Banana 3 for new projects." The changelog adds that `gemini-nano-banana-2.1` "remains available with no announced shutdown date".

Google also claims better multi turn consistency, subject consistency and text rendering.

## Where can you use Nano Banana 3 today?

Google names the Gemini app, Google AI Studio, the Gemini API, Gemini for business and Google Flow. Its launch post of 8 Dec 2026 adds that "Availability and specific features will vary by product", and splits it by audience:

- **Everyone:** the Gemini app, Google Search and Gemini Notebook.
- **Creatives:** Google Flow, plus partner tools such as Adobe, Comfy and Figma Weave.
- **Builders:** Google Antigravity, the Gemini API paid tier, and Google AI Studio "with a paid API key or if you're a Google AI Pro or Ultra subscriber".
- **Enterprises:** Gemini for business via the API, Google Ads, and Docs, Slides and Drive for select Workspace plans.

The [Gemini app post](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/) says: "All Gemini users 18 and older have access to Nano Banana 3, though limits vary depending on your subscription." You can make up to four images at once, or up to 10 on Google AI Pro and Ultra.

<figure class="mg" data-scene="kite"><img src="/blog/assets/media/nano-banana-3/kite.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, four kites rise one after another on soft white strings: a yellow kite labelled Gemini app, a sky kite labelled Google AI Studio, a mint kite labelled Gemini API and a lilac kite labelled Google Flow, each with a blue tail that waves. Tap a kite to lift it higher."><figcaption>Google's launch post of 8 Dec 2026 names the Gemini app, Google AI Studio, the Gemini API and Google Flow among the places to use Nano Banana 3.</figcaption></figure>

## How much does Nano Banana 3 cost?

In the Gemini API, a Standard image costs "$0.0336 per 1K image" and $0.3402 at 8K, per Google's [pricing page](https://aistudio.google.com/docs/pricing) read 9 Dec 2026. On that page on 9 Dec 2026, the token rates are $1.50 per 1M input tokens, $7.50 per 1M text and thinking output tokens and $30.00 per 1M image output tokens.

Batch cuts each per image price by about half, to $0.0168 at 1K and $0.1701 at 8K (pricing page, 9 Dec 2026). The Free Tier column reads "Not available". Search grounding gives 5,000 free requests per month, then $14 per 1,000 (9 Dec 2026).

Google Cloud's [announcement](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3) of 9 Dec 2026 says Gemini for business gets it "at the same price as Nano Banana 2.1 ($0.034 / image at 1K)".

<figure class="mg" data-scene="stamp"><img src="/blog/assets/media/nano-banana-3/stamp.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, four postage stamps drop onto a soft white envelope one by one: a yellow stamp reading 1K $0.0336, a sky stamp reading 2K $0.0504, a mint stamp reading 4K $0.113 and a lilac stamp reading 8K $0.3402. A blue postmark reading Standard prints across them. Tap a stamp to flip it to its Batch price."><figcaption>Standard prices per image for Nano Banana 3 on Google's Gemini API pricing page, read 9 Dec 2026.</figcaption></figure>

## Does Nano Banana 3 add a watermark?

Yes: Google's launch post says every image generated or edited with Nano Banana 3 "carries our imperceptible SynthID watermark and C2PA Content Credentials". You can check an image in the Gemini app, Google Search, Gemini in Chrome or SynthID Detector, Google says. The image generation guide repeats that "All generated images include a SynthID watermark."

## How do you start with the Nano Banana 3 API?

Get a paid Gemini API key, then call the model `gemini-nano-banana-3`. This Python sample, trimmed from Google's [image generation guide](https://aistudio.google.com/docs/image-generation), read 9 Dec 2026, shows the shape:

```python
from google import genai
import base64

client = genai.Client()
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
)
with open("generated_image.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

Limits to know, from the [model page](https://aistudio.google.com/docs/models/gemini-nano-banana-3) on 9 Dec 2026: 131,072 input tokens, 65,536 output tokens, text, image and video in, image and text out. Function calling and structured outputs are not supported; the Batch API is. Output is 1K by default, with 2K, 4K or 8K on request, and thinking levels are minimal, medium (the default) and high, per the changelog. The guide allows up to 14 reference images, with up to 10 object images and up to 4 character images for Nano Banana 3.

Our view: start at 1K and move up only for final output. On Google's prices of 9 Dec 2026, an 8K image costs about ten times a 1K one.

For Google's latest voice model, see [Gemini 4 Live: Price, API and Where to Use It (Dec 2026)](/blog/gemini-4-live/). For another Gemini launch page, see [Gemini 4 Neon: Price, API and How It Compares (Nov 2026)](/blog/gemini-4-neon/).

## Sources

- [Google: Nano Banana 3 brings precise creative control to your images](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/), 8 Dec 2026
- [Google: Introducing Nano Banana 3 and a fresh new image experience in Gemini](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/), 8 Dec 2026
- [Google Cloud: Introducing Nano Banana 3: Precision and control over every image, at enterprise scale](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3), 9 Dec 2026
- [Gemini API changelog](https://aistudio.google.com/docs/changelog), [pricing](https://aistudio.google.com/docs/pricing), [model page](https://aistudio.google.com/docs/models/gemini-nano-banana-3) and [image generation guide](https://aistudio.google.com/docs/image-generation), all read 9 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/nano-banana-3/motion.css"><script defer src="/blog/assets/media/nano-banana-3/motion.js"></script>
