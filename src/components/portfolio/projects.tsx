'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Section } from './section';
import { AnimatedTitle } from './animated-title';
import { Card, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { iconMap, type IconKey } from '@/components/icons/icon-map';
import React from 'react';

type Project = {
  title: string;
  description: string;
  image: string;
  aiHint: string;
  tags: string[];
  links: { icon: IconKey; href: string }[];
};

type ProjectsProps = {
  projects: Project[];
};

const ProjectCard = ({ project }: { project: Project }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      ref={ref}
    >
      <Card className="group h-full overflow-hidden transition-all duration-300 bg-secondary/50 border-accent/10 hover:border-accent/30 rounded-xl hover:shadow-2xl hover:shadow-accent/10">
        <CardHeader className="p-0 border-b border-accent/10">
          <div className="overflow-hidden aspect-video">
            <motion.div style={{ y }}>
              <Image
                src={project.image}
                alt={project.title}
                width={1200}
                height={800}
                data-ai-hint={project.aiHint}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          </div>
        </CardHeader>
        <div className="flex flex-col p-6 h-full">
          <CardTitle className="text-2xl font-headline text-accent">
            {project.title}
          </CardTitle>
          <CardDescription className="mt-4 text-muted-foreground flex-grow">
            {project.description}
          </CardDescription>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-accent/10 text-accent-foreground border-accent/20 hover:bg-accent/20">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <CardFooter className="p-6 pt-4 border-t border-accent/10">
          {project.links.map((link, linkIndex) => {
            const Icon = iconMap[link.icon];
            return (
              <Button asChild variant="ghost" size="icon" key={linkIndex} className="text-muted-foreground hover:text-accent">
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <Icon className="size-5" />
                  <span className="sr-only">Link to {project.title}</span>
                </a>
              </Button>
            );
          })}
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects">
      <AnimatedTitle
        text="Featured Work"
        subtext="A selection of my recent projects."
      />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
