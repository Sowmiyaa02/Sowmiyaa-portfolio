import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

type FilterKey = 'all' | 'frontend' | 'backend' | 'marketing' | 'programming';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Capabilities' },
  { key: 'frontend', label: 'Frontend & Design' },
  { key: 'backend', label: 'Backend & Databases' },
  { key: 'marketing', label: 'Digital Marketing' },
  { key: 'programming', label: 'Programming & Tools' },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === activeFilter);

  return (
    <section id="skills" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#3B5BDB] uppercase">
              Tools &amp; Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#12182B] sm:text-5xl [text-wrap:balance]">
              MERN Stack, Web Developer &amp; Digital Marketer
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Technologies, design tools, and digital marketing capabilities driving modern web applications and brand growth.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                    isActive
                      ? 'bg-gradient-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-[#12182B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-[#12182B]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#3B5BDB] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {group.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold leading-[1.85] text-[#12182B]">
                  {group.items.map((item, itemIdx) => (
                    <span key={item}>
                      <span>{item}</span>
                      {itemIdx < group.items.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-[#0EA5E9]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
