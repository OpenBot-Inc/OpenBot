# Backend

This is the backend of OpenBot: the API behind the dashboard. It will be built with Rust and [Axum](https://github.com/tokio-rs/axum).

> **Status:** not started. This folder only contains this README for now.

## Purpose

The backend sits between the [frontend](../frontend/README.md) and OpenBot's data. It will:

- Handle login with Discord and user sessions
- Check that a user is allowed to manage a server before showing or changing its settings
- Validate and save the settings that admins change in the dashboard
- Provide the data the dashboard displays, such as leaderboards and moderation history

## What belongs here

- API routes and request handling
- Authentication and permission checks
- Validation and storage of server settings

## What doesn't belong here

- Pages and components, which live in the [frontend](../frontend/README.md)
- Discord commands and event handling, which live in the [bot](../bot/README.md)

## Still to be decided

- Which database OpenBot uses
- Whether the bot gets its settings through this API or straight from the database

[Back to the main README](../../README.md)
