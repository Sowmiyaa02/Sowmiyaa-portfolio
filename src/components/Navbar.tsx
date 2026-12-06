import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tools & Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 py-3">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-8 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 backdrop-blur-md shadow-soft sm:px-6">
          <a
            href="#home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] rounded-lg"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary font-display text-sm font-extrabold text-white shadow-soft">
              S
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-[#12182B]">
              Sowmiyaa<span className="text-[#3B5BDB]">.E</span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-[14.5px] font-semibold text-slate-600"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] rounded-sm"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-primary transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2"
            >
              <span>Hire Me</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#12182B] md:hidden transition-colors hover:border-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl px-4 sm:px-6 md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#3B5BDB]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-bold text-white"
            >
              <span>Hire Me — {PROFILE.name}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
