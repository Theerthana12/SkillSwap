'use server';

/**
 * @fileOverview An AI agent that suggests skill recommendations based on a user's profile and services.
 *
 * - getSkillRecommendations - A function that generates skill recommendations.
 * - SkillRecommendationsInput - The input type for the getSkillRecommendations function.
 * - SkillRecommendationsOutput - The return type for the getSkillRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillRecommendationsInputSchema = z.object({
  userProfile: z
    .string()
    .describe('A description of the user profile, including skills and experience.'),
  offeredServices: z
    .string()
    .describe('A description of the services the user offers.'),
});
export type SkillRecommendationsInput = z.infer<typeof SkillRecommendationsInputSchema>;

const SkillRecommendationsOutputSchema = z.object({
  suggestedSkills: z
    .string()
    .describe('A list of suggested skills based on the user profile and services.'),
});
export type SkillRecommendationsOutput = z.infer<typeof SkillRecommendationsOutputSchema>;

export async function getSkillRecommendations(
  input: SkillRecommendationsInput
): Promise<SkillRecommendationsOutput> {
  return skillRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillRecommendationsPrompt',
  input: {schema: SkillRecommendationsInputSchema},
  output: {schema: SkillRecommendationsOutputSchema},
  prompt: `You are an AI assistant that suggests relevant skills to users based on their profile and current service offerings.

  Analyze the user profile and service descriptions to identify skills that complement their existing expertise and could expand their service offerings.

  Provide a list of suggested skills that are related and useful.

  User Profile: {{{userProfile}}}
  Offered Services: {{{offeredServices}}}

  Suggested Skills:`,
});

const skillRecommendationsFlow = ai.defineFlow(
  {
    name: 'skillRecommendationsFlow',
    inputSchema: SkillRecommendationsInputSchema,
    outputSchema: SkillRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
