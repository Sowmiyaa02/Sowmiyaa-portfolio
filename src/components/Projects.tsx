import { useState } from 'react';
import { ArrowUpRight, FolderKanban, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'all' | 'client' | 'platform' | 'creative';

const FILTER_OPTIONS: { key: ProjectFilter; label: string }[] = [
  { key: 'all', label: 'All Projects (09)' },
  { key: 'client', label: 'Client Websites' },
  { key: 'platform', label: 'Web Platforms' },
  { key: 'creative', label: 'Creative & Brand' },
];

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="border-y border-slate-200/70 bg-gradient-soft py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#3B5BDB] uppercase">
              Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#12182B] sm:text-5xl [text-wrap:balance]">
              Selected work
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A collection of client websites, digital brand builds, and web applications I&apos;ve shipped.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-soft"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                    isActive
                      ? 'bg-gradient-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#12182B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`View details for ${project.title}`}
                className={`relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 ${
                  project.imageFit === 'contain' ? 'bg-white p-6' : 'bg-slate-100'
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B5BDB]`}
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.imageSrc}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                      project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-50 to-sky-50 p-6 text-center">
                    <FolderKanban className="h-8 w-8 text-[#3B5BDB]" />
                    <p className="font-display text-sm font-bold text-[#12182B]">
                      {project.title}
                    </p>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="text-[#3B5BDB]">{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.domainLabel}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#12182B]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left transition-colors hover:text-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] rounded-sm"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-slate-500">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:text-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] rounded-sm"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-[#3B5BDB]" />
                    <span>Details</span>
                  </button>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-gradient-primary px-4 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
                    >
                      <span>View Website</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400 whitespace-nowrap shrink-0">
                      Case Overview
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
