import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#internships', label: 'Internships' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ initials = 'GU' }: { initials?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollRatio(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant">
      <div
        aria-hidden="true"
        className="h-0.5 bg-primary transition-transform duration-120 origin-left"
        style={{ transform: `scaleX(${scrollRatio})` }}
      />
      <nav
        aria-label="Primary navigation"
        className="max-w-[1200px] mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md"
      >
        <a
          href="#top"
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md whitespace-nowrap shrink-0"
        >
          <span className="w-9 h-9 rounded-full bg-primary text-on-primary font-headline text-title-md flex items-center justify-center">
            {initials}
          </span>
          <span className="font-headline text-title-lg text-on-surface">Portfolio</span>
        </a>

        <div className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-gutter-sm lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="interactive-pill inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-label-lg text-on-surface-variant hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
