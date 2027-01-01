# Frontend

This is the frontend of OpenBot: the website people open in their browser. It is built with [Next.js](https://nextjs.org/), TypeScript and [Tailwind CSS](https://tailwindcss.com/).

> **Status:** the public site is built. The dashboard has not been started.

## Purpose

The frontend has two parts:

- **Public site:** explains what OpenBot is and how to get started. It has a landing page, resources, pricing and project status.
- **Dashboard:** the area where server admins will log in with Discord, pick a server and configure the bot.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

The site opens at <http://localhost:3000>. Before you open a pull request, run the linter, the type check and a production build:

```bash
npm run check
```

Set `NEXT_PUBLIC_SITE_URL` to the public address when you deploy. See [`.env.example`](.env.example).

## Where things are

```text
src/
├── app/                  # One folder per page, plus globals.css (design tokens)
├── components/
│   ├── ui/               # Small building blocks: Button, Section, Cartridge
│   ├── layout/           # Header, menus, footer, page hero
│   ├── sections/         # Page sections, such as Hero and PartsShelf
│   ├── chat/             # Mock chat window
│   └── illustrations/    # The robot, the workshop and the logo, as SVG components
├── content/              # All shared text and data
├── fonts/                # Self-hosted fonts and their licenses
└── lib/                  # Font setup and helpers
```

## Common changes

| To change | Edit |
| --- | --- |
| A bot feature, or add a new one | `src/content/parts.ts` |
| Menus, the announcement bar or links | `src/content/site.ts` |
| Project status, fork steps, license summary or questions | `src/content/project.ts` |
| Colors, fonts or animations | `src/app/globals.css` |

[AGENTS.md](AGENTS.md) has the conventions to follow when you add code.

## What belongs here

- Pages, layouts, components and styles
- Dashboard forms for the bot's features, such as moderation, welcome messages and leveling
- Code that calls the [backend](../backend/README.md) API

## What doesn't belong here

- Permission checks that protect data. The dashboard can hide a button, but the [backend](../backend/README.md) must decide what a user is allowed to do.
- Discord commands and event handling, which live in the [bot](../bot/README.md)
- The bot token or any other secret that could reach the browser

[Back to the main README](../../README.md)
