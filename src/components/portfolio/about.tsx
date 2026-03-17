'use client';

import { motion } from 'framer-motion';
import { Section } from './section';
import { AnimatedTitle } from './animated-title';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Code2, Cpu, Globe } from 'lucide-react';

export function About() {
  return (
    <Section id="about" className="overflow-visible">
      <AnimatedTitle
        text="about.init()"
        subtext="Deconstructing my engineering journey."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left: Artistic Image & Visuals */}
        <motion.div 
          className="md:col-span-5 relative"
          initial={{ opacity: 0, rotate: -5 }}
          whileInView={{ opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute -inset-4 bg-accent/10 rounded-2xl -rotate-2 -z-10" />
          <div className="absolute -inset-4 border border-accent/20 rounded-2xl rotate-3 -z-10" />
          
          <Card className="overflow-hidden border-border/20 bg-secondary/30 backdrop-blur-sm shadow-2xl">
            <CardContent className="p-0">
              <Image
                src="https://placehold.co/600x800.png"
                alt="Jane - Software Engineer"
                width={600}
                height={800}
                className="w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                data-ai-hint="professional software engineer portrait"
              />
            </CardContent>
          </Card>
          
          <div className="absolute bottom-6 right-6 p-4 bg-background/80 backdrop-blur-md rounded-lg border border-border/20 shadow-xl">
             <div className="text-xs font-headline text-muted-foreground uppercase mb-1">Status</div>
             <div className="text-sm font-bold text-accent">Lvl. 99 Developer</div>
          </div>
        </motion.div>

        {/* Right: Technical Narrative */}
        <div className="md:col-span-7 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="prose prose-invert max-w-none"
          >
            <div className="flex items-center gap-4 mb-6">
               <div className="h-[2px] flex-1 bg-gradient-to-r from-accent to-transparent" />
               <h3 className="text-2xl font-headline font-bold text-foreground m-0 uppercase tracking-tighter">System Overview</h3>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am <span className="text-foreground font-semibold">Jane</span>, a software engineer obsessed with building resilient, high-performance systems. My approach is rooted in 
              <span className="text-accent italic mx-1">first principles thinking</span> 
              and a relentless drive to optimize the developer experience.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              With a background in computer science engineering, I've spent thousands of hours in the terminal, architecting everything from micro-frontend frameworks to real-time data pipelines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
               {[
                 { icon: Code2, title: "Clean Architecture", desc: "Favoring composition over inheritance and decoupled systems." },
                 { icon: Cpu, title: "Performance First", desc: "Optimizing for low latency and high throughput at every layer." },
                 { icon: Globe, title: "Modern Web", desc: "Leveraging Next.js and React to build pixel-perfect interfaces." },
                 { icon: Code2, title: "Type Safety", desc: "Strict TypeScript enforcement to eliminate runtime errors." }
               ].map((item, idx) => (
                 <div key={idx} className="p-4 rounded-xl border border-border/20 bg-secondary/10 hover:bg-secondary/20 transition-colors">
                   <item.icon className="size-6 text-accent mb-2" />
                   <h4 className="text-foreground font-headline font-bold mb-1">{item.title}</h4>
                   <p className="text-xs text-muted-foreground">{item.desc}</p>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
