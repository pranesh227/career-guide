import { Compass } from 'lucide-react';

export function Header() {
  return (
    <header className="py-6 px-4 md:px-6 border-b bg-card">
      <div className="container mx-auto flex items-center gap-3">
        <Compass className="h-8 w-8 text-primary" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground font-headline">
          CareerWise Navigator
        </h1>
      </div>
    </header>
  );
}
