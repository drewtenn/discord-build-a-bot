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
      .setDescription('The repository name')
      .setRequired(true)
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
      .setName('branch')
      .setDescription('The branch to deploy (default: main)')
      .setRequired(false)
  )
  .addStringOption((option) =>
    option
      .setName('workflow')
      .setDescription('The workflow file name (default: deploy.yml)')
      .setRequired(false)
  );

export async function execute(
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const repo = interaction.options.getString('repo', true);
  const environment = interaction.options.getString('environment', true);
  const branch = interaction.options.getString('branch') ?? 'main';
  const workflow = interaction.options.getString('workflow') ?? 'deploy.yml';

  await interaction.deferReply();

  try {
    await triggerWorkflow({
      repo,
      workflowId: workflow,
      ref: branch,
      inputs: {
        environment,
      },
    });

    await interaction.editReply(
      `Deploy triggered for **${repo}** to **${environment}** from branch **${branch}** using workflow **${workflow}**`
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    await interaction.editReply(`Failed to trigger deploy: ${message}`);
  }
}
