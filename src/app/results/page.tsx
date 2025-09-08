'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building, Link as LinkIcon, Briefcase, ListChecks, ExternalLink, AlertTriangle, Lightbulb } from 'lucide-react';
import type { AnalyzeResumeAndSuggestCompaniesOutput } from '@/ai/flows/analyze-resume-suggest-companies';
import { Separator } from '@/components/ui/separator';

function ResultsDisplay() {
  const searchParams = useSearchParams();
  const data = searchParams.get('data');
  let suggestions: AnalyzeResumeAndSuggestCompaniesOutput['companySuggestions'] = [];
  let error: string | null = null;

  if (data) {
    try {
      suggestions = JSON.parse(decodeURIComponent(data));
    } catch (e) {
      console.error("Failed to parse suggestions data:", e);
      error = "There was an error decoding the results. Please try again.";
    }
  } else {
    error = "No company suggestions found. Please go back and try your analysis again.";
  }

  if (error) {
    return (
        <Card className="w-full max-w-4xl mx-auto">
            <CardHeader className='items-center'>
                <AlertTriangle className="h-12 w-12 text-destructive"/>
                <CardTitle className="text-2xl text-destructive">An Error Occurred</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p>{error}</p>
                 <Button asChild className="mt-6">
                    <a href="/">Go Back</a>
                </Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <div className="space-y-8 w-full max-w-4xl">
        <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold font-headline">Your Company Matches</h2>
            <p className="text-muted-foreground">Based on your resume, here are companies that could be a great fit.</p>
        </div>
      {suggestions.map((company, index) => (
        <Card key={index} className="animate-in fade-in-0 zoom-in-95 duration-500" style={{animationDelay: `${index * 150}ms`}}>
          <CardHeader>
            <div className="flex justify-between items-start gap-4">
                <div className='flex items-start gap-4'>
                     <div className="p-3 bg-secondary rounded-lg">
                        <Building className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-xl">{company.companyName}</CardTitle>
                         <Badge variant={company.hiringStatus.toLowerCase().includes('actively') ? 'default' : 'secondary'} className="mt-1">
                            {company.hiringStatus}
                        </Badge>
                    </div>
                </div>
                <Button asChild>
                    <a href={company.applicationLink} target="_blank" rel="noopener noreferrer">
                        Apply Now <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2"><Briefcase className="h-4 w-4 text-accent" /> Why It's a Match</h3>
              <p className="text-sm text-muted-foreground">{company.justification}</p>
            </div>
            <Separator />
            <div>
                <h3 className="font-semibold flex items-center gap-2 mb-3"><ListChecks className="h-4 w-4 text-accent" /> Typical Interview Process</h3>
                <div className="space-y-4">
                {company.interviewRounds.map((round, i) => (
                    <div key={i} className="flex items-start gap-4">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mt-1">
                            {i+1}
                        </div>
                        <div className='w-full'>
                            <p className="font-semibold">{round.name}</p>
                            <p className="text-sm text-muted-foreground mb-2">{round.description}</p>
                            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 flex items-start gap-2">
                                <Lightbulb className="h-4 w-4 text-primary/80 mt-0.5 flex-shrink-0" />
                                <p className="text-sm text-primary/90"><span className='font-semibold'>Tip: </span>{round.tips}</p>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
            </div>
          </CardContent>
        </Card>
      ))}
       <div className="text-center pt-4">
         <Button asChild variant="outline">
            <a href="/">Start New Analysis</a>
        </Button>
       </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-12 flex items-center justify-center">
        <Suspense fallback={<div>Loading...</div>}>
          <ResultsDisplay />
        </Suspense>
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CareerWise Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
