import { TrumpifierForm } from '@/components/trumpifier-form';
import { Star } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 dark:bg-slate-950 p-4 pt-16 sm:p-8 sm:pt-24">
      <div className="container mx-auto flex flex-col items-center justify-center gap-8 text-center">
        <header className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <Star className="w-10 h-10 text-primary fill-primary" />
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-primary">
              Trumpifier
            </h1>
            <Star className="w-10 h-10 text-primary fill-primary" />
          </div>
          <p className="max-w-3xl text-lg md:text-xl text-muted-foreground">
            The most tremendous, the most beautiful, the most powerful text transformer you've ever seen. Believe me.
          </p>
        </header>

        <TrumpifierForm />

        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Trumpifier. All rights reserved. It's gonna be huge.</p>
          <p>This is a parody application for entertainment purposes only.</p>
        </footer>
      </div>
    </main>
  );
}
