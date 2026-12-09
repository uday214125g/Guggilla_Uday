import { Rocket, Sparkles, Target, UserCheck } from 'lucide-react';
import type { PortfolioAbout } from '../types/portfolio';

interface AboutSectionProps {
  about: PortfolioAbout;
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8">
        <div>
          <p className="font-mono text-label-sm text-secondary mb-1">01 // PROFILE</p>
          <h2 className="font-headline text-headline-lg text-on-surface">About Me</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <article className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm text-primary">
            <UserCheck className="w-5 h-5" aria-hidden="true" />
            <h3 className="font-headline text-title-lg text-on-surface">Personal Introduction</h3>
          </div>
          <p className="text-body-md text-on-surface-variant text-pretty">{about.intro}</p>
        </article>

        <article className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm text-secondary">
            <Target className="w-5 h-5" aria-hidden="true" />
            <h3 className="font-headline text-title-lg text-on-surface">Career Objective</h3>
          </div>
          <p className="text-body-md text-on-surface-variant text-pretty">{about.objective}</p>
        </article>

        <article className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm text-tertiary">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <h3 className="font-headline text-title-lg text-on-surface">Professional Interests</h3>
          </div>
          <p className="text-body-md text-on-surface-variant text-pretty">{about.interests}</p>
        </article>

        <article className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm text-primary">
            <Rocket className="w-5 h-5" aria-hidden="true" />
            <h3 className="font-headline text-title-lg text-on-surface">Career Goals</h3>
          </div>
          <p className="text-body-md text-on-surface-variant text-pretty">{about.goals}</p>
        </article>
      </div>
    </section>
  );
}
