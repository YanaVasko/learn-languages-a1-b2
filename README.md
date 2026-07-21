# Learn French — A1/A2

A static, no-build web app for learning French at A1 (Beginner) or A2 (Elementary) level.

**Live:** https://learn-french-a1-a2-yv.vercel.app

## Features

- Level picker (A1 / A2), each with an 8-week study plan
- Per-topic exercises: Flashcards, Quiz, Fill in the Blank, Speak (speech recognition), Listen (text-to-speech quiz), Read (comprehension)
- Grammar lessons with practice quizzes
- Reference tables (numbers, months, days, colors, key verbs)
- Timed mock exam with pass/fail scoring
- Progress tracked per topic in `localStorage`

## Project structure

```
index.html      Level picker — redirects to dashboard.html?level=A1|A2
dashboard.html  Main app shell (plan, topics, grammar, reference, exam)
app.js          All data (vocab, grammar, exam questions) and app logic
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
