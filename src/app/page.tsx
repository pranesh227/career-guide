'use client';

import { Header } from '@/components/header';
import { ResumeAnalyzer } from '@/components/resume-analyzer';

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-8 flex items-center justify-center">
        <ResumeAnalyzer />
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CareerWise Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
