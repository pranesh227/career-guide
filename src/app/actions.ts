
'use server';

import { generateCareerSuggestions } from '@/ai/flows/generate-career-suggestions';
import { analyzeResumeAndSuggestCompanies, AnalyzeResumeAndSuggestCompaniesOutput } from '@/ai/flows/analyze-resume-suggest-companies';
import { z } from 'zod';

const interestsSchema = z.string().min(10, 'Please describe your interests in more detail (at least 10 characters).').max(500, 'Please keep your interests under 500 characters.');

export async function getCareerSuggestionsAction(interests: string): Promise<{ suggestions?: string[], error?: string }> {
  const validated = interestsSchema.safeParse(interests);
  if (!validated.success) {
    return { error: validated.error.errors[0].message };
  }

  try {
    const result = await generateCareerSuggestions({ interests: validated.data });
    if (!result.careerSuggestions) {
      return { error: 'Could not generate suggestions. The result was empty.' };
    }
    const suggestions = result.careerSuggestions.split(',').map(s => s.trim()).filter(Boolean);
    return { suggestions };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while generating suggestions. Please try again later.' };
  }
}

const companySuggestionRequestSchema = z.object({
    resumeDataUri: z.string().refine(val => val.startsWith('data:'), {
        message: 'Invalid file format. Expected a data URI.',
    }),
    location: z.string().min(2, 'Please enter a valid location.').max(100, 'Location is too long.')
});


export async function getCompanySuggestionsAction(resumeDataUri: string, location: string): Promise<{ suggestions?: AnalyzeResumeAndSuggestCompaniesOutput['companySuggestions'], error?: string }> {
    const validated = companySuggestionRequestSchema.safeParse({ resumeDataUri, location });
    if(!validated.success) {
        return { error: validated.error.errors[0].message };
    }

    try {
        const result = await analyzeResumeAndSuggestCompanies({ 
            resumeDataUri: validated.data.resumeDataUri,
            location: validated.data.location
        });
        if (!result.companySuggestions || result.companySuggestions.length === 0) {
          return { error: 'Could not identify companies. Please try a different resume or check the file.' };
        }
        return { suggestions: result.companySuggestions };
    } catch (e) {
        console.error(e);
        return { error: 'An unexpected error occurred while analyzing your resume. Please try again later.' };
    }
}
