---
title: "AI for Ecommerce: Product Pages and Replies for a Small Shop"
description: "AI for ecommerce on one real task: turn a product spreadsheet into product page copy and a reply sheet for buyer questions, then check every claim."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai for ecommerce"
secondaryKeywords: ["ai for ecommerce product descriptions", "ai tools for ecommerce", "ai for online store", "ai product descriptions"]
tags: ["Use Cases", "solopreneurs"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can AI write product descriptions for my online store?"
    a: "Yes. An agent can turn a product spreadsheet into titles, descriptions and bullet points. It only knows what is in your files, so a person checks every claim before a page goes live."
  - q: "Can AI answer customer questions for a small shop?"
    a: "It can draft the replies. Put your shop policies in a file, have an agent write a reply sheet, and read each reply before you send it. Anything about safety or materials needs your own check."
  - q: "Is it safe to let AI write product claims?"
    a: "Only with a person checking. In the US, section 5 of the Federal Trade Commission Act (15 U.S. Code § 45) says \"unfair or deceptive acts or practices in or affecting commerce, are hereby declared unlawful\". Check each safety and materials claim against your supplier's sheets, and ask a professional if you are unsure."
  - q: "How do I run it again when I add products?"
    a: "Set a Weekly schedule in Automations that tells your orchestrator to write pages for new rows in the spreadsheet. Each run lands in Inbox, and Claims Checker reviews them too."
  - q: "Do I need to code to use AI for ecommerce this way?"
    a: "No. You fill in a short form for each agent and write the brief in plain words."
---

AI for ecommerce, for a one person shop, means agents that turn your product spreadsheet into page copy and draft replies to buyer questions, while you check every claim. This page shows the input (five candles, four questions), the agent setup, and the finished files. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-ecommerce&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What can AI do for a small online shop?

It can draft product pages and customer replies from your facts, and cannot know what you leave out. One agent writes, a second checks every claim against your files, and you decide what goes live.

## What do you need?

You need the app with one engine signed in. Make a new empty folder called `candle-shop`, as the install guide advises, and put three small files in it. The shop, Little Ember Candle Co., is made up.

## What goes in?

A product sheet, the questions buyers ask most, and your shop notes.

Sample input:

```
products.csv
name,scent,size,burn_time,price,materials
Morning Porch,lemon and basil,8 oz,40 hours,$22,soy wax; cotton wick; amber glass jar
Old Library,cedar and vanilla,8 oz,40 hours,$22,soy wax; cotton wick; amber glass jar
Sea Glass,sea salt and sage,12 oz,60 hours,$30,soy wax; cotton wick; clear glass jar
Orchard,apple and clove,4 oz,20 hours,$12,soy wax; cotton wick; tin
Night Shift,lavender and black tea,12 oz,60 hours,$30,coconut soy blend; wood wick; ceramic vessel

questions.txt
1. Are your candles safe to burn around my cat?
2. Is the wax natural? Any paraffin?
3. How long does shipping take, and do candles melt in summer?
4. Why does my candle tunnel down the middle?

shop-notes.txt
Ships within 2 business days. June to August: ships Monday to Wednesday only.
Care: trim the wick to 1/4 inch before each burn. Let the first burn melt
the wax to the edge, or the candle can tunnel.
```

## How do you set up the agents?

Two agents, a writer and a reviewer, and one brief from Home. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name**: Shop Writer. **Role: what this agent owns**: product pages and customer replies. **Goal: what done looks like, in one line**: `product-pages.md` and `replies.csv`, using only facts in the input files. **Folder**: `candle-shop`. Pick a signed in **Provider** and **Model**, and press **Add agent**.
3. Add a second agent. **Name**: Claims Checker. **Role**: checks the writer's files against the inputs. **Goal**: `check.md`, every safety, materials or burn time claim marked backed or not. **Folder**: `candle-shop`.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```
In candle-shop, read products.csv, questions.txt and shop-notes.txt.
Shop Writer: write product-pages.md, with a title, a description of about
60 words and 3 bullet points per product. Write replies.csv (question, reply),
each reply under 50 words. Use only facts in the files. Never invent safety
claims, certifications or shipping times.
Claims Checker: then check both files against the inputs and write check.md:
each safety, materials or burn time claim, backed or not, and what to check.
```

As [harnessmd.com](https://harnessmd.com/) puts it: "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent." More in [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/).

## What comes out?

Three files in `candle-shop`. Your own output will differ, and a person reviews it before it reaches a customer. Below is the first of five products.

Sample output:

```
product-pages.md

## Morning Porch: Lemon and Basil Soy Candle, 8 oz
Lemon and basil, like a kitchen window open in the morning. This 8 oz candle
is poured in soy wax with a cotton wick, in an amber glass jar you can reuse
when it is done. It burns for about 40 hours. Trim the wick to 1/4 inch before
each burn, and let the first burn melt the wax to the edge.
- Scent: lemon and basil
- 8 oz, about 40 hours of burn time, $22
- Soy wax, cotton wick, amber glass jar

replies.csv
question,reply
"Are your candles safe to burn around my cat?","We cannot make any claim about pet safety. Each candle's wax, wick and container are listed on its page; please ask your vet before you burn one near your cat."
"Is the wax natural? Any paraffin?","Four of our candles are soy wax. Night Shift is a coconut soy blend. We are checking with our wax supplier about paraffin and will write back."
"How long does shipping take, and do candles melt in summer?","We ship within 2 business days. From June to August we ship Monday to Wednesday only."
"Why does my candle tunnel down the middle?","The first burn needs to melt the wax to the edge, or the candle can tunnel. Trim the wick to 1/4 inch before each burn."

check.md
1. "jar you can reuse" (Morning Porch): NOT BACKED. Remove it.
2. Burn times: backed by products.csv. Confirm with your own test burns.
3. Cat reply: SAFETY. Promises nothing; read it word for word.
4. Paraffin: NOT BACKED. Check the supplier's spec sheet first.
5. Soy wax, coconut soy blend, wood wick: backed. Match supplier invoices.
6. Summer melting: nothing in the inputs; the reply skips it. Answer it yourself.
```

## What must you check before it goes live?

Every safety and materials claim, against your own records. In the US, section 5 of the Federal Trade Commission Act ([15 U.S. Code § 45](https://www.law.cornell.edu/uscode/text/15/45)) says "unfair or deceptive acts or practices in or affecting commerce, are hereby declared unlawful". That is the statute, not advice; ask a professional if unsure.

Our view: read `check.md` first. Cut any line you cannot point to in a supplier sheet, an invoice or your own test burns. Words like "natural" or "pet safe" need proof you hold, not a good guess. Read each reply as the buyer would.

## How do you run it again for new products?

Add the new rows to `products.csv` and let a schedule pick them up.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: New product pages. **When**: **Weekly**; pick the days and the time.
3. **Sends to**: your orchestrator.
4. **Message**: `In candle-shop, write pages for new rows in products.csv, then have Claims Checker update check.md.`
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. More in [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/). The solopreneurs kit starts at [AI for small business: turn a client email into a quote](/blog/ai-for-small-business/). If you also make what you sell, [Claude 3D Builds](/blog/claude-3d-builds/) covers designing a part to print and what to check first.

## Where do you start?

Put your real product sheet in `candle-shop`, add the two agents, and send the brief. [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-ecommerce&cta=end).

## Sources

* [15 U.S. Code § 45](https://www.law.cornell.edu/uscode/text/15/45), Cornell LII. Read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), the Munder Difflin home page. Read 11 Dec 2026.
