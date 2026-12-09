import {
  Award,
  BadgeCheck,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileBadge,
  Github,
  Trash2,
} from 'lucide-react';
import type {
  AchievementItem,
  EducationItem,
  InternshipItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface CredentialsSectionsProps {
  education: EducationItem[];
  internships: InternshipItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  resumeName: string;
  onDeleteProject: (index: number) => void;
  onOpenResumePreview: () => void;
  onDownloadResume: () => void;
}

function AchievementIcon({ icon }: { icon: AchievementItem['icon'] }) {
  switch (icon) {
    case 'award':
      return <Award className="w-5 h-5" aria-hidden="true" />;
    case 'file-badge':
      return <FileBadge className="w-5 h-5" aria-hidden="true" />;
    case 'badge-check':
      return <BadgeCheck className="w-5 h-5" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
  }
}

export function CredentialsSections({
  education,
  internships,
  skills,
  projects,
  achievements,
  resumeName,
  onDeleteProject,
  onOpenResumePreview,
  onDownloadResume,
}: CredentialsSectionsProps) {
  return (
    <>
      {/* Education Section */}
      <section
        id="education"
        className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
      >
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8">
          <div>
            <p className="font-mono text-label-sm text-secondary mb-1">02 // ACADEMICS</p>
            <h2 className="font-headline text-headline-lg text-on-surface">Education</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {education.map((edu, index) => (
            <article
              key={`${edu.degree}-${index}`}
              className="h-full rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-secondary tabular-nums">
                  {edu.year}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{edu.degree}</h3>
                <p className="text-body-md text-on-surface-variant">{edu.school}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <span className="text-body-sm text-outline">{edu.location}</span>
                <span className="px-3 py-1 rounded-full bg-surface-container-highest text-tertiary font-mono text-label-sm tabular-nums whitespace-nowrap shrink-0">
                  {edu.score}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Internship Experience Section */}
      <section
        id="internships"
        className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
      >
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8">
          <div>
            <p className="font-mono text-label-sm text-secondary mb-1">03 // EXPERIENCE</p>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Internship Experience
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          {internships.map((intern, index) => (
            <article
              key={`${intern.company}-${index}`}
              className="h-full rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-title-lg text-on-surface">{intern.role}</h3>
                    <p className="text-title-md text-primary">{intern.company}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-secondary font-mono text-label-sm tabular-nums whitespace-nowrap shrink-0">
                    {intern.duration}
                  </span>
                </header>
                <p className="text-body-md text-on-surface-variant">{intern.description}</p>
                <ul className="flex flex-col gap-gutter-xs text-body-sm text-on-surface-variant list-disc pl-5">
                  {intern.responsibilities.map((r, rIdx) => (
                    <li key={rIdx}>{r}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-gutter-xs">
                  {intern.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-full bg-surface-container-lowest border border-outline-variant font-mono text-label-sm text-on-surface whitespace-nowrap"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <footer className="pt-3 border-t border-outline-variant flex items-center gap-gutter-xs text-tertiary text-body-sm">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{intern.certificate}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Skills Section */}
      <section
        id="skills"
        className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
      >
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8">
          <div>
            <p className="font-mono text-label-sm text-secondary mb-1">04 // CAPABILITIES</p>
            <h2 className="font-headline text-headline-lg text-on-surface">Technical Skills</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {skills.map((cat, index) => (
            <article
              key={`${cat.category}-${index}`}
              className="h-full rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md"
            >
              <h3 className="font-headline text-title-lg text-on-surface">{cat.category}</h3>
              <div className="flex flex-col gap-gutter-sm">
                {cat.items.map((skill, sIdx) => (
                  <div key={`${skill.name}-${sIdx}`} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="text-on-surface">{skill.name}</span>
                      <span className="font-mono text-secondary tabular-nums">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-[width] duration-200"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section
        id="projects"
        className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
      >
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8">
          <div>
            <p className="font-mono text-label-sm text-secondary mb-1">05 // SELECTED WORK</p>
            <h2 className="font-headline text-headline-lg text-on-surface">Projects Gallery</h2>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-lg bg-surface-container p-gutter-xl border border-outline-variant text-center text-body-md text-on-surface-variant">
            No projects listed yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {projects.map((proj, idx) => (
              <article
                key={`${proj.title}-${idx}`}
                className="h-full rounded-lg bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between transition-colors duration-120 hover:bg-surface-container-high hover:border-outline"
              >
                <div>
                  <div className="bg-surface-container-lowest overflow-hidden">
                    <SafeImage
                      src={proj.image}
                      alt={`${proj.title} screenshot`}
                      fallbackTitle={proj.title}
                      className="w-full h-52 object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-headline text-title-lg text-on-surface">{proj.title}</h3>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(idx)}
                        aria-label={`Delete ${proj.title}`}
                        className="interactive-pill p-1.5 rounded-full text-outline hover:text-error hover:bg-surface-container-lowest cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-body-md text-on-surface-variant text-pretty">
                      {proj.description}
                    </p>
                    <ul className="flex flex-col gap-1 text-body-sm text-on-surface-variant list-disc pl-5">
                      {proj.features.map((f, fIdx) => (
                        <li key={fIdx}>{f}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-gutter-xs">
                      {proj.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 rounded-full bg-surface-container-lowest border border-outline-variant font-mono text-label-sm text-secondary whitespace-nowrap"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-2 flex flex-wrap items-center gap-gutter-sm">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-surface-container-highest text-on-surface border border-outline-variant text-label-md font-label hover:border-secondary hover:text-secondary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>View GitHub Code</span>
                  </a>
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-primary text-on-primary text-label-md font-label hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Certificates & Achievements Section */}
      <section
        id="achievements"
        className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
      >
        <div className="mb-8">
          <p className="font-mono text-label-sm text-secondary mb-1">06 // RECOGNITION</p>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Certificates &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {achievements.map((item, idx) => {
            const accentClass =
              item.accent === 'secondary'
                ? 'text-secondary'
                : item.accent === 'tertiary'
                  ? 'text-tertiary'
                  : 'text-primary';
            return (
              <div
                key={`${item.title}-${idx}`}
                className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex items-start gap-gutter-md"
              >
                <span
                  className={`w-10 h-10 rounded-full bg-surface-container-highest ${accentClass} flex items-center justify-center shrink-0`}
                >
                  <AchievementIcon icon={item.icon} />
                </span>
                <div>
                  <h3 className="font-headline text-title-md text-on-surface">{item.title}</h3>
                  <p className="text-body-sm text-on-surface-variant">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Resume Section */}
      <section
        id="resume"
        className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
      >
        <div className="rounded-lg bg-surface-container p-gutter-xl border border-outline-variant flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <p className="font-mono text-label-sm text-secondary">07 // CURRICULUM VITAE</p>
            <h2 className="font-headline text-headline-lg text-on-surface">Resume</h2>
            <p className="text-body-md text-on-surface-variant text-pretty">
              Active file: <span className="font-mono text-secondary">{resumeName}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onOpenResumePreview}
              className="interactive-pill inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-surface-container-highest text-on-surface border border-outline-variant font-label text-label-lg hover:border-secondary hover:text-secondary cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="interactive-pill inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
