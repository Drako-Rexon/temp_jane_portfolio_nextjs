'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Section } from './section';
import { AnimatedTitle } from './animated-title';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { AssignProjectsToSkillsOutput } from '@/ai/flows/assign-projects-to-skills';
import { Badge } from '@/components/ui/badge';
import { BookCheck } from 'lucide-react';
import { iconMap, type IconKey } from '@/components/icons/icon-map';
import React, { useRef } from 'react';

type Skill = {
  name: string;
  icon: IconKey;
};

type SkillsProps = {
  skills: Skill[];
  projectsMap: AssignProjectsToSkillsOutput;
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

const SkillCard = ({ skill, i, projectsMap }: { skill: Skill; i: number; projectsMap: AssignProjectsToSkillsOutput }) => {
  const Icon = iconMap[skill.icon];
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['12.5deg', '-12.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-12.5deg', '12.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={cardVariants}
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="perspective group relative"
        >
          <Card
            className="group w-full cursor-pointer overflow-hidden text-center transition-all duration-300 bg-secondary/50 border-accent/10 hover:border-accent/30 rounded-xl preserve-3d"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ transform: 'translateZ(30px)' }}
            />
            <CardContent
              className="relative flex flex-col items-center justify-center gap-4 p-6 aspect-square"
              style={{ transform: 'translateZ(40px)' }}
            >
              <Icon className="size-12 text-muted-foreground transition-colors group-hover:text-accent" />
              <p className="font-semibold text-foreground transition-colors group-hover:text-accent">
                {skill.name}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-secondary border-accent/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Icon className="size-8 text-accent" />
            <span className="text-2xl font-headline">{skill.name}</span>
          </DialogTitle>
          <DialogDescription className="pt-2">
            My experience and related projects using {skill.name}.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <h3 className="mb-4 text-lg font-semibold flex items-center gap-2">
            <BookCheck className="size-5 text-accent" />
            Relevant Projects
          </h3>
          <div className="space-y-2">
            {projectsMap[skill.name] &&
            projectsMap[skill.name].length > 0 ? (
              projectsMap[skill.name].map((project, idx) => (
                <Badge key={idx} variant="secondary" className="mr-2 mb-2 p-2 bg-accent/10 text-accent-foreground border-accent/20">
                  {project.split(':')[0]}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No specific projects listed for this skill yet.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};


export function Skills({ skills, projectsMap }: SkillsProps) {
  return (
    <Section id="skills" className="bg-secondary/20">
      <AnimatedTitle
        text="My Toolbox"
        subtext="Technologies I use to build modern web applications."
      />
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {skills.map((skill, i) => (
           <SkillCard skill={skill} i={i} projectsMap={projectsMap} key={skill.name} />
        ))}
      </div>
    </Section>
  );
}
