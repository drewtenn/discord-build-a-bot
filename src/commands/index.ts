import {
  REST,
  Routes,
  RESTPostAPIChatInputApplicationCommandsJSONBody,
  ChatInputCommandInteraction,
} from 'discord.js';
import { config } from '../config.js';

import * as build from './build.js';
import * as deploy from './deploy.js';

export interface Command {
  data: {
    name: string;
    toJSON: () => RESTPostAPIChatInputApplicationCommandsJSONBody;
  };
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

export const commands: Command[] = [build, deploy];

const commandMap = new Map<string, Command>(
  commands.map((cmd) => [cmd.data.name, cmd])
);

export function getCommand(name: string): Command | undefined {
  return commandMap.get(name);
}

export async function registerCommands(): Promise<void> {
  const rest = new REST({ version: '10' }).setToken(config.discord.token);

  const commandData = commands.map((cmd) => cmd.data.toJSON());

  await rest.put(Routes.applicationCommands(config.discord.clientId), {
    body: commandData,
  });

  console.log(`Registered ${commands.length} slash commands`);
}
