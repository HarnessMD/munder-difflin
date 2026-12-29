---
title: "What Is Umber Finch? The Claude Desktop File, Explained"
seoTitle: "What Is Umber Finch? The Claude Desktop File, Explained"
description: "Umber Finch was a hidden fraud check in Claude Desktop, tested December 15 to 27, 2026. What it collected, what the file means and how to remove it."
date: 2026-12-29
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "umber finch"
secondaryKeywords: ["what is umber finch", "umber finch claude", "claude desktop umber finch", "claude desktop device check"]
tags: ["Guides", "Claude", "Privacy", "Security"]
faq:
  - q: "Is Umber Finch malware?"
    a: "Anthropic calls it a fraud prevention test, says it couldn't control your device and has turned it off. Some critics use words like malware and spyware. The outside developers who examined the code called their report \"not a panic piece\", The Next Web reports. The update removes the code."
  - q: "Did Umber Finch read my Claude chats?"
    a: "No, says Anthropic: the test didn't read your chats, your documents or anything you typed. The outside developers who ran the code found no request for chat text, though they couldn't decode every command, The Next Web reports."
  - q: "How do I know if my account was in the test?"
    a: "Anthropic's help page gives no way to look it up. It says the test ran on fewer than 10% of Free, Pro, Max and Ultra accounts using Claude Desktop from December 15 to 27, 2026, and on no Team, Enterprise or API accounts. An outside developer who examined six Mac versions says umber-finch-3.json points to an accepted report from that computer. The filename alone doesn't identify the account."
  - q: "Do I have to ask Anthropic to delete my data?"
    a: "No. Anthropic says it is deleting what the test collected and you don't need to do anything. The exception is limited cases where the law requires it to keep data."
  - q: "Was Umber Finch in the Claude phone app or in Claude Code?"
    a: "Anthropic says its iOS and Android apps had code for a similar test, now off, and that coming app updates will remove it. It says the test never ran in Claude Code in the terminal."
---

Umber Finch is a fraud check that Anthropic tested inside its Claude Desktop app from December 15 to 27, 2026. Anthropic says the test is off, didn't read chats or documents, and is gone once you update. Finding umber-finch.bin alone doesn't mean the check ran on your computer. Checked 29 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-umber-finch&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## How do you remove Umber Finch?

Update Claude Desktop. Anthropic's [help page](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude), read 29 Dec 2026, says the update removes the inactive code. You need at least this version:

| Your release channel | Version without the test code |
| --- | --- |
| Stable, the default | 20.3155.2 |
| Latest | 20.9373.0 |
| Staggered, for some managed computers | 19.39161.8 |

<figure class="mg" data-scene="welcome"><img src="/blog/assets/media/what-is-umber-finch/welcome.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small brown finch waits on the roof over a front door while a person takes away an old doormat with birdseed. A small agent unrolls a clean mat labelled updated. The finch looks under a corner, finds nothing and flies off. Tapping the scene plays it again."><figcaption>The update takes the old code out.</figcaption></figure>

* **On a Mac or a Windows computer,** the app updates by itself, unless your organization manages updates. To check right away, choose Claude, then Check for Updates on a Mac, or Help, then Check for Updates on Windows.
* **On Linux,** the app waits for you. If you installed it with `apt`, check whether you added Anthropic's repository. If so, the command below updates Claude and can update other packages too. If you installed a downloaded .deb file without that repository, download and install the latest package.
* **On a computer your employer or school manages,** ask IT to install the update.
* **On a phone,** wait for the next app update. Anthropic says the related code there is already off.

```
sudo apt update && sudo apt upgrade
```

## Does finding the file mean your data was collected?

It depends on the file. Anthropic describes a file that Claude Desktop created when it asked Anthropic's servers for permission, before collecting anything. The full name tells you more:

| File name | What it points to |
| --- | --- |
| `umber-finch.bin` | The locked code of the check, packed inside the app. [Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/) found it in version 20.3155.1 for Mac, Windows and Linux |
| `umber-finch.json` | The check was switched on for your account, and the app was about to ask the server. Nothing had been collected yet |
| `umber-finch-2.json` | On a Mac, the server had sent the key that starts the check |
| `umber-finch-3.json` | The server had accepted a report from your computer |

