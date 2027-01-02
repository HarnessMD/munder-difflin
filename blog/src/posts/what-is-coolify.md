---
title: "What Is Coolify? What It Costs and the Work That Stays With You"
seoTitle: "What Is Coolify? Cost, Upkeep and When to Skip It"
description: "Coolify is free, open source software that runs your app on a server you rent. What it costs, which jobs stay yours each month, and a list to copy."
date: 2027-01-02
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "what is coolify"
secondaryKeywords: ["coolify", "is coolify free", "coolify pricing", "coolify vs vercel", "coolify vs dokploy", "coolify requirements"]
tags: ["Guides", "solopreneurs", "Open Source", "Cost"]
faq:
  - q: "Is Coolify paid or free?"
    a: "Self hosted Coolify is free with every feature. Coolify Cloud, where Coolify's team runs the dashboard, starts at $5 a month for two servers. You pay for your own servers either way. Price page read 27 Dec 2026."
  - q: "Is Coolify legit?"
    a: "Yes. It is an open source project under the Apache 2.0 licence, with its code, releases and security advisories public on GitHub. The security of your server and your app stays your job."
  - q: "Does Coolify include a server?"
    a: "No. Self hosted or on Coolify Cloud, you bring the server your app runs on, says Coolify's price page, read 27 Dec 2026."
  - q: "Does Coolify Cloud back up my app?"
    a: "Not by itself. Coolify's docs, read 27 Dec 2026, say its team backs up the Cloud dashboard. Your app's data and your databases are yours to back up and to test."
  - q: "Can I run Coolify on a small server?"
    a: "Coolify asks for 2 cores, 2 GB of memory and 10 GB of free disk. Its docs, read 27 Dec 2026, say it can run on less, but that this isn't recommended."
---

Coolify is free, open source software that runs your app and its database on a server you control, from one dashboard. The server bill and the upkeep stay yours. For solopreneurs who built a small app with an AI agent: what Coolify costs, and what you do each month. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-coolify&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Coolify used for?

