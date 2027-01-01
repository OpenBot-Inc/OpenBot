# Bot

This is the Discord bot itself: the part of OpenBot that joins your server. It will be built with Rust and [Twilight](https://twilight.rs/), a set of Rust libraries for the Discord API.

> **Status:** not started. This folder only contains this README for now.

## Purpose

The bot connects to Discord, listens for events and responds to commands. Its planned features are:

- **Moderation and automod:** bans, kicks, timeouts, warnings, spam and link filters, audit logs
- **Community and onboarding:** welcome messages, reaction roles, tickets, giveaways, polls
- **Leveling and economy:** XP, ranks, leaderboards, virtual currency
- **Music and fun:** voice playback, mini-games, fun commands

## What belongs here

- The connection to Discord
- Commands and their responses
- Handlers for Discord events, such as new messages and members joining
- The logic behind each bot feature

## What doesn't belong here

- Dashboard pages, which live in the [frontend](../frontend/README.md)
- The dashboard's API, which lives in the [backend](../backend/README.md)
- Your bot token. Never commit it, because anyone who has it can control your bot.

## Still to be decided

- Whether the bot gets its settings through the [backend](../backend/README.md) API or straight from the database

[Back to the main README](../../README.md)
