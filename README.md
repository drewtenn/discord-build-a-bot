# Discord Build Bot

A Discord bot that triggers GitHub Actions workflows via slash commands.

## Features

- `/build` - Trigger a build workflow for a repository
- `/deploy` - Trigger a deploy workflow with environment selection
- Channel-based command restrictions

## Setup

### Prerequisites

- Node.js 18+
- A Discord application with a bot token
- A GitHub Personal Access Token with `repo` and `workflow` scopes

### Discord Bot Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section and create a bot
4. Copy the bot token
5. Go to "OAuth2" > "URL Generator"
6. Select scopes: `bot`, `applications.commands`
7. Select bot permissions: `Send Messages`, `Use Slash Commands`
8. Use the generated URL to invite the bot to your server

### Installation

```bash
npm install
cp .env.example .env
# Edit .env with your credentials
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DISCORD_TOKEN` | Your Discord bot token |
| `DISCORD_CLIENT_ID` | Your Discord application client ID |
| `DISCORD_ALLOWED_CHANNEL_IDS` | Comma-separated list of channel IDs where commands are allowed (leave empty to allow all) |
| `GITHUB_TOKEN` | GitHub Personal Access Token with `repo` and `workflow` scopes |
| `GITHUB_OWNER` | GitHub username or organization name |

### Running

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## Commands

### /build

Trigger a build workflow for a repository.

| Option | Required | Description |
|--------|----------|-------------|
| `repo` | Yes | Repository name |
| `branch` | No | Branch to build (default: main) |
| `workflow` | No | Workflow file name (default: build.yml) |

### /deploy

Trigger a deploy workflow for a repository.

| Option | Required | Description |
|--------|----------|-------------|
| `repo` | Yes | Repository name |
| `environment` | Yes | Deployment environment (staging/production) |
| `branch` | No | Branch to deploy (default: main) |
| `workflow` | No | Workflow file name (default: deploy.yml) |

## GitHub Workflow Requirements

Your GitHub workflows must support `workflow_dispatch` trigger:

```yaml
on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Deployment environment'
        required: false
        default: 'staging'
```

## Adding New Commands

1. Create a new file in `src/commands/` (e.g., `mycommand.ts`)
2. Export `data` (SlashCommandBuilder) and `execute` function
3. Import and add to the `commands` array in `src/commands/index.ts`
# discord-build-a-bot
