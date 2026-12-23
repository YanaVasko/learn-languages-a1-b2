# Learn languages — A1/A2/B1/B2

A static, no-build web app for learning French across all four CEFR levels: A1 (Beginner), A2 (Elementary), B1 (Intermediate), and B2 (Upper-Intermediate).

**Live:** https://learn-languages-a1-b2.vercel.app

## Features

- Level picker (A1 / A2 / B1 / B2), each with an 8-week, 8-topic study plan
- Per-topic exercises: Flashcards, Quiz, Fill in the Blank, Dialogue (tap-to-listen conversations), Speak (speech recognition), Listen (text-to-speech quiz), Read (comprehension)
- Grammar lessons with practice quizzes, scaled to each level (articles/être/avoir at A1 up to subjunctive/passive voice/reported speech at B2)
- Reference tables (numbers, months, days, colors, key verbs) plus a Useful Phrases page (small talk, emergencies, texting, dining, and more — independent of level)
- Multi-section mock exam per level modeled on the real DELF A1/A2/DELF B1/DALF B2 structure: reading passage, listening (text-to-speech), and grammar & vocabulary, scored out of 100 with a section breakdown
- Progress tracked per topic in `localStorage`

## Project structure

```
index.html      Level picker — redirects to dashboard.html?level=A1|A2|B1|B2
dashboard.html  Main app shell (plan, topics, grammar, reference, exam)
data.js         All content: vocab, fill-blank, readings, grammar, dialogues, phrases, exams
app.js          App logic (rendering, navigation, exercise/exam engines)
style.css       Shared styles
vercel.json     Static build config for Vercel
```

Plain HTML/CSS/JS — no framework, no build step, no dependencies.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

```bash
vercel --prod
```
