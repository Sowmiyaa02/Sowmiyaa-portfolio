import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#12182B]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-xs font-extrabold text-white">
                S
              </span>
              <span>
                Sowmiyaa<span className="text-[#3B5BDB]">.E</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
              MERN Stack · Web Developer · Digital Marketer — building modern digital experiences and measurable online growth.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-[#12182B] uppercase">
              Quick Links
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <a href="#home" className="hover:text-[#3B5BDB]">Home</a>
              <a href="#about" className="hover:text-[#3B5BDB]">About</a>
              <a href="#services" className="hover:text-[#3B5BDB]">Services</a>
              <a href="#projects" className="hover:text-[#3B5BDB]">Projects</a>
              <a href="#skills" className="hover:text-[#3B5BDB]">Tools &amp; Skills</a>
              <a href="#contact" className="hover:text-[#3B5BDB]">Contact</a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-[#12182B] uppercase">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <a href={PROFILE.phoneHref} className="hover:text-[#3B5BDB]">
                {PROFILE.phone}
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#3B5BDB]">
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3B5BDB]"
              >
                {PROFILE.instagramHandle}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3B5BDB]"
              >
                GitHub
              </a>
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3B5BDB]"
              >
                SoRa Innovative Solution
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name} All Rights Reserved.</p>
          <p>MERN Stack · Web Developer · Digital Marketer</p>
        </div>
      </div>
    </footer>
  );
}
