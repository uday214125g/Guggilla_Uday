import { Download, FolderGit2, Github, Linkedin, Mail } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  profile: PortfolioProfile;
  projectsCount: number;
  internshipsCount: number;
  onDownloadResume: () => void;
}

export function HeroSection({
  profile,
  projectsCount,
  internshipsCount,
  onDownloadResume,
}: HeroSectionProps) {

  return (
    <section className="max-w-[1200px] mx-auto px-gutter-lg pt-12 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Identity & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg items-start">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-surface-container-high text-tertiary border border-outline-variant font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-tertiary" aria-hidden="true" />
            <span className="text-label-sm whitespace-nowrap">{profile.availability}</span>
          </span>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-3xl sm:text-display-lg text-on-surface text-balance">
              {profile.name}
            </h1>
            <p className="font-headline text-headline-md text-secondary">{profile.title}</p>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {profile.intro}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onDownloadResume}
              className="interactive-pill inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href="#projects"
              className="interactive-pill inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-highest hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="w-4 h-4" aria-hidden="true" />
              <span>View Projects</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface-container text-on-surface border border-outline-variant text-label-md hover:border-primary hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface-container text-on-surface border border-outline-variant text-label-md hover:border-secondary hover:text-secondary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send Email"
              className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface-container text-on-surface border border-outline-variant text-label-md hover:border-primary hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Right Column: Portrait Card with Photo Upload + Quick Metrics */}
        <div className="lg:col-span-5">
          <div className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col items-center gap-gutter-md">
            <div className="relative w-72 h-72 mx-auto rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant">
              <SafeImage
                src={profile.avatarSrc}
                alt={`${profile.name} — ${profile.title}`}
                fallbackTitle={profile.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="w-full grid grid-cols-3 gap-gutter-sm pt-1">
              <div className="rounded-md bg-surface-container-low p-3 text-center">
                <div className="font-headline text-title-lg text-primary tabular-nums">
                  {projectsCount}
                </div>
                <div className="font-mono text-label-sm text-on-surface-variant">Projects</div>
              </div>
              <div className="rounded-md bg-surface-container-low p-3 text-center">
                <div className="font-headline text-title-lg text-secondary tabular-nums">
                  {internshipsCount}
                </div>
                <div className="font-mono text-label-sm text-on-surface-variant">Internships</div>
              </div>
              <div className="rounded-md bg-surface-container-low p-3 text-center">
                <div className="font-headline text-title-lg text-tertiary tabular-nums">7.35</div>
                <div className="font-mono text-label-sm text-on-surface-variant">B.Tech CGPA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
