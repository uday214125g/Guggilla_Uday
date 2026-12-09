import { useEffect, useMemo } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { getResumeHref } from '../utils/resumePdf';

interface ResumeModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ open, data, onClose, onDownload }: ResumeModalProps) {
  const pdfTarget = useMemo(() => {
    if (!open) return null;
    return getResumeHref(data);
  }, [open, data]);

  useEffect(() => {
    return () => {
      if (pdfTarget?.isObjectUrl) {
        URL.revokeObjectURL(pdfTarget.href);
      }
    };
  }, [pdfTarget]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { profile, about, education, internships, projects, skills } = data;

  return (
    <div
      className="fixed inset-0 z-50 bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-lg bg-surface-container border border-outline-variant flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h3 id="resume-modal-title" className="font-headline text-title-lg text-on-surface">
              Resume Preview
            </h3>
            <p className="font-mono text-label-sm text-secondary">{profile.resumeName}</p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            {pdfTarget && (
              <a
                href={pdfTarget.href}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface-container-highest text-on-surface border border-outline-variant text-label-md font-label hover:border-secondary hover:text-secondary whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onDownload}
              className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-primary text-on-primary text-label-md font-label cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="interactive-pill w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-gutter-lg flex-1 overflow-y-auto bg-surface-container-lowest">
          <div className="max-w-3xl mx-auto rounded-lg bg-surface-container p-gutter-xl border border-outline-variant flex flex-col gap-gutter-lg">
            <div className="border-b border-outline-variant pb-4 flex flex-col gap-1">
              <h4 className="font-headline text-headline-md text-on-surface">{profile.name}</h4>
              <p className="text-title-md text-secondary">{profile.title}</p>
              <p className="font-mono text-body-sm text-on-surface-variant">
                {profile.phone} • {profile.email} • GitHub: uday214125g • LinkedIn: udayguggilla143
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <h5 className="font-mono text-label-md text-primary uppercase">Summary</h5>
              <p className="text-body-sm text-on-surface-variant">{profile.intro}</p>
              <p className="text-body-sm text-on-surface-variant">{about.objective}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h5 className="font-mono text-label-md text-primary uppercase">Education</h5>
              {education.map((e, i) => (
                <div
                  key={`${e.degree}-${i}`}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-body-sm"
                >
                  <div>
                    <span className="font-semibold text-on-surface">{e.degree}</span> —{' '}
                    <span className="text-on-surface-variant">
                      {e.school} ({e.location})
                    </span>
                  </div>
                  <span className="font-mono text-secondary tabular-nums">
                    {e.year} | {e.score}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <h5 className="font-mono text-label-md text-primary uppercase">Experience</h5>
              {internships.map((intern, i) => (
                <div key={`${intern.company}-${i}`} className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-body-sm">
                    <span className="font-semibold text-on-surface">
                      {intern.role} — {intern.company}
                    </span>
                    <span className="font-mono text-secondary tabular-nums">
                      {intern.duration}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 text-body-sm text-on-surface-variant">
                    {intern.responsibilities.map((r, rIdx) => (
                      <li key={rIdx}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h5 className="font-mono text-label-md text-primary uppercase">Projects</h5>
              {projects.map((pr, i) => (
                <div key={`${pr.title}-${i}`} className="flex flex-col gap-0.5 text-body-sm">
                  <div>
                    <span className="font-semibold text-on-surface">{pr.title}</span>{' '}
                    <span className="font-mono text-secondary">({pr.tech.join(', ')})</span>
                  </div>
                  <p className="text-on-surface-variant">{pr.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <h5 className="font-mono text-label-md text-primary uppercase">Technical Skills</h5>
              {skills.map((s, i) => (
                <p key={`${s.category}-${i}`} className="text-body-sm text-on-surface-variant">
                  <span className="font-semibold text-on-surface">{s.category}:</span>{' '}
                  {s.items.map((x) => x.name).join(', ')}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
