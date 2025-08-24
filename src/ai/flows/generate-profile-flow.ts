'use server';
/**
 * @fileOverview A user profile generation AI agent.
 *
 * - generateProfile - A function that handles the profile generation process.
 * - GenerateProfileInput - The input type for the generateProfile function.
 * - GenerateProfileOutput - The return type for the generateProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateProfileInputSchema = z.object({
  name: z.string().describe("The user's name."),
  skills: z.array(z.string()).describe("A list of the user's skills."),
  needs: z
    .string()
    .describe('A description of what the user is looking for in a swap.'),
});
export type GenerateProfileInput = z.infer<typeof GenerateProfileInputSchema>;

const GenerateProfileOutputSchema = z.object({
  profileDescription: z
    .string()
    .describe('A short, engaging, and friendly "About Me" section.'),
});
export type GenerateProfileOutput = z.infer<typeof GenerateProfileOutputSchema>;

export async function generateProfile(
  input: GenerateProfileInput
): Promise<GenerateProfileOutput> {
  return generateProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfilePrompt',
  input: {schema: GenerateProfileInputSchema},
  output: {schema: GenerateProfileOutputSchema},
  prompt: `You are a professional profile writer for a skill-swapping platform called "Swap Connect".

Your task is to write a short, engaging, and friendly "About Me" section for a user.

The user's name is {{{name}}}.
Their skills are: {{#each skills}}- {{{this}}}\n{{/each}}
They are looking for: {{{needs}}}

Generate a professional yet approachable "About Me" section that highlights their skills and what they are looking for. Keep it concise (2-3 sentences). Do not use markdown.`,
});

const generateProfileFlow = ai.defineFlow(
  {
    name: 'generateProfileFlow',
    inputSchema: GenerateProfileInputSchema,
    outputSchema: GenerateProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
