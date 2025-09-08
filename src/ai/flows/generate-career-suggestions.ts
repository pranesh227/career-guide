'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized career suggestions based on user interests.
 *
 * @file
 * - generateCareerSuggestions - A function that takes user interests as input and returns personalized career suggestions.
 * - GenerateCareerSuggestionsInput - The input type for the generateCareerSuggestions function.
 * - GenerateCareerSuggestionsOutput - The output type for the generateCareerSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCareerSuggestionsInputSchema = z.object({
  interests: z
    .string()
    .describe('A comma separated list of interests and skills of the user.'),
});
export type GenerateCareerSuggestionsInput = z.infer<
  typeof GenerateCareerSuggestionsInputSchema
>;

const GenerateCareerSuggestionsOutputSchema = z.object({
  careerSuggestions: z
    .string()
    .describe('A list of personalized career suggestions based on the provided interests.'),
});
export type GenerateCareerSuggestionsOutput = z.infer<
  typeof GenerateCareerSuggestionsOutputSchema
>;

export async function generateCareerSuggestions(
  input: GenerateCareerSuggestionsInput
): Promise<GenerateCareerSuggestionsOutput> {
  return generateCareerSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCareerSuggestionsPrompt',
  input: {schema: GenerateCareerSuggestionsInputSchema},
  output: {schema: GenerateCareerSuggestionsOutputSchema},
  prompt: `You are a career counselor. A user has provided the following interests and skills: {{{interests}}}. Based on these interests and skills, suggest some relevant career paths. Return the career suggestions as a comma separated list.
`,
});

const generateCareerSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateCareerSuggestionsFlow',
    inputSchema: GenerateCareerSuggestionsInputSchema,
    outputSchema: GenerateCareerSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
