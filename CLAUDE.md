# Discord Build Bot

## Project Overview
A Discord bot that listens for slash commands and triggers GitHub Actions workflows.

## Architecture
- **Entry point**: `src/index.ts` - Discord client initialization and event handling
- **Config**: `src/config.ts` - Environment variable loading and validation
- **Commands**: `src/commands/` - Slash command definitions and handlers
- **GitHub**: `src/github/actions.ts` - GitHub Actions API wrapper using Octokit

## Key Patterns
- Channel-based command restrictions via `DISCORD_ALLOWED_CHANNEL_IDS`
- Slash commands registered on bot ready event
- GitHub workflows triggered via `workflow_dispatch` events

## Commands
```bash
npm run dev      # Run in development mode with ts-node
npm run build    # Compile TypeScript to dist/
npm start        # Run compiled JavaScript
```

## Adding New Commands
1. Create a new file in `src/commands/` (e.g., `mycommand.ts`)
2. Export a command object with `data` (SlashCommandBuilder) and `execute` function
3. Import and add to the commands array in `src/commands/index.ts`

## Environment Variables
See `.env.example` for required configuration.
