import { Octokit } from '@octokit/rest';
import { config } from '../config.js';

const octokit = new Octokit({
  auth: config.github.token,
});

export interface TriggerWorkflowOptions {
  repo: string;
  workflowId: string;
  ref?: string;
  inputs?: Record<string, string>;
}

export async function triggerWorkflow({
  repo,
  workflowId,
  ref = 'main',
  inputs = {},
}: TriggerWorkflowOptions): Promise<void> {
  await octokit.actions.createWorkflowDispatch({
    owner: config.github.owner,
    repo,
    workflow_id: workflowId,
    ref,
    inputs,
  });
}

export interface WorkflowInfo {
  id: number;
  name: string;
  path: string;
}

export async function listWorkflows(repo: string): Promise<WorkflowInfo[]> {
  const response = await octokit.actions.listRepoWorkflows({
    owner: config.github.owner,
    repo,
  });

  return response.data.workflows.map((workflow) => ({
    id: workflow.id,
    name: workflow.name,
    path: workflow.path,
  }));
}
