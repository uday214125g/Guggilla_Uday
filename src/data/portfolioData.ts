import type { PortfolioData } from '../types/portfolio';

export const STORAGE_KEY = 'uday_portfolio_v4';

export const DEFAULT_PROJECT_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrABBvesSOEAxSKQJu2ugo-kSKa72i9dL3fUq8aY1a8IZVFxUojJGnTtpRUme_IuWgRcyqad-TwT5fqcEsJrLJ9PSSkw4kO5WVFED50gMrbuUJPOVXSW5GLQvgRvX2EZOiSmTeISXQ0nxfkshzqUJUU1XbjhDYP-FwgfZSCpanbn2vBxH5rJ8WpgnGUjqCyfwyUDhLJdUnNV7AWzxUq8nnu8u9NQYJ5l4ujh69xJO4DrB8WX1Bl_pjWfEIs9';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Guggilla Uday',
    title: 'Python Developer / Software Developer',
    intro:
      'B.Tech Electronics and Communication Engineering graduate (2026) building responsive React applications, Django backends, and REST APIs. Completed two web development internships and shipped production-ready full-stack projects.',
    email: 'guggilla.uday143@gmail.com',
    phone: '+91 9989278469',
    location: '59W4+RRC, Wyra, Telangana 507165',
    availability: 'Available for Full-Stack & Python Roles',
    github: 'https://github.com/uday214125g',
    linkedin: 'https://www.linkedin.com/in/udayguggilla143/',
    portfolioUrl: 'https://myportfolioweb28.netlify.app/',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCOiXyDvf_0EFPo5n2HI1Y5dObfrKPXTyg5-8O-RYZDFTA2BsTVQVRN_-ztqepyyRqfQg59g0-jELKlGQqruDC7WO30K62usS0FJgDqAw3dEmRl_fxiKvpZizmKcf5iPHpxRzf0NUboE3z-QtVL81XkCQSG6pat9zMUFGduOB8fDVr6s0iv7x7QnRurxMF5D_vENZ1c47hMMxqHqnl2Z1xhlj6dGUYQZZCVpHCc30wLkvcJPFmpyPNnVg',
    resumeName: 'Uday_resume_Python_FullStack_developer.pdf',
    resumeDataUrl: '',
    emailEndpoint: '',
  },
  about: {
    intro:
      'I am Guggilla Uday, a 2026 B.Tech Electronics and Communication Engineering graduate passionate about full-stack web engineering. I bridge clean, accessible React frontends with reliable Python, Django, and SQL backends.',
    objective:
      'Seeking a Software Developer or Python Full Stack Developer role where I can contribute to production web applications, write maintainable code, and grow alongside an experienced engineering team.',
    interests:
      'Full-stack JavaScript & React architecture, Django REST API design, relational database modeling with MySQL, UI performance auditing, and AI-assisted developer workflows.',
    goals:
      'Short-term: Ship high-impact features as a Python/React engineer. Long-term: Architect scalable cloud-native web platforms and mentor upcoming full-stack developers.',
  },
  education: [
    {
      degree: 'B.Tech, Electronics & Communication Engineering',
      school: 'Swarna Bharathi Institute of Science and Technology (SBIT)',
      location: 'Khammam, Telangana',
      year: '2022 – 2026',
      score: 'CGPA 7.35',
    },
    {
      degree: 'Intermediate (MPC)',
      school: 'Madhu Junior College',
      location: 'Wyra, Telangana',
      year: '2020 – 2022',
      score: '51%',
    },
    {
      degree: 'SSC (Secondary School)',
      school: 'Government High School',
      location: 'Wyra, Telangana',
      year: '2019 – 2020',
      score: '97%',
    },
  ],
  internships: [
    {
      company: 'CodeAlpha',
      role: 'Frontend Developer Intern',
      duration: 'July – August, 2026',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Grid'],
      description:
        'Built four interactive web applications and verified cross-device responsiveness.',
      responsibilities: [
        'Wrote a JavaScript music player (play, pause, track controls) and arithmetic calculator.',
        'Built a semantic HTML portfolio site and responsive CSS Grid image gallery.',
        'Tested all four deliverables across mobile, tablet, and desktop viewports.',
      ],
      certificate: 'Certificate of Completion & Letter of Recommendation',
    },
    {
      company: 'InAmigos Foundation (IAF)',
      role: 'Web Development Intern',
      duration: 'July – August, 2026',
      tech: ['HTML', 'CSS', 'JavaScript', 'AI Tools'],
      description:
        'Audited live web usability, built technical showcase pages, and supported NGO outreach.',
      responsibilities: [
        'Audited an existing website for usability and performance issues with annotated screenshots.',
        'Built a landing page showcasing technical projects and skills using AI-assisted workflows.',
        'Researched NGOs and organized structured outreach spreadsheets for reporting.',
      ],
      certificate: 'Certificate of Completion',
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: [
        { name: 'Python', level: 85 },
        { name: 'JavaScript', level: 88 },
        { name: 'C', level: 75 },
      ],
    },
    {
      category: 'Frontend Technologies',
      items: [
        { name: 'React & React Router', level: 88 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'HTML5 & CSS3', level: 92 },
      ],
    },
    {
      category: 'Backend Technologies',
      items: [
        { name: 'Django', level: 80 },
        { name: 'REST APIs', level: 85 },
      ],
    },
    {
      category: 'Databases',
      items: [
        { name: 'SQL', level: 82 },
        { name: 'MySQL', level: 80 },
        { name: 'MongoDB', level: 72 },
      ],
    },
    {
      category: 'Developer Tools',
      items: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'VS Code', level: 92 },
      ],
    },
    {
      category: 'Other Technical Skills',
      items: [
        { name: 'Problem Solving', level: 86 },
        { name: 'Responsive Design', level: 90 },
        { name: 'AI Tools & Claude', level: 85 },
      ],
    },
  ],
  projects: [
    {
      title: 'NxtAssess App',
      image: DEFAULT_PROJECT_IMAGE,
      description:
        'Full-featured online assessment platform with authentication, protected routes, live question palette, countdown timer, and instant results.',
      tech: ['React', 'React Router', 'REST API'],
      features: [
        'Login & protected routes',
        'Live answered/unanswered palette',
        'Auto-submit countdown timer & retry states',
      ],
      github: 'https://github.com/uday214125g',
      demo: 'https://myportfolioweb28.netlify.app/',
    },
    {
      title: 'Employee Directory App',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrDj_EbLBtMIzyBgURGQCupzynl1N3bS4dk2W7aPOKgoIU8mL6V-Mbnbhd2C83MBmjiuqyU761yv0Vd75WRVjESIYQ57xodgMla5NL60eUGcazB4i38VkKjwWSFF0wzfqtjn2XSNBqPyG3Ik5_i0pS7menB4Kkzv7wg8X1UCnD8HfHKq2arL8JGXNfmxEw-sgWqnh-81-WBhz9mWpebcC0boYJ9UsMMrUYSPCunkAPN5JIGYq_7RC71M0BV5KbO-3ZNbH887',
      description:
        'Responsive team directory consuming the dummyjson REST API with instant as-you-type search filtering and Lucide iconography.',
      tech: ['React', 'Tailwind CSS', 'REST API', 'Lucide'],
      features: [
        'Real-time search filter',
        'Responsive card grid',
        'API loading & error handling',
      ],
      github: 'https://github.com/uday214125g',
      demo: 'https://myportfolioweb28.netlify.app/',
    },
    {
      title: 'Food Munch Website',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBMTl4xWlQ9LBXkfijplseS8Sb7dywTQqsiPlIiW6kdaO5j5hYvym_2qaLsTbDEAHkz22uxhT5AXyJVdgP9bUnNAROs1A3dbVnnfps7_S8S6LPDuXA97ppXDXbGnxt7-_go3h5Z8RDA2LZhMLQiZOSJ5N9UBMl90UhZF22RIcvmEAaax5l6ehnt1O7yTzW340YUcrRTaogima2kATFZhtbCjPQbnCR7F84ggfF63rTxmMsj-VLEw6CdjM2w4Q',
      description:
        'Responsive food delivery landing page crafted with semantic HTML5, CSS Flexbox, Grid, and mobile-first media queries.',
      tech: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid'],
      features: [
        'Interactive menu showcase',
        'Semantic HTML5 structure',
        'Cross-device responsive layout',
      ],
      github: 'https://github.com/uday214125g',
      demo: 'https://myportfolioweb28.netlify.app/',
    },
    {
      title: 'Chair Seller Website',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrDbAPH8qtXGOgA_6iBE3KH_EpK6cMMCOuEB2iv_sqBZQusDESoPEzIsX-m9JLV8LW9mchnBvy81nEMyG7fKIblhljTqtkrWSsTbZZkwAhdBySxTJvLA3RaBuHhTnVgwNBKH9AKBSDhF3WvD0iDDP2NFOYChiigCSXzKECAalVF60cxioNxWtg1PkNy7fkjuUUiblu7zfxqw1YviiTxVyGufe7ORStKgGrtSgKdjeJLccOUbLMf_rHyeE6zR_MgA',
      description:
        'Modern furniture storefront landing page featuring custom CSS product grids, smooth hover animations, and cross-browser polish.',
      tech: ['HTML5', 'CSS3', 'Custom Grid'],
      features: [
        'Animated product cards',
        'Curated furniture catalog grid',
        'Cross-browser tested UI',
      ],
      github: 'https://github.com/uday214125g',
      demo: 'https://myportfolioweb28.netlify.app/',
    },
  ],
  achievements: [
    {
      title: 'National Level Ideathon Certification',
      description: 'Awarded for the innovative project “Saline Scentry”.',
      icon: 'award',
      accent: 'primary',
    },
    {
      title: 'CodeAlpha Internship & Letter of Recommendation',
      description:
        'Certificate of Completion and LoR for Frontend Development (Jul–Aug 2026).',
      icon: 'file-badge',
      accent: 'secondary',
    },
    {
      title: 'InAmigos Foundation Web Development',
      description:
        'Certificate of Completion for UX auditing and web landing page delivery.',
      icon: 'badge-check',
      accent: 'tertiary',
    },
    {
      title: 'AI Tools and Claude Workshop — be10X',
      description:
        'Completed August 2026: AI-assisted coding, debugging, and data analysis.',
      icon: 'cpu',
      accent: 'primary',
    },
  ],
};

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PortfolioData>;
      const mergedProfile = { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile ?? {}) };
      if (mergedProfile.location === 'Telangana, India • Open to Relocation') {
        mergedProfile.location = DEFAULT_PORTFOLIO_DATA.profile.location;
      }
      return {
        profile: mergedProfile,
        about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about ?? {}) },
        education: parsed.education ?? DEFAULT_PORTFOLIO_DATA.education,
        internships: parsed.internships ?? DEFAULT_PORTFOLIO_DATA.internships,
        skills: parsed.skills ?? DEFAULT_PORTFOLIO_DATA.skills,
        projects: parsed.projects ?? DEFAULT_PORTFOLIO_DATA.projects,
        achievements: parsed.achievements ?? DEFAULT_PORTFOLIO_DATA.achievements,
      };
    }
  } catch {
    // Ignore invalid stored payload and fall back to defaults
  }
  return structuredClone(DEFAULT_PORTFOLIO_DATA);
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
