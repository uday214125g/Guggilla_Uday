import { ArrowUp } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';

export function Footer({ profile }: { profile: PortfolioProfile }) {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg py-8 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex flex-col sm:flex-row items-center gap-gutter-sm text-center sm:text-left">
          <span className="font-headline text-title-md text-on-surface">{profile.name}</span>
          <span className="text-body-sm text-outline">© 2026 Portfolio. All rights reserved.</span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-label-md text-on-surface-variant hover:text-secondary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            Email
          </a>
          <a
            href="#top"
            className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface-container text-on-surface border border-outline-variant text-label-md hover:border-primary hover:text-primary whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
