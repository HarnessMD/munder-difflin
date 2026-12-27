---
title: "AI for Teachers: Turn a Unit Outline Into a Week of Lessons"
description: "AI for teachers, step by step: turn a unit outline into five lesson plans, a quiz with an answer key and a family note, with a second agent checking."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai for teachers"
secondaryKeywords: ["ai tools for teachers", "ai lesson plan generator", "ai quiz generator for teachers", "how teachers can use ai"]
tags: ["Use Cases", "Non-Technical"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "How can teachers use AI?"
    a: "To draft lesson plans, a quiz with an answer key and a note to families from a unit outline the teacher writes. A second agent checks the drafts against the outline, and the teacher reviews every file before class."
  - q: "Can AI make a quiz with an answer key?"
    a: "Yes. In this guide one agent writes quiz.md, 10 questions and an answer key, from the unit outline. A second agent checks each question against the outline's goals and writes check.md."
  - q: "Should I put student names or grades into AI?"
    a: "No. This guide uses only a unit outline. FERPA regulations say a parent or eligible student must give signed and dated written consent before a school discloses personally identifiable information from education records, with listed exceptions. Follow your school's policy; this is not legal advice."
  - q: "Does the AI grade students or send the note?"
    a: "Not in this guide. The agents write files in a folder. The teacher checks them, adds anything on hold and sends the family note the usual way."
  - q: "Is there a free way to do this?"
    a: "Munder Difflin is free and open source, and each agent runs on an AI plan you already have. Its free plan covers Pro features up to a monthly allowance of work tokens."
---

AI for teachers means an AI agent drafts lesson plans, quizzes and family notes from an outline you write, and you check every file before class. This page shows a sample unit outline, the setup for a planner and a checker, and the finished `lessons.md`, `quiz.md`, `family-note.md` and `check.md`. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-teachers&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What does the sample input look like?

It is a grade 7 unit outline from Fernhollow Middle School, a made up school.

Sample input, `unit-outline.md`:

```markdown
# Water cycle, grade 7 science, week of 8 Feb 2027
Goals: students can
1. Describe evaporation, condensation, precipitation, collection
2. Explain that the sun's energy drives the cycle
3. Label a water cycle diagram
Lessons, 45 minutes each:
1. Mon: Where does a puddle go? Evaporation
2. Tue: Cloud in a jar. Condensation
3. Wed: Rain, snow, sleet, hail. Precipitation
4. Thu: Runoff, groundwater, lakes. Collection
5. Fri: Draw the whole cycle, then the quiz
Vocabulary: evaporation, condensation, precipitation, collection,
runoff, groundwater, water vapor, transpiration
Homework: Thu only. Supplies: one clear jar for Tue (optional)
```

Keep student names, grades and records out. The FERPA regulations on the U.S. Department of Education's [student privacy site](https://studentprivacy.ed.gov/ferpa) say a parent or eligible student "shall provide a signed and dated written consent before an educational agency or institution discloses personally identifiable information from the student's education records", with exceptions in §99.31. This is not legal advice; follow your school's policy.

## How do you set up the two agents?

Add a planner and a checker with **Add an agent**, both on one folder, then send one brief from **Home**. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `water-cycle-unit`, and put `unit-outline.md` in it.
2. Open **Agents** and press **Add an agent**. **Name**: Lesson Planner. **Role: what this agent owns**: lesson plans, quiz and family note for the unit. **Goal: what done looks like, in one line**: `lessons.md`, `quiz.md` and `family-note.md` use only the outline. **Folder**: `water-cycle-unit`. Pick a signed in **Provider** and **Model**; press **Add agent**.
3. Press **Add an agent** again. **Name**: Quiz Checker. **Role: what this agent owns**: checking the drafts against the outline. **Goal: what done looks like, in one line**: `check.md` lists each goal and word with Pass, Fail or Hold. **Folder**: `water-cycle-unit`. Pick a **Provider** and **Model**; press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Water cycle unit, folder water-cycle-unit.
Lesson Planner: from unit-outline.md write lessons.md (five short
plans), quiz.md (10 questions, then an answer key) and
family-note.md (homework and supplies from the outline).
Quiz Checker: then check all three against unit-outline.md and
write check.md: each goal and word, where it is covered, Pass,
Fail or Hold.
Change no other file. Ask me if the outline is unclear.
```

[Your First Hour With Munder Difflin 0.6.0: Onboarding From First Sign In to a Working Office](/blog/your-first-hour-with-munder-difflin/) shows these screens.

## What do the finished files look like?

The agents write four files in the folder; the [README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose". Your own output will differ in wording.

Sample output, `lessons.md`:

```markdown
# Lessons: The water cycle, week of 8 Feb 2027
1. Mon, evaporation: a wet paper towel dries in the sun; heat
   makes water vapor. Plants give off vapor too: transpiration.
2. Tue, condensation: hot water in a clear jar, ice on the lid;
   drops form under the lid.
3. Wed, precipitation: sort cards of rain, snow, sleet and hail.
4. Thu, collection: pour water on soil and stones to show runoff
   and groundwater. Homework: one place water collects near home.
5. Fri: draw and label the cycle the sun drives, then the quiz.
```

Sample output, `quiz.md`:

```markdown
# Quiz: The water cycle
1. What makes a puddle evaporate?
2. Name the change from water vapor to drops.
3. In the jar, where did drops form?
4. Name two kinds of precipitation.
5. What is runoff?
6. Where is groundwater found?
7. What is the gas form of water called?
8. What is transpiration?
9. Order these: precipitation, evaporation, collection, condensation.
10. Label the four stages on the class diagram.
## Answer key
1 heat from the sun. 2 condensation. 3 under the cold lid. 4 any two
of rain, snow, sleet, hail. 5 water flowing over the ground. 6 in
soil and rock. 7 water vapor. 8 plants giving off water vapor.
9 evaporation, condensation, precipitation, collection. 10 as in 9.
```

Sample output, `family-note.md`:

```markdown
Dear families,
This week grade 7 science studies the water cycle. Thursday is the
only homework night: note one place water collects near home. If
you can, send one clear jar by Tuesday; it is optional. Friday ends
with a short quiz. Thank you.
Grade 7 science, Fernhollow Middle School
```

Sample output, `check.md`:

```markdown
# Check against unit-outline.md
Goal 1, four stages: lessons 1 to 4; Q2 to Q6, Q9. Pass
Goal 2, sun drives it: lessons 1 and 5; Q1. Pass
Goal 3, label a diagram: lesson 5; Q10. Hold: quiz.md has no diagram
Vocabulary: all 8 words in lessons.md and quiz.md. Pass
Answer key: 10 answers, each taught in a lesson. Pass
Family note: homework Thu only, jar optional for Tue. Pass
Problems: 1 hold (Q10)
```

## What must a teacher check before class?

Read `check.md` first, then every file.

* **Any Fail or Hold line.** Q10 needs the class diagram before you print.
* **The science.** Check every answer in the key; an agent can be wrong and sound sure.
* **Timing.** Fit each plan to your class.
* **The family note.** Send it through your school's usual channel.

An agent's question waits in **Inbox**, under **Ask me**; type a short answer and press **Answer**.

## How do you run it again for the next unit?

Put a new `unit-outline.md` in the folder and send the same brief from **Home**. Planning a week at a time? Use **Automations**:

1. Press **New automation**, then **Schedule**.
2. **Label**: Friday unit plan. **When**: **Weekly**; it starts on weekdays, so tap M, T, W, T to leave F, and set 15:00. **Sends to**: your orchestrator. **Message**: the brief, starting "Next unit" instead of "Water cycle unit".
3. Turn the switch on and press **Save**.

Each run lands in **Inbox**; swap the outline first. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) says a schedule on your computer "runs while the app is open".

The same pattern fills a report in [Weekly Report Template: Copy It, Then Let Two AI Agents Fill It](/blog/weekly-report-template/).

If you work in a US K-12 school, our [Claude for Teachers guide](/blog/claude-for-teachers/) explains who gets Claude free and how to sign up.

## Ready to plan your next unit?

Write your outline, then [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-teachers&cta=end) and add the two agents.

## Sources

* [FERPA regulations, 34 CFR Part 99](https://studentprivacy.ed.gov/ferpa), U.S. Department of Education, read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026.
