'use server';

/**
 * @fileOverview A flow to assign relevant projects to skills based on project descriptions.
 *
 * - assignProjectsToSkills - A function that handles the assignment process.
 * - AssignProjectsToSkillsInput - The input type for the assignProjectsToSkills function.
 * - AssignProjectsToSkillsOutput - The return type for the assignProjectsToSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssignProjectsToSkillsInputSchema = z.object({
  skills: z
    .array(z.string())
    .describe('An array of skills possessed by the developer.'),
  projects: z
    .array(z.string())
    .describe('An array of project descriptions.'),
});

export type AssignProjectsToSkillsInput = z.infer<
  typeof AssignProjectsToSkillsInputSchema
>;

const AssignProjectsToSkillsOutputSchema = z.record(
  z.string(),
  z.array(z.string())
).describe('A record mapping each skill to an array of relevant project descriptions.');

export type AssignProjectsToSkillsOutput = z.infer<
  typeof AssignProjectsToSkillsOutputSchema
>;

export async function assignProjectsToSkills(
  input: AssignProjectsToSkillsInput
): Promise<AssignProjectsToSkillsOutput> {
  return assignProjectsToSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assignProjectsToSkillsPrompt',
  input: {schema: AssignProjectsToSkillsInputSchema},
  output: {schema: AssignProjectsToSkillsOutputSchema},
  prompt: `You are an expert portfolio builder, skilled at connecting skills with relevant projects.

Given the following skills and project descriptions, determine which projects are most relevant to each skill.

Skills:
{{#each skills}}- {{{this}}}
{{/each}}

Projects:
{{#each projects}}- {{{this}}}
{{/each}}

Return a record (object) where each skill is a key, and the value is an array of project descriptions relevant to that skill.
If a project is not relevant to any skill, do not include it in the output.  Do not include skills that have no projects.
Ensure that the project descriptions are copied exactly as they appear in the input.

Output format: A record mapping each skill to an array of relevant project descriptions.

Example Output:
{
 "React": ["Built a web application...", "Contributed to a UI library..."],
 "Node.js": ["Developed a REST API...", "Created a serverless function..."],
}
`,
});

const assignProjectsToSkillsFlow = ai.defineFlow(
  {
    name: 'assignProjectsToSkillsFlow',
    inputSchema: AssignProjectsToSkillsInputSchema,
    outputSchema: AssignProjectsToSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
