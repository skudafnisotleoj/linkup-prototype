# LinkUp

A free platform for the UK's grassroots creatives to connect, collaborate and share ideas.
Working name only: check the trade mark register before launch.

## What is in this repository

| Folder | What it is |
|---|---|
| `prototype/` | Clickable HTML prototype: feed, messages, creatives, collabs, ideas, log in screens. Open `prototype/index.html` in a browser to look around. |
| `app/`, `lib/`, `supabase/` | Real starter app (Next.js and Supabase): sign up, log in, password reset and profiles. |

## Prototype notes

- It is for design and testing only. Passwords are not checked or saved.
- Outside Claude, the shared feed and messages show an "isn't available" notice, and the
  Creatives, Collabs and Ideas tabs save only in your own browser.
- Messages in the prototype are not private.

## Run the real starter app

See the steps below, which come from the starter's setup notes.

1. Install Node.js (current LTS) and VS Code.
2. Create a project at supabase.com in the London region.
3. In Supabase, open SQL Editor, paste all of `supabase/schema.sql` and run it once.
4. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key
   (Project Settings > API). Never put a secret or service_role key in this app.
5. In Authentication > URL Configuration, set the Site URL to http://localhost:3000 and add
   http://localhost:3000/profile and http://localhost:3000/reset as redirect URLs.
6. Run `npm install`, then `npm run dev`, and open http://localhost:3000

Supabase's built-in email sender is for testing only. Set up your own email service (SMTP) before launch.

## Before launch

Terms, privacy notice, account deletion, reporting and blocking, moderation, Online Safety Act
risk assessments, ICO registration check and a security review. See the LinkUp plan document.
