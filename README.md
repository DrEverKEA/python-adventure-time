# Python Adventure Time

An interactive, mobile-first Python learning platform that runs real Python directly in the browser using WebAssembly—no backend servers required.

**Live Demo:** [python-adventure-time.vercel.app](https://python-adventure-time.vercel.app)

## Features

- **In-Browser Python Execution:** Runs real Python 3 via Pyodide (WebAssembly) isolated inside a dedicated Web Worker, with fresh execution namespaces per run and a 5-second infinite-loop kill switch.
- **Interactive Lesson Player:** Supports multiple exercise types powered by a TypeScript discriminated union—interactive quizzes, step-by-step algorithm visualizers (e.g., Two Pointers), and CodeMirror 6 coding challenges with automated assertion grading.
- **Adventure Map & Persistent Progress:** Duolingo-style winding lesson path with automatic unlocking, idempotent XP tracking, and `localStorage` persistence via Zustand.
- **Schema-Validated Curriculum:** All lessons and exercises are validated at build/test time using Zod schemas and cross-field `.superRefine()` rules.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Motion, Lucide Icons
- **Code Editor & Runtime:** CodeMirror 6 (`@uiw/react-codemirror`), Pyodide (WebAssembly Web Worker)
- **State & Validation:** Zustand (`persist` middleware), Zod
- **Testing & CI/CD:** Vitest, React Testing Library, ESLint, GitHub Actions, Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run full quality gate (typecheck, lint, unit & UI tests)
npm run typecheck && npm run lint && npm run test
```

## Architecture

```text
src/
├── app/                # App shell and React Router configuration
├── curriculum/         # Zod schemas, section modules, and data integrity tests
├── features/
│   ├── adventure-map/  # Winding lesson path and unlock logic
│   ├── lesson-player/  # QuizCard, AlgoVisualizer, CodeChallenge, LessonPlayer
│   ├── progress/       # Persisted Zustand XP & completion store
│   └── python-runner/  # Pyodide Web Worker and timeout-protected React hook
└── shared/             # Reusable UI primitives (e.g., InlineCodeText)
```