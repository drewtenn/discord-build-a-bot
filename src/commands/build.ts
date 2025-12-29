import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
} from 'discord.js';
import { triggerWorkflow } from '../github/actions.js';

export const data = new SlashCommandBuilder()
  .setName('build')
  .setDescription('Trigger a build workflow for a repository')
  .addStringOption((option) =>
    option
      .setName('repo')
      .setDescription('The repository name (default: 3dot3-store)')
      .setRequired(false)
  )
  .addStringOption((option) =>
    option
      .setName('branch')
      .setDescription('The branch to build (default: main)')
      .setRequired(false)
  )
  .addStringOption((option) =>
    option
      .setName('workflow')
      .setDescription('The workflow file name (default: build.yml)')
      .setRequired(false)
  );

export async function execute(
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const repo = interaction.options.getString('repo') ?? '3dot3-store';
  const branch = interaction.options.getString('branch') ?? 'main';
  const workflow = interaction.options.getString('workflow') ?? 'build.yml';

  await interaction.deferReply();

  try {
    await triggerWorkflow({
      repo,
      workflowId: workflow,
      ref: branch,
    });

    await interaction.editReply(
      `Build triggered for **${repo}** on branch **${branch}** using workflow **${workflow}**`
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    await interaction.editReply(`Failed to trigger build: ${message}`);
  }
}
