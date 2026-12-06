import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FolderKanban, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-16 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-mesh" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-bold tracking-[0.04em] text-[#3B5BDB]">
              {PROFILE.rolesLine}
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#12182B] sm:text-5xl lg:text-6xl [text-wrap:balance]">
              Hi, I&apos;m <span className="text-gradient-primary">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 font-display text-xl font-bold text-[#12182B] sm:text-2xl">
              {PROFILE.heroSubtitle}
            </p>

            <p className="mt-5 max-w-xl text-base leading-[1.7] text-slate-600 sm:text-lg">
              {PROFILE.heroLead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-glow transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#12182B] whitespace-nowrap shrink-0 shadow-soft transition-colors duration-150 hover:border-[#3B5BDB] hover:text-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
              >
                <FolderKanban className="h-4 w-4" />
                <span>View Projects</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#12182B] px-5 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-soft transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
              {PROFILE.heroStats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-6">
                  <div>
                    <span className="block font-display text-2xl font-extrabold text-[#12182B] tabular-nums">
                      {stat.value}
                    </span>
                    <span>{stat.label}</span>
                  </div>
                  {index < PROFILE.heroStats.length - 1 && (
                    <div aria-hidden="true" className="h-8 w-px bg-slate-200" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-primary opacity-15 blur-3xl"
            />
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-glow">
              {!imgFailed ? (
                <img
                  src={PROFILE.photos.heroPortrait}
                  alt="Sowmiyaa.E — Full Stack Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-50 to-white p-8 text-center">
                  <User className="h-12 w-12 text-[#3B5BDB]" />
                  <p className="font-display text-xl font-bold text-[#12182B]">{PROFILE.name}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B5BDB]/10 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
