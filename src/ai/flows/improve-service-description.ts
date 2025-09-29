'use server';

/**
 * @fileOverview This file defines a Genkit flow for improving service descriptions using AI.
 *
 * It includes:
 * - improveServiceDescription: The main function to trigger the service description improvement flow.
 * - ImproveServiceDescriptionInput: The input type definition for the flow.
 * - ImproveServiceDescriptionOutput: The output type definition for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveServiceDescriptionInputSchema = z.object({
  description: z
    .string()
    .describe('The current service description that needs improvement.'),
  keywords: z
    .string()
    .describe(
      'A comma-separated list of keywords related to the service being offered.'
    ),
  tone: z
    .string()
    .optional()
    .default('professional')
    .describe(
      'The desired tone of the improved service description (e.g., professional, friendly, persuasive).'
    ),
});

export type ImproveServiceDescriptionInput = z.infer<
  typeof ImproveServiceDescriptionInputSchema
>;

const ImproveServiceDescriptionOutputSchema = z.object({
  improvedDescription: z
    .string()
    .describe('The AI-improved service description.'),
  explanation: z
    .string()
    .describe(
      'Explanation of why the AI made the suggested improvements to the service description.'
    ),
});

export type ImproveServiceDescriptionOutput = z.infer<
  typeof ImproveServiceDescriptionOutputSchema
>;

export async function improveServiceDescription(
  input: ImproveServiceDescriptionInput
): Promise<ImproveServiceDescriptionOutput> {
  return improveServiceDescriptionFlow(input);
}

const improveServiceDescriptionPrompt = ai.definePrompt({
  name: 'improveServiceDescriptionPrompt',
  input: {schema: ImproveServiceDescriptionInputSchema},
  output: {schema: ImproveServiceDescriptionOutputSchema},
  prompt: `You are an AI-powered tool that helps sellers improve their service descriptions.

  Your goal is to make the descriptions more clear, keyword-rich, and effective at attracting potential buyers.
  Consider the following when improving the description:
  - Clarity: Ensure the description is easy to understand and clearly explains what the service offers.
  - Keywords: Incorporate relevant keywords to improve searchability.
  - Effectiveness: Use persuasive language to highlight the benefits of the service.
  - Tone: Maintain a {{{tone}}} tone throughout the description.

  Original Description: {{{description}}}
  Keywords: {{{keywords}}}

  Improved Description:`, // The improved description should be generated here.
});

const improveServiceDescriptionFlow = ai.defineFlow(
  {
    name: 'improveServiceDescriptionFlow',
    inputSchema: ImproveServiceDescriptionInputSchema,
    outputSchema: ImproveServiceDescriptionOutputSchema,
  },
  async input => {
    const {output} = await improveServiceDescriptionPrompt(input);
    return output!;
  }
);
