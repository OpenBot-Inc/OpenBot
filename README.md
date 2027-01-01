# OpenBot

A modern Discord bot written in Rust that you can fork, edit and make your own.

There are a lot of Discord bots, and they all claim to be all-in-one. Then you find out that the one feature you need is missing. You know how to program, but you don't have the source code, so you can't remove what you don't want or add what you do.

OpenBot fixes that. The source is here, and the bot is built and maintained by its community. Nobody owns this bot but you.

> **Status:** OpenBot is just getting started. The public website in [`apps/frontend`](apps/frontend/README.md) runs today. The bot, the backend and the dashboard have not been written yet.

## Planned features

- **Moderation and automod:** bans, kicks, timeouts, warnings, spam and link filters, audit logs
- **Community and onboarding:** welcome messages, reaction roles, tickets, giveaways, polls
- **Leveling and economy:** XP, ranks, leaderboards, virtual currency
- **Music and fun:** voice playback, mini-games, fun commands
- **Web dashboard:** log in with Discord and configure the bot from your browser

## Repository structure

OpenBot is a monorepo: every part of the project lives in this repository, under `apps/`.

```text
OpenBot/
├── apps/
│   ├── frontend/   # Landing page and dashboard
│   ├── backend/    # API used by the dashboard
│   └── bot/        # The Discord bot
├── LICENSE.md
└── README.md
```

| App | Purpose | Built with |
| --- | --- | --- |
| [`frontend`](apps/frontend/README.md) | Public landing page, and the dashboard where server admins configure the bot | [Next.js](https://nextjs.org/) |
| [`backend`](apps/backend/README.md) | API that handles login, permissions and settings for the dashboard | Rust, [Axum](https://github.com/tokio-rs/axum) |
| [`bot`](apps/bot/README.md) | Connects to Discord, and responds to commands and events | Rust, [Twilight](https://twilight.rs/) |

## Still to be decided

- **Database:** where server settings, warnings, XP and other data are stored
- **Data flow:** whether the bot gets its settings through the backend API or straight from the database

If you have an opinion on either, open an issue.

## Contributing

Everyone is welcome to contribute:

1. Fork the repository.
2. Create a branch for your change.
3. Open a pull request that explains what you changed and why.

For larger changes, open an issue first so the approach can be discussed before you write the code. By contributing, you agree that your contribution is covered by the [OpenBot License](LICENSE.md).

## License

OpenBot is source-available under the [OpenBot License](LICENSE.md). In short:

- ✅ You can run it on any non-commercial Discord server, edit it, fork it and share it.
- ✅ If you run or share an edited version, its source code must be public under the same license.
- ❌ You can't sell it, or sell a service based on it.
- ❌ You can't use it in a company, or on a server that is run to make money.

This is only a summary. The [license](LICENSE.md) has the full terms.
