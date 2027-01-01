# Frontend

This is the frontend of OpenBot: the website people open in their browser. It will be built with [Next.js](https://nextjs.org/).

> **Status:** not started. This folder only contains this README for now.

## Purpose

The frontend has two parts:

- **Landing page:** a public page that explains what OpenBot is and how to get started.
- **Dashboard:** the area where server admins log in with Discord, pick a server and configure the bot.

## What belongs here

- Pages, layouts, components and styles
- Dashboard forms for the bot's features, such as moderation, welcome messages and leveling
- Code that calls the [backend](../backend/README.md) API

## What doesn't belong here

- Permission checks that protect data. The dashboard can hide a button, but the [backend](../backend/README.md) must decide what a user is allowed to do.
- Discord commands and event handling, which live in the [bot](../bot/README.md)
- The bot token or any other secret that could reach the browser

[Back to the main README](../../README.md)
