'use client';

import { motion } from 'framer-motion';
import { Section } from './section';
import { AnimatedTitle } from './animated-title';
import { Terminal, GitBranch, Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

type ExperienceItem = {
  date: string;
  title: string;
  company: string;
  description: string;
};

type ExperienceProps = {
  data: ExperienceItem[];
};

export function Experience({ data }: ExperienceProps) {
  return (
    <Section id="experience" className="bg-secondary/5">
      <AnimatedTitle
        text="git log --career"
        subtext="Tracking professional commits and architectural contributions."
      />
      
      <div className="relative max-w-4xl mx-auto pl-8 border-l border-border/20">
        <div className="space-y-16">
          {data.map((item, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Timeline Connector Dot */}
              <div className="absolute -left-[41px] top-6 h-4 w-4 rounded-full border-4 border-background bg-accent" />
              
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-xs font-headline text-accent uppercase tracking-widest mb-2">
                  <Calendar className="size-3" />
                  {item.date}
                </div>
                
                <Card className="bg-secondary/20 border-border/20 backdrop-blur-sm overflow-hidden group hover:border-accent/40 transition-all duration-300">
                  <CardHeader className="bg-secondary/30 border-b border-border/20 pb-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <div>
                        <CardTitle className="text-2xl font-headline font-bold text-foreground">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="text-accent font-medium mt-1">
                          @ {item.company}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-background/50 border border-border/10 text-xs font-mono">
                         <GitBranch className="size-3 text-accent" />
                         master
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                       <Terminal className="size-5 text-accent shrink-0 mt-1" />
                       <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                       </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