Running your own apps, databases and ready made services without a platform such as Vercel, Netlify or Heroku. You connect a server and your code. Coolify builds the app, starts it, and handles its domain and HTTPS. If Coolify itself stops, apps that are already running keep running, say its [docs](https://coolify.io/docs/core/what-is-coolify), read 27 Dec 2026.

## Is Coolify free?

The software is, the server isn't. From [Coolify's price page](https://coolify.io/pricing), read 27 Dec 2026:

| | Self hosted | Coolify Cloud |
| --- | --- | --- |
| Price | Free, with all features | $5 a month for two servers, $3 for each extra one |
| Dashboard runs on | Your server | Coolify's servers |
| Your app runs on | A server you pay for | A server you pay for |

For itself, Coolify [asks for](https://coolify.io/docs/start-with-self-hosted) Linux, 2 cores, 2 GB of memory and 10 GB of free disk. Your app comes on top. One example: Hetzner's CPX22 (2 virtual cores, 4 GB) [starts at €16.99 a month](https://www.hetzner.com/cloud/regular-performance) before VAT, depending on location, read 27 Dec 2026.

## What do you still do yourself every month?

The server and your customers' data, in both versions. From [Coolify's own comparison](https://coolify.io/docs/core/selfhosted-cloud-comparison), read 27 Dec 2026:

| Job | Self hosted | Coolify Cloud |
| --- | --- | --- |
| Update Coolify | You | Coolify's team |
| Back up Coolify itself | You | Coolify's team |
| Update the server's system | You | You |
| Back up your app's data, test the restore | You | You |
| Firewall, DNS, passwords | You | You |

<figure class="mg" data-scene="boats"><img src="/blog/assets/media/what-is-coolify/boats.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An owner stands with one foot in each of two rowing boats, labelled dashboard and your server, and turns in circles. A rower in a mint cap, labelled Coolify Cloud, climbs into the first boat and rows it away in a straight line. The owner sits down in the second boat and starts to row. Tapping the scene plays it again."><figcaption>Coolify Cloud runs the dashboard. Your server still needs you.</figcaption></figure>

## How do you keep a backup that really helps?

Keep a copy elsewhere, and restore one as a test. Coolify can back up databases such as PostgreSQL, MySQL and MongoDB on a schedule. The file lands on the same server. A copy goes elsewhere only if you connect a storage, such as S3 or SFTP, and switch it on in the schedule. Coolify's [backup docs](https://coolify.io/docs/databases/backups), read 27 Dec 2026, warn that a successful backup only proves a file was created.

This schedule doesn't cover Redis, Dragonfly or KeyDB. Files your users upload need their own [storage backup](https://coolify.io/docs/core/persistent-storage/storage-mounts/backups), and Coolify has no restore button for it.

<figure class="mg" data-scene="trunk"><img src="/blog/assets/media/what-is-coolify/trunk.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An owner locks a spare key in the trunk of a small blue car, labelled same server. The first key drops through a grid in the pavement, and the spare one lies inside the locked car. Then it all rolls back: a neighbour across the street hangs the spare key on a hook, labelled a copy elsewhere, and the car opens. Tapping the scene plays it again."><figcaption>A backup on the same server is a spare key locked in the car. Keep a copy elsewhere.</figcaption></figure>

## What happens when the disk is full or the site is down at night?

Coolify can warn you, and the fixing is up to you. Unused Docker files can fill the disk and stop new deployments. Coolify can [clean up](https://coolify.io/docs/core/infrastructure/servers/automated-docker-cleanup) on a schedule. Keep its option to delete unused volumes off: one of them can hold your data.

It can also message you, once you connect a channel, when an app stops or a server can't be reached. But if Coolify shares the server with your app and that server goes down, no message comes. And the dashboard can say running while no customer gets in. Checking your public address takes an external system, say its [docs](https://coolify.io/docs/core/observability/monitoring/overview), read 27 Dec 2026: add an outside check.

<figure class="mg" data-scene="snowman"><img src="/blog/assets/media/what-is-coolify/snowman.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Inside a small shop an agent ticks a list, labelled running. Outside, a giant snowman blocks the door and three customers look up at it. An owl on a lamp post, labelled outside check, rings a bell. The owner looks out of the window, then pushes the snowman aside with a broom. Tapping the scene plays it again."><figcaption>Inside: running. Whether a customer gets in, only an outside check tells you.</figcaption></figure>

## What goes on the list for day one and each month?

These jobs, for you or an agent that helps you. On Cloud, skip the backup and updates of Coolify itself:

```text
DAY ONE
[ ] Create the admin account the moment the install ends, before
    anyone else can. Turn on 2FA.
[ ] Self hosted: save the APP_KEY, which a restore needs, in a
    password manager, never in a chat.
[ ] Schedule backups: Coolify itself, each database, uploaded files.
[ ] Send a copy elsewhere. Restore one into a throwaway database.
[ ] Turn on messages for: backup failure, disk usage, server
    unreachable, server patching.
[ ] Set up an outside check of the public address.

EACH WEEK
[ ] Read Coolify's release notes. Security release? Back up, update today.

EACH MONTH
[ ] Server, Security, Patching (beta): back up, pick a quiet hour, update.
[ ] Check the free disk space. Restore the last copy into a throwaway
    database, never into the live one.

RULES FOR AN AGENT
Look, don't touch. Show me the exact step, what it changes and how to
undo it. Wait for my yes, each time, before you install, update,
deploy, stop, restart, open or close a port, change DNS, a firewall
rule or any setting, restore, overwrite, delete, copy data off the
server, buy or sign in. Never ask me for a key or password.
```

A rule in a prompt isn't a lock. If you connect an agent to Coolify, [give its token only the read permission](https://coolify.io/docs/mcp/security). More on [approving what agents do](/blog/human-in-the-loop-approving-ai-agents/).

## Is Coolify safe?

It can be, if you update fast and guard the dashboard, which holds the keys to your servers. On 1 Dec 2026 Coolify published nine [security advisories](https://github.com/coollabsio/coolify/security/advisories), two of them critical. Affected, depending on the advisory: versions before 4.1.1, 4.1.2, 4.2.0 or 4.4.0.

The [release notes](https://github.com/coollabsio/coolify/releases) of 4.7.12, from 17 Dec 2026, say to update immediately because of critical flaws in software Coolify uses. The latest stable release on 27 Dec 2026 was 4.7.13. Self hosted, you can turn on [automatic updates](https://coolify.io/docs/core/instance-management/update). Set up Coolify's own backup first, or they run without one. Your app's code needs care too, above all if [nobody has read it](/blog/what-is-vibe-coding/).

## Coolify vs Vercel vs Dokploy: which one fits?

Coolify or Dokploy if you accept the server work, Vercel if you don't. From each maker's pages:

* **Vercel** runs the servers. [Hobby](https://vercel.com/docs/plans/hobby) is free, for [personal or non commercial use only](https://vercel.com/legal/terms). [Pro](https://vercel.com/docs/plans/pro-plan) is $20 a month before tax on 27 Dec 2026, with $20 of usage included. More usage costs extra.
* **Dokploy** also runs on your own server, free. Its [Cloud](https://docs.dokploy.com/docs/core/cloud) starts at $19.99 a month with a server, or $4.50 a month for each server you bring, on 27 Dec 2026.

## When should you not use Coolify?

When an hour offline would cost you more than you save, and nobody else can step in. To decide, take today's monthly hosting bill, subtract what the new setup costs a month, and divide the rest by the hours the list takes each month. Less than your hour is worth? Stay.

[Munder Difflin](https://harnessmd.com/download?src=what-is-coolify&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026: the pages linked above, and Coolify's [security model](https://coolify.io/docs/core/security-model) and [instance backup](https://coolify.io/docs/core/backup-and-recovery/instance-backup).

<link rel="stylesheet" href="/blog/assets/media/what-is-coolify/motion.css"><script defer src="/blog/assets/media/what-is-coolify/motion.js"></script>