The last three rows are an [outside developer's reading](https://github.com/LayoutXML/Umber-Finch-check) of the code in six affected Mac versions, not Anthropic's word.

The developer names these folders: `~/Library/Application Support/Claude` on a Mac, `%APPDATA%\Claude` or `%LOCALAPPDATA%\Claude-Data` on Windows, and `~/.config/Claude` on Linux.

* **No file isn't proof** that nothing ran. The app doesn't always write the last two files, the developer says, and files can be deleted.
* **Don't post the files in public.** They can contain keys, the developer warns.
* **You can look for these files yourself.** You don't need to run the developer's script.

## Were you in the test?

Most likely not, by Anthropic's count. The test reached fewer than 10% of the Free, Pro, Max and Ultra accounts that use the app. Anthropic's page doesn't offer a way to look up your own account.

<figure class="mg" data-scene="feeder"><img src="/blog/assets/media/what-is-umber-finch/feeder.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Ten windows each have the same bird feeder, one labelled the code. A brown finch labelled the check flies past, lands on just one feeder, pecks and leaves. The other nine feeders hang untouched while people look out. Tapping the scene plays it again."><figcaption>The app carried the code, but Anthropic says the check reached fewer than 10% of personal accounts using it. The ten windows are only an illustration.</figcaption></figure>

It depends on your plan, not on who owns the computer:

* **Personal plan on a work laptop:** your account may have been included.
* **Team, Enterprise or API account:** not included. Claude for Government and Claude through other cloud providers were also excluded.
* **Claude Code in the terminal:** the test never ran there.

## What did the test collect?

Details about the computer. Anthropic says they varied by device but included:

* **Identifiers:** machine IDs, hardware serial numbers and public keys from the security chip. Anthropic says these were hashed, meaning turned into a scrambled code. That happened on your computer, except for one public key the app created. Anthropic hashed that key before storing it.
* **Hardware:** the processor, memory, graphics card and disk model.
* **System and security:** the system version, disk encryption and antivirus status.
* **Network:** the type of connection, and whether a VPN or proxy was in use.
* **Region:** time zone, language and country.
* **Setup:** whether the computer was used remotely, or managed by an employer or school.
* **Certain tools:** whether the computer had certain tools, such as software that disguises a device.

<figure class="mg" data-scene="closet"><img src="/blog/assets/media/what-is-umber-finch/closet.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent measures the outside of a tall wardrobe, and processor, time zone and disk model appear on a clipboard. The doors, with a sign that says chats and documents, stay shut while a person watches from the top. Tapping the scene plays it again."><figcaption>By Anthropic's account, the test noted details of the computer and didn't read chats or documents.</figcaption></figure>

**The code could do more than that.** Anthropic says it "was broader than the test required" and could have allowed access to data that it did not collect. Outside developers ran the code offline on a Windows computer. They got a report with 136 fields, [The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic) wrote on 28 December. The fields covered user names and open network ports, which Anthropic's list doesn't name. The report shows what the code can ask for, not what was sent from real users. Sulat reports that if the server asked, the app could count key presses, clicks and mouse movements in Claude's main window for five seconds without recording which keys were pressed.

## Why did Anthropic test it?

To find fake accounts. Anthropic says it saw a spike in people making accounts in bulk and reselling them to users who are banned or live in places it doesn't support.

Sulat, a tech news site that examined the app, [found no public notice](https://news.sulat.com/2026/12/28/claude-desktop-device-check/) of the test before developers exposed it. Anthropic now says it will find ways to be more transparent when it runs similar tests. So another test is possible.

## What should you do now?

Update first, then use the moment to check what else you share with Claude:

1. **Update the app** and check the version number against the table.
2. **Tell IT if it's a work computer** and you used a personal plan on it from December 15 to 27. They may want to know.
3. **Check what you opened to Claude yourself.** Connected folders, apps and screen control are separate from this test. See [what Claude Cowork is](/blog/what-is-claude-cowork/).
4. **Look at the training switch.** It is a separate setting too: see [does Claude train on your data](/blog/does-claude-train-on-your-data/).

Claude also runs in a browser, without the desktop app. More plain guides: our [Guides hub](/blog/topics/guides/).

[Munder Difflin](https://harnessmd.com/download?src=what-is-umber-finch&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Your text still goes to the engine's maker, so its privacy rules apply there too.

## Sources

* Anthropic, [Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude), read 29 Dec 2026
* Anthropic, [Install Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop), read 29 Dec 2026
* The Next Web, [Anthropic removes a hidden Claude check that scanned some computers](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic), 28 Dec 2026
* Sulat, [Anthropic turns off Claude Desktop's hidden device check](https://news.sulat.com/2026/12/28/claude-desktop-device-check/), 28 Dec 2026, and [its follow up](https://news.sulat.com/2026/12/29/anthropic-device-check-explained/), 29 Dec 2026
* LayoutXML, [Umber Finch check](https://github.com/LayoutXML/Umber-Finch-check), the reading of the files, read 29 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-umber-finch/motion.css"><script defer src="/blog/assets/media/what-is-umber-finch/motion.js"></script>
