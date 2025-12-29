import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
} from 'discord.js';
import { triggerWorkflow } from '../github/actions.js';

export const data = new SlashCommandBuilder()
  .setName('deploy')
  .setDescription('Trigger a deploy workflow for a repository')
  .addStringOption((option) =>
    option
      .setName('repo')
      .setDescription('The repository name (default: 3dot3-store)')
      .setRequired(false)
  )
  .addStringOption((option) =>
    option
      .setName('environment')
      .setDescription('The deployment environment')
      .setRequired(true)
      .addChoices(
        { name: 'staging', value: 'staging' },
        { name: 'production', value: 'production' }
      )
  )
  .addStringOption((option) =>
    option
      .setName('image_tag')
      .setDescription('Image tag: git SHA, staging-latest, or production-previous (default: staging-latest)')
      .setRequired(false)
  )
  .addBooleanOption((option) =>
    option
      .setName('skip_migrations')
      .setDescription('Skip database migrations')
      .setRequired(false)
  )
  .addBooleanOption((option) =>
    option
      .setName('skip_backup')
      .setDescription('Skip database backup (production only)')
      .setRequired(false)
  );

export async function execute(
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const repo = interaction.options.getString('repo') ?? '3dot3-store';
  const environment = interaction.options.getString('environment', true);
  const imageTag = interaction.options.getString('image_tag') ?? 'staging-latest';
  const skipMigrations = interaction.options.getBoolean('skip_migrations') ?? false;
  const skipBackup = interaction.options.getBoolean('skip_backup') ?? false;

  await interaction.deferReply();

  try {
    await triggerWorkflow({
      repo,
      workflowId: 'deploy.yml',
      ref: 'main',
      inputs: {
        environment,
        image_tag: imageTag,
        skip_migrations: String(skipMigrations),
        skip_backup: String(skipBackup),
      },
    });

    await interaction.editReply(
      `Deploy triggered for **${repo}** to **${environment}**\n` +
      `Image: \`${imageTag}\` | Migrations: ${skipMigrations ? 'skipped' : 'enabled'} | Backup: ${skipBackup ? 'skipped' : 'enabled'}`
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    await interaction.editReply(`Failed to trigger deploy: ${message}`);
  }
}
