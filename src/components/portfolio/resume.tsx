import { Button } from '@/components/ui/button';
import { Section } from './section';
import { AnimatedTitle } from './animated-title';
import { Download, FileCode } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function Resume() {
  return (
    <Section id="resume" className="bg-secondary/10">
      <AnimatedTitle
        text="Resume.bin"
        subtext="The binary representation of my professional metadata."
      />
      <div className="flex flex-col items-center gap-12">
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:scale-105 transition-all">
            <a href="/resume.pdf" download="Jane-Software-Engineer-Resume.pdf">
              <Download className="mr-2 size-5" />
              Download PDF
            </a>
          </Button>
          <Button variant="outline" size="lg" className="border-accent/20 font-headline">
            <FileCode className="mr-2 size-5" />
            View Raw Data
          </Button>
        </div>
        
        <Card className="w-full max-w-4xl shadow-2xl border-border/20 bg-background overflow-hidden">
          <CardContent className="p-0">
             {/* Terminal Header */}
             <div className="bg-secondary/40 px-4 py-2 border-b border-border/20 flex items-center justify-between">
                <div className="flex gap-1.5">
                   <div className="size-3 rounded-full bg-red-500/50" />
                   <div className="size-3 rounded-full bg-yellow-500/50" />
                   <div className="size-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] font-headline text-muted-foreground uppercase tracking-widest">
                   resume_preview.exe
                </div>
                <div className="w-8" />
             </div>
             <div className="aspect-[8.5/11] w-full">
              <iframe
                src="/resume.pdf"
                title="Resume Preview"
                className="h-full w-full border-none grayscale contrast-125 opacity-90"
              />
            </div>
          </CardContent>
        </Card>
        
        <p className="text-xs text-muted-foreground font-headline uppercase tracking-tighter bg-secondary/20 px-4 py-2 rounded-full border border-border/10">
          Source: public/resume.pdf
        </p>
      </div>
    </Section>
  );
}
