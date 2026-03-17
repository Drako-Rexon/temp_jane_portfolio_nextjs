import { assignProjectsToSkills } from '@/ai/flows/assign-projects-to-skills';
import { About } from '@/components/portfolio/about';
import { Contact } from '@/components/portfolio/contact';
import { Experience } from '@/components/portfolio/experience';
import { Header } from '@/components/portfolio/header';
import { Hero } from '@/components/portfolio/hero';
import { Projects } from '@/components/portfolio/projects';
import { Skills } from '@/components/portfolio/skills';
import {
  experienceData,
  projectsData,
  skillsData,
} from '@/lib/portfolio-data';
import { GlowEffect } from '@/components/portfolio/glow-effect';

export default async function DrakoPortfolioPage() {
  const projectDescriptions = projectsData.map((p) => p.description);
  const skillNames = skillsData.map((s) => s.name);

  let skillsWithProjects = {};
  try {
    skillsWithProjects = await assignProjectsToSkills({
      skills: skillNames,
      projects: projectDescriptions,
    });
  } catch (error) {
    skillsWithProjects = skillNames.reduce(
      (acc, skill) => ({ ...acc, [skill]: [] }),
      {}
    );
  }

  return (
    <div className="flex min-h-dvh w-full flex-col bg-background relative overflow-x-hidden">
      <GlowEffect />
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience data={experienceData} />
        <Skills skills={skillsData} projectsMap={skillsWithProjects} />
        <Projects projects={projectsData} />
        <Contact />
      </main>
      <footer className="py-12 border-t border-border/20 text-center font-headline">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="text-xl font-bold tracking-tighter">
              jane<span className="text-accent animate-pulse">_</span>
            </div>
            <p className="text-sm text-muted-foreground/60 max-w-xs">
              Crafted with performance and high-availability in mind.
              Optimized for the modern engineer.
            </p>
            <div className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40">
              © {new Date().getFullYear()} Jane Portfolio. Built with NextJS & Genkit.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
