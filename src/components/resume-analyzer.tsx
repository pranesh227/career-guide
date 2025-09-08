'use client';

import { useState } from 'react';
import { getCompanySuggestionsAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Loader2, Building, FileText, Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

export function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          title: 'File too large',
          description: 'Please upload a resume smaller than 2MB.',
          variant: 'destructive',
        });
        return;
      }
      setFile(selectedFile);
      setSuggestions([]); // Clear previous suggestions on new file selection
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    const fileInput = document.getElementById('resume-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please upload your resume to get company suggestions.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setSuggestions([]);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64String = reader.result as string;
      const result = await getCompanySuggestionsAction(base64String);

      if (result.error) {
        toast({
          title: 'Analysis Failed',
          description: result.error,
          variant: 'destructive',
        });
        setSuggestions([]);
      } else if (result.suggestions) {
        setSuggestions(result.suggestions);
      }
      setIsLoading(false);
    };
    reader.onerror = () => {
      toast({
        title: 'File Read Error',
        description: 'Could not read the selected file.',
        variant: 'destructive',
      });
      setIsLoading(false);
    };
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl font-bold font-headline text-center">Get Matched with Companies</CardTitle>
        <CardDescription className="text-center text-lg">
          Upload your resume, and our AI will find companies that match your profile and are actively hiring.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="resume-upload" className="font-medium">Upload Resume (.pdf, .doc, .docx, .txt)</Label>
          <div className="flex items-center gap-2">
             <Input 
                id="resume-upload" 
                type="file" 
                onChange={handleFileChange} 
                accept=".pdf,.doc,.docx,.txt"
                className="flex-grow file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                disabled={!!file}
              />
          </div>
         
          {file && (
            <div className="mt-4 p-3 bg-secondary rounded-lg flex items-center justify-between animate-in fade-in-0 duration-300">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">{file.name}</span>
                  <Check className="h-5 w-5 text-green-500"/>
                </div>
                <Button variant="ghost" size="icon" onClick={handleRemoveFile}>
                  <X className="h-4 w-4" />
                </Button>
            </div>
          )}
        </div>
        
        <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full text-lg py-6" size="lg">
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Upload className="mr-2 h-5 w-5" />
          )}
          {isLoading ? 'Analyzing...' : 'Analyze My Resume'}
        </Button>

        {suggestions.length > 0 && (
          <div className="pt-6 animate-in fade-in-0 duration-500">
            <h3 className="text-xl font-bold text-center mb-4 flex items-center justify-center gap-2">
              <Building className="h-6 w-6 text-primary"/>
              Top Company Matches
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {suggestions.map((company, index) => (
                <Badge key={index} className="text-base px-4 py-2 bg-accent text-accent-foreground hover:bg-accent/90">
                  {company}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
