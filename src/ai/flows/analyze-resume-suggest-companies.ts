'use server';
/**
 * @fileOverview This file defines a Genkit flow that analyzes a resume and suggests companies that are hiring and match the user's skills.
 *
 * - analyzeResumeAndSuggestCompanies - A function that takes a resume as input and returns company suggestions.
 * - AnalyzeResumeAndSuggestCompaniesInput - The input type for the analyzeResumeAndSuggestCompanies function.
 * - AnalyzeResumeAndSuggestCompaniesOutput - The return type for the analyzeResumeAndSuggestCompanies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeAndSuggestCompaniesInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  location: z.string().describe('The desired job location for the user.'),
});
export type AnalyzeResumeAndSuggestCompaniesInput = z.infer<typeof AnalyzeResumeAndSuggestCompaniesInputSchema>;

const CompanySuggestionSchema = z.object({
    companyName: z.string().describe('The name of the suggested company.'),
    hiringStatus: z.string().describe('An assessment of whether the company is likely hiring for relevant roles (e.g., "Actively Hiring", "May be Hiring").'),
    justification: z.string().describe('A brief explanation of why this company is a good fit for the candidate.')
});

const AnalyzeResumeAndSuggestCompaniesOutputSchema = z.object({
  companySuggestions: z
    .array(CompanySuggestionSchema)
    .describe('An array of company suggestions based on the resume and location.'),
});
export type AnalyzeResumeAndSuggestCompaniesOutput = z.infer<typeof AnalyzeResumeAndSuggestCompaniesOutputSchema>;

export async function analyzeResumeAndSuggestCompanies(
  input: AnalyzeResumeAndSuggestCompaniesInput
): Promise<AnalyzeResumeAndSuggestCompaniesOutput> {
  return analyzeResumeAndSuggestCompaniesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeResumeAndSuggestCompaniesPrompt',
  input: {schema: AnalyzeResumeAndSuggestCompaniesInputSchema},
  output: {schema: AnalyzeResumeAndSuggestCompaniesOutputSchema},
  prompt: `You are a career advisor who specializes in analyzing resumes and suggesting relevant companies that are hiring.

  Analyze the resume provided and extract key skills, experiences, and industries.
  Based on this information, and the desired location of '{{{location}}}', suggest 3-5 companies that would be a good fit for the candidate.
  
  For each company, provide an assessment of their likely hiring status for relevant roles and a brief justification for why they are a good match.

  Resume: {{media url=resumeDataUri}}
  `,
});

const analyzeResumeAndSuggestCompaniesFlow = ai.defineFlow(
  {
    name: 'analyzeResumeAndSuggestCompaniesFlow',
    inputSchema: AnalyzeResumeAndSuggestCompaniesInputSchema,
    outputSchema: AnalyzeResumeAndSuggestCompaniesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
