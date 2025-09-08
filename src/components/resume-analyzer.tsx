'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCompanySuggestionsAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Loader2, FileText, Check, X, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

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
     if (!location) {
      toast({
        title: 'No location provided',
        description: 'Please enter your desired location.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64String = reader.result as string;
      const result = await getCompanySuggestionsAction(base64String, location);
      setIsLoading(false);

      if (result.error) {
        toast({
          title: 'Analysis Failed',
          description: result.error,
          variant: 'destructive',
        });
      } else if (result.suggestions) {
        const resultsQuery = encodeURIComponent(JSON.stringify(result.suggestions));
        router.push(`/results?data=${resultsQuery}`);
      }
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
          Upload your resume and enter a location to find companies that match your profile.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="resume-upload" className="font-medium flex items-center gap-2"><FileText className="h-4 w-4" /> Upload Resume</Label>
              <Input 
                    id="resume-upload" 
                    type="file" 
                    onChange={handleFileChange} 
                    accept=".pdf,.doc,.docx,.txt"
                    className="flex-grow file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                    disabled={!!file}
                  />
              {file && (
                <div className="mt-2 p-3 bg-secondary rounded-lg flex items-center justify-between animate-in fade-in-0 duration-300">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium truncate" title={file.name}>{file.name}</span>
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0"/>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleRemoveFile}>
                      <X className="h-4 w-4" />
                    </Button>
                </div>
              )}
            </div>
             <div className="space-y-2">
              <Label htmlFor="location" className="font-medium flex items-center gap-2"><MapPin className="h-4 w-4" /> Desired Location</Label>
              <Input 
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., San Francisco, CA or Remote"
                className="text-base"
              />
            </div>
        </div>
        
        <Button onClick={handleSubmit} disabled={isLoading || !file || !location} className="w-full text-lg py-6" size="lg">
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Upload className="mr-2 h-5 w-5" />
          )}
          {isLoading ? 'Analyzing...' : 'Find Company Matches'}
        </Button>
      </CardContent>
    </Card>
  );
}
