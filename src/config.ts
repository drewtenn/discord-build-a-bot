import 'dotenv/config';

function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function getEnvVarOptional(name: string, defaultValue: string): string {
  return process.env[name] ?? defaultValue;
}

export const config = {
  discord: {
    token: getEnvVar('DISCORD_TOKEN'),
    clientId: getEnvVar('DISCORD_CLIENT_ID'),
    allowedChannelIds: getEnvVarOptional('DISCORD_ALLOWED_CHANNEL_IDS', '')
      .split(',')
      .map((id) => id.trim())
      .filter((id) => id.length > 0),
  },
  github: {
    token: getEnvVar('GITHUB_TOKEN'),
    owner: getEnvVar('GITHUB_OWNER'),
  },
} as const;

export function isChannelAllowed(channelId: string): boolean {
  if (config.discord.allowedChannelIds.length === 0) {
    return true; // No restrictions if no channels configured
  }
  return config.discord.allowedChannelIds.includes(channelId);
}
