'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type AnimatedTitleProps = {
  text: string;
  className?: string;
  subtext?: string;
};

const titleVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.5,
      delay: 0.2,
      ease: 'easeOut',
    },
  },
};

export function AnimatedTitle({
  text,
  className,
  subtext,
}: AnimatedTitleProps) {
  return (
    <motion.div
      className="mb-12 text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2
        variants={titleVariants}
        className={cn(
          'font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl',
          className
        )}
      >
        {text}
      </motion.h2>
      <motion.div
        variants={lineVariants}
        className="mx-auto mt-4 h-1 w-24 origin-center rounded bg-accent"
      />
      {subtext && (
        <motion.p
          variants={titleVariants}
          className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
        >
          {subtext}
        </motion.p>
      )}
    </motion.div>
  );
}
