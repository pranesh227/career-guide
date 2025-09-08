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

const InterviewRoundSchema = z.object({
  name: z.string().describe('The name of the interview round (e.g., "Phone Screen", "Technical Interview").'),
  description: z.string().describe('A brief description of what to expect in this round.'),
  tips: z.string().describe('Actionable tips to succeed in this interview round.')
});

const CompanySuggestionSchema = z.object({
    companyName: z.string().describe('The name of the suggested company.'),
    hiringStatus: z.string().describe('An assessment of when the company is likely hiring for relevant roles (e.g., "Actively Hiring", "Hiring likely in Q3", "May be hiring in the next 2-3 months").'),
    justification: z.string().describe('A brief explanation of why this company is a good fit for the candidate.'),
    applicationLink: z.string().url().describe('A URL to a relevant job application page or the company\'s career page.'),
    interviewRounds: z.array(InterviewRoundSchema).describe('A list of typical interview rounds for a relevant role at the company.')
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
  
  For each company, provide the following:
  1.  An assessment of their likely hiring timeline (e.g., specific month, quarter, or general timeframe).
  2.  A brief justification for why they are a good match.
  3.  A direct URL to a relevant job listing or the company's main careers page.
  4.  A list of 2-3 typical interview rounds for a relevant position. For each round, include the round name, a short description, and a key tip for success.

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
