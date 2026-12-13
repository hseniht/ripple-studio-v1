# Ripple Studio

A responsive yoga and movement studio website built with Next.js App Router. The current pages use mock studio information and do not require a backend.

## Routes

- `/` — Homepage
- `/about` — Studio story and values
- `/classes` — Class descriptions
- `/pricing` — Sample pricing options
- `/schedule` — Sample weekly timetable
- `/contact` — Studio details and enquiry form
- `/admin/login` — Admin sign-in placeholder

## Getting started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Mock data and reusable components

Studio classes, pricing options, and timetable entries are in `lib/studio-data.ts`. Shared layout and page components are in `components/`, including the navigation, footer, class and pricing cards, and timetable.

The contact form opens the visitor’s email app; it does not store or send submissions through a backend. The admin sign-in screen is a visual placeholder and is not connected to authentication.
