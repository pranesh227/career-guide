'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getCareerSuggestionsAction } from '@/app/actions';
import { Lightbulb, Search } from 'lucide-react';

interface InterestProfilerProps {
  onGenerationStart: () => void;
  onGenerationEnd: (suggestions: string[], interests: string) => void;
}

export function InterestProfiler({ onGenerationStart, onGenerationEnd }: InterestProfilerProps) {
  const [interests, setInterests] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    onGenerationStart();

    const result = await getCareerSuggestionsAction(interests);

    if (result.error) {
      setError(result.error);
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
      onGenerationEnd([], interests);
    } else if (result.suggestions) {
      onGenerationEnd(result.suggestions, interests);
      // Scroll to results
      const resultsElement = document.getElementById('career-explorer');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl font-bold font-headline text-center">Discover Your Career Path</CardTitle>
        <CardDescription className="text-center text-lg">
          Tell us about your passions, skills, and hobbies, and our AI will suggest careers tailored to you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="interests" className="text-base font-medium flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              My Interests & Skills
            </Label>
            <Textarea
              id="interests"
              name="interests"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="e.g., creative writing, solving complex puzzles, building web applications, playing guitar, data analysis, team leadership..."
              className="min-h-[120px] text-base"
              aria-describedby="interests-error"
            />
            {error && <p id="interests-error" className="text-sm font-medium text-destructive">{error}</p>}
          </div>
          <Button type="submit" className="w-full text-lg py-6" size="lg">
            <Search className="mr-2 h-5 w-5" />
            Find My Career
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
