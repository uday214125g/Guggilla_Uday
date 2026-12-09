import { useEffect, useState, type ChangeEvent } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import { DEFAULT_PROJECT_IMAGE } from '../data/portfolioData';
import type { ManagerTab, PortfolioData } from '../types/portfolio';

interface ManagerModalProps {
  open: boolean;
  initialTab: ManagerTab;
  data: PortfolioData;
  onClose: () => void;
  onUpdate: (nextData: PortfolioData) => void;
  onReset: () => void;
}

const TABS: { id: ManagerTab; label: string }[] = [
  { id: 'general', label: 'Personal & Links' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'Education' },
  { id: 'internships', label: 'Internships' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
];

export function ManagerModal({
  open,
  initialTab,
  data,
  onClose,
  onUpdate,
  onReset,
}: ManagerModalProps) {
  const [tab, setTab] = useState<ManagerTab>(initialTab);

  // Personal & Links state
  const [name, setName] = useState(data.profile.name);
  const [title, setTitle] = useState(data.profile.title);
  const [email, setEmail] = useState(data.profile.email);
  const [github, setGithub] = useState(data.profile.github);
  const [linkedin, setLinkedin] = useState(data.profile.linkedin);
  const [phone, setPhone] = useState(data.profile.phone);

  // About state
  const [aboutIntro, setAboutIntro] = useState(data.about.intro);
  const [aboutObjective, setAboutObjective] = useState(data.about.objective);
  const [aboutInterests, setAboutInterests] = useState(data.about.interests);
  const [aboutGoals, setAboutGoals] = useState(data.about.goals);

  // Education state
  const [eduDegree, setEduDegree] = useState('');
  const [eduSchool, setEduSchool] = useState('');
  const [eduLoc, setEduLoc] = useState('');
  const [eduYear, setEduYear] = useState('');
  const [eduScore, setEduScore] = useState('');

  // Internship state
  const [intCompany, setIntCompany] = useState('');
  const [intRole, setIntRole] = useState('');
  const [intDuration, setIntDuration] = useState('');
  const [intTech, setIntTech] = useState('');
  const [intDesc, setIntDesc] = useState('');
  const [intCert, setIntCert] = useState('');

  // Skill state
  const [skillCatIdx, setSkillCatIdx] = useState(0);
  const [skillName, setSkillName] = useState('');
  const [skillLevel, setSkillLevel] = useState(80);

  // Project state
  const [projTitle, setProjTitle] = useState('');
  const [projTech, setProjTech] = useState('');
  const [projGit, setProjGit] = useState(data.profile.github);
  const [projDemo, setProjDemo] = useState('');
  const [projDesc, setProjDesc] = useState('');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setName(data.profile.name);
      setTitle(data.profile.title);
      setEmail(data.profile.email);
      setGithub(data.profile.github);
      setLinkedin(data.profile.linkedin);
      setPhone(data.profile.phone);
      setAboutIntro(data.about.intro);
      setAboutObjective(data.about.objective);
      setAboutInterests(data.about.interests);
      setAboutGoals(data.about.goals);
      setProjGit(data.profile.github);
    }
  }, [open, initialTab, data]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleResumeUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== 'application/pdf') return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result;
      if (typeof result === 'string') {
        onUpdate({
          ...data,
          profile: {
            ...data.profile,
            resumeName: file.name,
            resumeDataUrl: result,
          },
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const saveGeneral = () => {
    onUpdate({
      ...data,
      profile: {
        ...data.profile,
        name: name.trim() || data.profile.name,
        title: title.trim() || data.profile.title,
        email: email.trim() || data.profile.email,
        github: github.trim() || data.profile.github,
        linkedin: linkedin.trim() || data.profile.linkedin,
        phone: phone.trim() || data.profile.phone,
      },
    });
    onClose();
  };

  const saveAbout = () => {
    onUpdate({
      ...data,
      about: {
        intro: aboutIntro.trim() || data.about.intro,
        objective: aboutObjective.trim() || data.about.objective,
        interests: aboutInterests.trim() || data.about.interests,
        goals: aboutGoals.trim() || data.about.goals,
      },
    });
    onClose();
  };

  const addEducation = () => {
    if (!eduDegree.trim() || !eduSchool.trim()) return;
    onUpdate({
      ...data,
      education: [
        {
          degree: eduDegree.trim(),
          school: eduSchool.trim(),
          location: eduLoc.trim() || 'India',
          year: eduYear.trim() || '2026',
          score: eduScore.trim() || 'Completed',
        },
        ...data.education,
      ],
    });
    setEduDegree('');
    setEduSchool('');
    setEduLoc('');
    setEduYear('');
    setEduScore('');
    onClose();
  };

  const addInternship = () => {
    if (!intCompany.trim() || !intRole.trim()) return;
    const tech = intTech
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const desc = intDesc.trim() || 'Contributed to full-stack web features.';
    onUpdate({
      ...data,
      internships: [
        {
          company: intCompany.trim(),
          role: intRole.trim(),
          duration: intDuration.trim() || '2026',
          tech: tech.length ? tech : ['Python', 'React'],
          description: desc,
          responsibilities: [desc],
          certificate: intCert.trim() || 'Certificate of Completion',
        },
        ...data.internships,
      ],
    });
    setIntCompany('');
    setIntRole('');
    setIntDuration('');
    setIntTech('');
    setIntDesc('');
    setIntCert('');
    onClose();
  };

  const addSkill = () => {
    if (!skillName.trim() || !data.skills[skillCatIdx]) return;
    const level = Math.min(100, Math.max(10, Number(skillLevel) || 80));
    const nextSkills = data.skills.map((cat, idx) =>
      idx === skillCatIdx
        ? { ...cat, items: [...cat.items, { name: skillName.trim(), level }] }
        : cat,
    );
    onUpdate({ ...data, skills: nextSkills });
    setSkillName('');
    onClose();
  };

  const addProject = () => {
    if (!projTitle.trim()) return;
    const tech = projTech
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onUpdate({
      ...data,
      projects: [
        {
          title: projTitle.trim(),
          image: DEFAULT_PROJECT_IMAGE,
          description: projDesc.trim() || 'Full-stack web application.',
          tech: tech.length ? tech : ['React', 'Python'],
          features: ['Responsive UI', 'Clean architecture'],
          github: projGit.trim() || data.profile.github,
          demo: projDemo.trim(),
        },
        ...data.projects,
      ],
    });
    setProjTitle('');
    setProjTech('');
    setProjDemo('');
    setProjDesc('');
    onClose();
  };

  const removeEducation = (index: number) => {
    onUpdate({
      ...data,
      education: data.education.filter((_, idx) => idx !== index),
    });
  };

  const removeInternship = (index: number) => {
    onUpdate({
      ...data,
      internships: data.internships.filter((_, idx) => idx !== index),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manager-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-lg bg-surface-container border border-outline-variant flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
          <h3 id="manager-modal-title" className="font-headline text-title-lg text-on-surface">
            Portfolio Content Manager
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close manager"
            className="interactive-pill w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:text-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-gutter-lg pt-gutter-md flex flex-wrap gap-gutter-xs border-b border-outline-variant pb-3">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`interactive-pill px-3 py-1.5 rounded-full text-label-md cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="p-gutter-lg overflow-y-auto flex-1 flex flex-col gap-gutter-md">
          {tab === 'general' && (
            <>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Full Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Professional Title</span>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Contact Receiving Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">GitHub URL</span>
                <input
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">LinkedIn URL</span>
                <input
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Phone Number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9989278469"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={saveGeneral}
                  className="interactive-pill px-5 py-2 rounded-full bg-secondary text-on-secondary text-label-md font-label cursor-pointer"
                >
                  Save Personal Info
                </button>
                <label className="interactive-pill cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high text-on-surface border border-outline-variant text-label-md hover:border-primary hover:text-primary">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Upload Custom Resume PDF</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={handleResumeUpload}
                  />
                </label>
              </div>
            </>
          )}

          {tab === 'about' && (
            <>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Personal Introduction</span>
                <textarea
                  rows={2}
                  value={aboutIntro}
                  onChange={(e) => setAboutIntro(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Career Objective</span>
                <textarea
                  rows={2}
                  value={aboutObjective}
                  onChange={(e) => setAboutObjective(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Professional Interests</span>
                <textarea
                  rows={2}
                  value={aboutInterests}
                  onChange={(e) => setAboutInterests(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md">Career Goals</span>
                <textarea
                  rows={2}
                  value={aboutGoals}
                  onChange={(e) => setAboutGoals(e.target.value)}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={saveAbout}
                className="interactive-pill self-start px-5 py-2 rounded-full bg-secondary text-on-secondary text-label-md font-label cursor-pointer"
              >
                Save About Me
              </button>
            </>
          )}

          {tab === 'education' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={eduDegree}
                  onChange={(e) => setEduDegree(e.target.value)}
                  placeholder="Degree / Course Name"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={eduSchool}
                  onChange={(e) => setEduSchool(e.target.value)}
                  placeholder="College / University"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={eduLoc}
                  onChange={(e) => setEduLoc(e.target.value)}
                  placeholder="Location"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={eduYear}
                  onChange={(e) => setEduYear(e.target.value)}
                  placeholder="Graduation Year (e.g. 2026)"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={eduScore}
                  onChange={(e) => setEduScore(e.target.value)}
                  placeholder="CGPA / Percentage"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="interactive-pill self-start px-5 py-2 rounded-full bg-secondary text-on-secondary text-label-md font-label cursor-pointer"
              >
                Add Education Record
              </button>
              {data.education.length > 0 && (
                <div className="border-t border-outline-variant pt-3 flex flex-col gap-2">
                  {data.education.map((edu, idx) => (
                    <div
                      key={`${edu.degree}-${idx}`}
                      className="flex items-center justify-between gap-3 rounded-md bg-surface-container-low px-3 py-2 text-body-sm"
                    >
                      <span className="truncate">
                        {edu.degree} — {edu.school}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEducation(idx)}
                        aria-label={`Remove ${edu.degree}`}
                        className="text-outline hover:text-error cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'internships' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={intCompany}
                  onChange={(e) => setIntCompany(e.target.value)}
                  placeholder="Company Name"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={intRole}
                  onChange={(e) => setIntRole(e.target.value)}
                  placeholder="Internship Role"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={intDuration}
                  onChange={(e) => setIntDuration(e.target.value)}
                  placeholder="Duration"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={intTech}
                  onChange={(e) => setIntTech(e.target.value)}
                  placeholder="Technologies (comma-separated)"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={intDesc}
                onChange={(e) => setIntDesc(e.target.value)}
                placeholder="Description & key responsibilities"
                className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
              <input
                value={intCert}
                onChange={(e) => setIntCert(e.target.value)}
                placeholder="Certificate Link or Title"
                className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={addInternship}
                className="interactive-pill self-start px-5 py-2 rounded-full bg-secondary text-on-secondary text-label-md font-label cursor-pointer"
              >
                Add Internship
              </button>
              {data.internships.length > 0 && (
                <div className="border-t border-outline-variant pt-3 flex flex-col gap-2">
                  {data.internships.map((intern, idx) => (
                    <div
                      key={`${intern.company}-${idx}`}
                      className="flex items-center justify-between gap-3 rounded-md bg-surface-container-low px-3 py-2 text-body-sm"
                    >
                      <span className="truncate">
                        {intern.role} — {intern.company}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeInternship(idx)}
                        aria-label={`Remove ${intern.company}`}
                        className="text-outline hover:text-error cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'skills' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={skillCatIdx}
                  onChange={(e) => setSkillCatIdx(Number(e.target.value))}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  {data.skills.map((s, i) => (
                    <option key={s.category} value={i}>
                      {s.category}
                    </option>
                  ))}
                </select>
                <input
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  placeholder="Skill Name (e.g. FastAPI)"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  type="number"
                  min={10}
                  max={100}
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(Number(e.target.value))}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={addSkill}
                className="interactive-pill self-start px-5 py-2 rounded-full bg-secondary text-on-secondary text-label-md font-label cursor-pointer"
              >
                Add Skill
              </button>
            </>
          )}

          {tab === 'projects' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="Project Title"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={projTech}
                  onChange={(e) => setProjTech(e.target.value)}
                  placeholder="Technologies (comma-separated)"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={projGit}
                  onChange={(e) => setProjGit(e.target.value)}
                  placeholder="GitHub Repository URL"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
                <input
                  value={projDemo}
                  onChange={(e) => setProjDemo(e.target.value)}
                  placeholder="Live Demo URL (optional)"
                  className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={projDesc}
                onChange={(e) => setProjDesc(e.target.value)}
                placeholder="Project Description"
                className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={addProject}
                className="interactive-pill self-start px-5 py-2 rounded-full bg-secondary text-on-secondary text-label-md font-label cursor-pointer"
              >
                Add Project
              </button>
            </>
          )}
        </div>

        <div className="px-gutter-lg py-gutter-md border-t border-outline-variant flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="text-label-md text-error hover:underline cursor-pointer"
          >
            Reset to Defaults
          </button>
          <button
            type="button"
            onClick={onClose}
            className="interactive-pill px-gutter-lg py-2 rounded-full bg-primary text-on-primary text-label-md font-label cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
