import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, GraduationCap, DollarSign, Link as LinkIcon, CheckCircle, ListTodo } from 'lucide-react';
import { Separator } from './ui/separator';

interface CareerCardProps {
  careerTitle: string;
  userSkills: string;
  animationDelay: number;
}

// Dummy data for demonstration purposes
const careerDetails: { [key: string]: { description: string, salary: string, education: string } } = {
  'Software Developer': {
    description: 'Design, develop, and maintain software applications.',
    salary: '$80,000 - $150,000',
    education: 'Bachelor\'s in Computer Science or related field often required.'
  },
  'UX/UI Designer': {
    description: 'Create user-friendly interfaces for websites and applications.',
    salary: '$70,000 - $120,000',
    education: 'Portfolio of work is key; degree in design or related field is common.'
  },
  'Data Scientist': {
    description: 'Analyze complex data to help organizations make better decisions.',
    salary: '$100,000 - $180,000',
    education: 'Master\'s or Ph.D. in a quantitative field is often preferred.'
  },
  'default': {
    description: 'Engages in various tasks to achieve professional goals.',
    salary: 'Varies by industry and experience',
    education: 'Depends on the specific role and industry standards.'
  }
};

export function CareerCard({ careerTitle, userSkills, animationDelay }: CareerCardProps) {
  const skills = userSkills.split(',').map(s => s.trim().toLowerCase()).filter(Boolean).slice(0, 5);
  const details = careerDetails[careerTitle] || careerDetails.default;
  
  return (
    <div style={{ animationDelay: `${animationDelay}ms` }} className="animate-in fade-in-0 zoom-in-95 duration-500">
      <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="flex items-start gap-3 font-headline">
            <Briefcase className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
            <span>{careerTitle}</span>
          </CardTitle>
          <CardDescription>{details.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 flex-grow">
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><ListTodo className="h-4 w-4 text-accent" />Typical Tasks</h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Collaborating with team members on projects.</li>
              <li>Solving problems and implementing solutions.</li>
              <li>Communicating with stakeholders.</li>
            </ul>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2"><DollarSign className="h-4 w-4 text-accent" />Salary Expectation</h3>
            <p className="text-sm text-muted-foreground">{details.salary}</p>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2"><GraduationCap className="h-4 w-4 text-accent" />Required Education</h3>
            <p className="text-sm text-muted-foreground">{details.education}</p>
          </div>
          {skills.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" />Your Skills Match</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="capitalize">{skill}</Badge>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
        <CardFooter className="flex-col items-start gap-3 pt-4">
          <Separator />
          <h3 className="font-semibold flex items-center gap-2 pt-2"><LinkIcon className="h-4 w-4 text-accent" />Resource Links</h3>
          <div className="flex flex-wrap gap-2">
            <a href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(careerTitle)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">LinkedIn</a>
            <a href={`https://www.indeed.com/jobs?q=${encodeURIComponent(careerTitle)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Indeed</a>
            <a href={`https://www.coursera.org/search?query=${encodeURIComponent(careerTitle)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Coursera</a>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
