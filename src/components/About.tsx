import { useState } from 'react';
import { ArrowUpRight, Briefcase, GraduationCap, User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function About() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="border-y border-slate-200/70 bg-gradient-soft py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-glow">
              {!imgFailed ? (
                <img
                  src={PROFILE.photos.aboutPortrait}
                  alt="Sowmiyaa E. — Co-Founder of SoRa Innovative Solution"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-slate-50 p-8 text-center">
                  <User className="h-12 w-12 text-[#3B5BDB]" />
                  <p className="font-display text-lg font-bold text-[#12182B]">{PROFILE.fullName}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12182B]/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold text-sky-200">
                  Co-Founder · {PROFILE.companyName}
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  Full Stack Engineering &amp; Digital Solutions
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.14em] text-[#3B5BDB] uppercase">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#12182B] sm:text-4xl lg:text-5xl [text-wrap:balance]">
              MERN Stack, Web Developer &amp; Digital Marketer
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.75] text-slate-600">
              <p>{PROFILE.aboutSummary}</p>
              <p>{PROFILE.aboutLeadership}</p>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <p className="text-xs font-bold tracking-wider text-[#3B5BDB] uppercase">
                Career Objective
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {PROFILE.careerObjective}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PROFILE.aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-soft transition-shadow hover:shadow-glow"
                >
                  <div className="font-display text-3xl font-extrabold text-gradient-primary tabular-nums sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Experience
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-[#12182B]">
                      Co-Founder — SoRa Innovative Solution
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      MERN Stack engineering, Web Development, SEO, Google &amp; Meta Ads, branding &amp; digital marketing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Education &amp; Profiles
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-[#12182B]">
                      Computer Science Engineering
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#3B5BDB]">
                      <a
                        href={PROFILE.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:underline"
                      >
                        <span>SoRa</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:underline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <a
                        href={PROFILE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:underline"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
