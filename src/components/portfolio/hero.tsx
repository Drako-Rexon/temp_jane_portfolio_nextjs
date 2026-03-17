'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Terminal as TerminalIcon, Cpu, Code2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const GridBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.03]">
    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>
);

export function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Building high-performance, distributed systems.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] w-full items-center justify-center pt-20">
      <GridBackground />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      
      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-8">
          {/* Status Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 self-start rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm font-headline text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            Available for new challenges
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-headline text-6xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl"
            >
              Hi, I'm <span className="text-accent underline decoration-accent/20 decoration-8 underline-offset-8">Jane</span>.
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3 font-headline text-xl text-muted-foreground md:text-2xl h-8"
            >
              <TerminalIcon className="size-6 text-accent" />
              <span>{displayText}</span>
              <span className="w-1 h-6 bg-accent animate-blink"></span>
            </motion.div>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl text-lg leading-relaxed text-muted-foreground/80 md:text-xl"
          >
            I specialize in full-stack engineering with a focus on 
            <span className="text-foreground font-semibold px-1">scalability</span>, 
            <span className="text-foreground font-semibold px-1">low-latency architecture</span>, 
            and <span className="text-foreground font-semibold px-1">clean code</span>. 
            Currently shipping production-grade microservices.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="group bg-accent text-accent-foreground shadow-xl shadow-accent/20 hover:scale-105 transition-all duration-300"
            >
              View System Architecture
              <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToContact}
              className="font-headline border-accent/20 bg-secondary/50 backdrop-blur-sm hover:bg-accent/10 hover:border-accent"
            >
              ssh contact@jane.dev
            </Button>
          </motion.div>

          {/* Tech stack highlights */}
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.7 }}
             className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-3xl"
          >
            {[
              { icon: Code2, label: "Clean Code" },
              { icon: Cpu, label: "Scalability" },
              { icon: TerminalIcon, label: "DevOps" },
              { icon: Cpu, label: "Automation" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-headline uppercase tracking-widest text-muted-foreground">
                <item.icon className="size-4 text-accent" />
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
