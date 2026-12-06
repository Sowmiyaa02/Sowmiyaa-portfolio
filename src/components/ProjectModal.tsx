import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onDiscussProject,
}: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-bold text-[#3B5BDB]">
              <span className="font-mono tabular-nums">{project.index}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span>{project.role}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span className="text-slate-500">{project.domainLabel}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-extrabold text-[#12182B] sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {project.brandSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-[#3B5BDB] hover:bg-white hover:text-[#12182B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!imgFailed && (
          <div
            className={`mt-6 overflow-hidden rounded-xl border border-slate-200 ${
              project.imageFit === 'contain'
                ? 'flex h-52 items-center justify-center bg-white p-6'
                : 'h-60 bg-slate-100'
            }`}
          >
            <img
              src={project.imageSrc}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={
                project.imageFit === 'contain'
                  ? 'max-h-40 w-auto max-w-[80%] object-contain'
                  : 'h-full w-full object-cover'
              }
            />
          </div>
        )}

        <div className="mt-6 space-y-6">
          <div>
            <p className="text-base font-bold text-[#12182B]">{project.tagline}</p>
            <p className="mt-2.5 text-sm leading-[1.75] text-slate-600">
              {project.description}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
            <p className="text-xs font-bold tracking-wider text-[#3B5BDB] uppercase">
              Key Deliverables &amp; Scope
            </p>
            <ul className="mt-3 space-y-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B5BDB]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Tools &amp; Skills
            </p>
            <p className="mt-2 text-sm font-semibold text-[#12182B]">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={() => onDiscussProject(project.title)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#12182B] whitespace-nowrap shrink-0 transition-colors hover:border-[#3B5BDB] hover:text-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
            >
              Discuss a Similar Build
            </button>

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
              >
                <span>View Website</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
