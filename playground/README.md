## Interactive visual learning tools

The lesson workspace includes two browser-native visual tools:

- **UML Explorer:** switch between class/object, inheritance, composition, polymorphism and encapsulation diagrams.
- **Memory Lab:** step through a class definition, instance creation, `self` initialization and a bound method call. The object cards update at each step.

Both tools are keyboard-operable and use text-based explanations alongside the diagrams. Their navigation is covered by the Playwright browser smoke test.

# Kodryva — Interactive learning lab

A browser-based, gamified Python OOP practice space. Edit code, run it with Pyodide, pass a mission's checks and earn XP.

## Open locally

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/playground/`. The Pyodide 0.27.7 runtime is loaded from its CDN, so an internet connection is required.

## 50-stage curriculum

The curriculum browser is organized into five worlds: Python Foundations, Class Design, Object Relationships, Advanced OOP, and Architecture and Projects. Each of the 50 stages includes a learning objective, guided lesson, Python example, practice prompt, hint, executable coding challenge and knowledge check. All five worlds are interactive; stages 41–50 complete the curriculum with SOLID, dependency injection, repositories, service layers, domain modeling, configuration and three integrated projects. The five core OOP missions are also available as a separate practice track. See [CURRICULUM.md](CURRICULUM.md).

## Interactive lessons

All 50 stages now include guided lesson content, Python examples, practice prompts, hints, executable coding challenges and a multiple-choice knowledge check. Stages 1–10 cover Python foundations; stages 11–20 cover class design, instance state, methods, class and static methods, properties and object representations; stages 21–30 cover inheritance, overriding, super(), IS-A, composition, aggregation, polymorphism, duck typing, abstract base classes and Protocols; stages 31–40 cover dataclasses, enums, operator overloading, iterators, generators, context managers, descriptors, mixins, multiple inheritance and MRO, and OOP testing. Learners load incomplete starter code into the shared editor, edit it, run it in Pyodide and pass stage-specific assertions. The module-import challenge is syntax/AST-validated without importing a nonexistent example module. A stage is marked complete only after both its coding challenge and knowledge check are passed and the learner explicitly selects Complete stage. Stage completion is stored locally under `python-oop-academy-stage-progress-v1`, separately from the five core OOP mission XP.

## Academy features

- Five guided missions: classes, inheritance, composition, polymorphism and encapsulation
- Editable Python code with Tab indentation and Ctrl/Cmd + Enter
- Run code, pass mission-specific checks and answer a concept quiz
- Earn 20 XP only after both the coding task and concept quiz are passed
- Three ranks: Novice, Apprentice and Practitioner
- XP progress bar, mission completion percentage and persistent browser progress
- Reset starter code and clear console output
- Responsive dark interface

## Accounts and cloud progress

Cloud synchronization is optional and uses Supabase Auth plus a per-user `academy_progress` row protected by Row Level Security (RLS). Users can create an account, sign in and sign out. The app merges local and cloud completion records so progress is not lost when switching devices.

1. Create a Supabase project.
2. Open the SQL Editor and run [`../supabase/schema.sql`](../supabase/schema.sql).
3. Edit `supabase-config.js` and enter the project URL and public anon/publishable key. Both values are public browser configuration; committing them is expected for a static deployment. Never put a service-role key or other privileged secret in this file.
4. Configure the Supabase Auth site URL and allowed redirect URLs for your deployed Academy address and local development URL.
5. Deploy the site. The account panel becomes active when valid configuration is present.

The browser key is public by design; never put a Supabase service-role key or any private secret in this static site. RLS ensures each signed-in user can access only their own progress row. Database constraints also reject unknown mission keys, stage numbers outside 1–50, null array entries and oversized progress arrays. Without configuration, the Academy continues to work with local browser storage.

Mission progress uses `python-oop-academy-progress-v1`; 50-stage progress uses `python-oop-academy-stage-progress-v1`. Cloud progress merges completed items rather than overwriting them. The database independently validates the allowed mission identifiers and stage range, so client-side validation is not the only integrity boundary. Clearing browser site data removes the local copy, but signed-in cloud progress remains available.

On the new GitHub Pages deployment, update Supabase Auth redirects to include `https://cavusogluercument.github.io/kodryva/playground/`. The existing public browser configuration is retained; authentication must be verified after deployment.

## Runtime and safety notes

Python executes client-side through WebAssembly using Pyodide. This static demo does not upload code to an application backend. Browser execution is not a security guarantee: do not enter secrets or sensitive data, and avoid untrusted or infinite-looping code that can consume resources or freeze the tab. Reload the page to stop a stuck run.

## Files

- `index.html` — page structure
- `styles.css` — responsive dark UI
- `app.js` — missions, runtime, checks and local/cloud progress bridge
- `account.js` — optional Supabase sign-up, sign-in and progress synchronization
- `supabase-config.example.js` — public client configuration template
- `../supabase/schema.sql` — progress table and per-user RLS policies
- `curriculum.js` — five worlds and 50 stage outlines
- `stage-lessons.js` — guided lessons for stages 1–50
- `stage-challenges.js` — executable challenges and automated checks for stages 1–50
- `../tests/browser-smoke.mjs` — Playwright browser test covering all 50 stages, capstone completion, persistence and mobile layout

The GitHub Actions workflow runs Python checks across Python 3.10–3.13 and a separate Chromium-based browser smoke test. Desktop and mobile screenshots are uploaded as a workflow artifact.
