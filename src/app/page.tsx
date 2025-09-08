'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { InterestProfiler } from '@/components/interest-profiler';
import { CareerCard } from '@/components/career-card';
import { ResumeAnalyzer } from '@/components/resume-analyzer';
import { Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [careerSuggestions, setCareerSuggestions] = useState<string[]>([]);
  const [userInterests, setUserInterests] = useState('');
  const [isGeneratingCareers, setIsGeneratingCareers] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-8">
        <div className="grid gap-16">
          <section id="career-explorer" className="space-y-8">
            <InterestProfiler
              onGenerationStart={() => setIsGeneratingCareers(true)}
              onGenerationEnd={(suggestions, interests) => {
                setCareerSuggestions(suggestions);
                setUserInterests(interests);
                setIsGeneratingCareers(false);
              }}
            />
            {isGeneratingCareers && (
              <div className="flex justify-center items-center py-10">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="ml-4 text-lg text-muted-foreground">Finding your future...</p>
              </div>
            )}
            {careerSuggestions.length > 0 && (
              <div className="animate-in fade-in-0 duration-500">
                <h2 className="text-3xl font-bold tracking-tight text-center mb-8 font-headline">
                  Your Personalized Career Paths
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {careerSuggestions.map((career, index) => (
                    <CareerCard
                      key={index}
                      careerTitle={career}
                      userSkills={userInterests}
                      animationDelay={index * 100}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>

          <Separator className="my-8" />
          
          <section id="resume-analyzer">
            <ResumeAnalyzer />
          </section>
        </div>
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CareerWise Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
