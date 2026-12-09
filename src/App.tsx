/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSections } from './components/CredentialsSections';
import { DynamicBackground } from './components/DynamicBackground';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ResumeModal } from './components/ResumeModal';
import { loadPortfolioData, savePortfolioData } from './data/portfolioData';
import type { PortfolioData } from './types/portfolio';
import { getResumeHref } from './utils/resumePdf';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    savePortfolioData(data);
  }, [data]);

  const handleDownloadResume = useCallback(() => {
    const { href, isObjectUrl } = getResumeHref(data);
    const link = document.createElement('a');
    link.href = href;
    link.download = data.profile.resumeName || 'Uday_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (isObjectUrl) {
      setTimeout(() => URL.revokeObjectURL(href), 1500);
    }
  }, [data]);

  const handleDeleteProject = useCallback((index: number) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, idx) => idx !== index),
    }));
  }, []);

  const initials =
    data.profile.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'GU';

  return (
    <>
      <DynamicBackground />

      <div id="app-root" className="relative z-10 min-h-screen flex flex-col">
        <Header initials={initials} />

        <main id="top" className="flex-1">
          <HeroSection
            profile={data.profile}
            projectsCount={data.projects.length}
            internshipsCount={data.internships.length}
            onDownloadResume={handleDownloadResume}
          />

          <AboutSection about={data.about} />

          <CredentialsSections
            education={data.education}
            internships={data.internships}
            skills={data.skills}
            projects={data.projects}
            achievements={data.achievements}
            resumeName={data.profile.resumeName}
            onDeleteProject={handleDeleteProject}
            onOpenResumePreview={() => setResumeOpen(true)}
            onDownloadResume={handleDownloadResume}
          />

          <ContactSection profile={data.profile} />
        </main>

        <Footer profile={data.profile} />
      </div>

      <ResumeModal
        open={resumeOpen}
        data={data}
        onClose={() => setResumeOpen(false)}
        onDownload={handleDownloadResume}
      />
    </>
  );
}
