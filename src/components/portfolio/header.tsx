'use client';

import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navItems = [
  { name: 'root', href: '#hero' },
  { name: 'about', href: '#about' },
  { name: 'exp', href: '#experience' },
  { name: 'skills', href: '#skills' },
  { name: 'work', href: '#projects' },
];

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={cn('flex items-center gap-1', className)}>
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          onClick={(e) => handleLinkClick(e, item.href)}
          className="rounded-md px-4 py-2 text-sm font-medium font-headline text-muted-foreground transition-all hover:bg-accent/10 hover:text-accent"
        >
          <span className="text-accent opacity-50 mr-1">/</span>
          {item.name}
        </a>
      ))}
    </nav>
  );

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: '-100%' },
      }}
      animate={hidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur-md"
    >
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="font-headline text-xl font-bold tracking-tighter text-foreground group">
          jane<span className="text-accent group-hover:animate-pulse">_</span>
        </Link>
        <div className="hidden items-center gap-4 md:flex">
          <NavLinks />
          <div className="h-6 w-[1px] bg-border/40 mx-2" />
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-accent/10">
                <Menu className="size-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background border-l border-border/20 pt-16">
              <nav className="flex flex-col gap-6">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="flex items-center text-xl font-headline font-semibold text-foreground transition-colors hover:text-accent"
                  >
                    <span className="text-accent opacity-50 mr-2"> </span>
                    {item.name}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
