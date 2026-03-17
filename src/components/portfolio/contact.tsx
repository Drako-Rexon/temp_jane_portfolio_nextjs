'use client';

import { contactData } from '@/lib/portfolio-data';
import { Section } from './section';
import { AnimatedTitle } from './animated-title';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { iconMap } from '../icons/icon-map';
import { motion } from 'framer-motion';

export function Contact() {
  return (
    <Section id="contact">
      <AnimatedTitle
        text="Get In Touch"
        subtext="Have a project in mind or just want to say hi? I'd love to hear from you."
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto max-w-xl text-center"
      >
        <Card className="p-8 md:p-12 bg-secondary/50 border-accent/20 rounded-2xl shadow-2xl shadow-accent/5">
          <div className="flex flex-col items-center gap-6">
            <p className="text-lg text-muted-foreground max-w-md">
              I'm currently available for freelance work and open to discussing new opportunities.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground text-lg px-8 py-6 rounded-full shadow-lg shadow-accent/20 transition-all hover:shadow-accent/30 hover:scale-105">
              <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
            </Button>
            <div className="flex justify-center gap-4 pt-4">
              {contactData.socials.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <Button asChild key={social.name} variant="ghost" size="icon" className="h-12 w-12 rounded-full text-muted-foreground hover:bg-accent/10 hover:text-accent transition-colors duration-300">
                    <a href={social.url} target="_blank" rel="noopener noreferrer">
                      <Icon className="size-6" />
                      <span className="sr-only">{social.name}</span>
                    </a>
                  </Button>
                )
              })}
            </div>
          </div>
        </Card>
      </motion.div>
    </Section>
  );
}
