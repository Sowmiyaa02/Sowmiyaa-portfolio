import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  LayoutGrid,
  Megaphone,
  Palette,
  PanelsTopLeft,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CORE_SERVICES, CREATIVE_SERVICES } from '../data/portfolio';

interface ServicesProps {
  onInquireService: (serviceTitle: string) => void;
}

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'website-dev':
      return <PanelsTopLeft className="h-6 w-6" />;
    case 'frontend-dev':
      return <Code2 className="h-6 w-6" />;
    case 'fullstack-dev':
      return <Server className="h-6 w-6" />;
    case 'landing-design':
      return <LayoutGrid className="h-6 w-6" />;
    case 'seo-ads':
      return <Megaphone className="h-6 w-6" />;
    case 'responsive-design':
      return <Smartphone className="h-6 w-6" />;
    case 'ai-solutions':
      return <Cpu className="h-6 w-6" />;
    default:
      return <Sparkles className="h-6 w-6" />;
  }
}

export default function Services({ onInquireService }: ServicesProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#3B5BDB] uppercase">
            Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#12182B] sm:text-5xl [text-wrap:balance]">
            What I can build for you
          </h2>
          <p className="mt-4 text-base text-slate-600">
            End-to-end web development, UI/UX design, and digital solutions from concept to launch.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onInquireService(service.title)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#3B5BDB]/40 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-gradient-primary opacity-0 blur-2xl transition-opacity group-hover:opacity-15"
              />
              <div>
                <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-white shadow-soft">
                  <ServiceIcon id={service.id} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-[#12182B]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#3B5BDB]">
                <span>Inquire</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-20">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#0EA5E9] uppercase">
              Creative &amp; Marketing Services
            </p>
            <h3 className="mt-2.5 font-display text-2xl font-extrabold text-[#12182B] sm:text-3xl">
              Brand growth, content creation &amp; visual design
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREATIVE_SERVICES.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {!failedImages[item.id] ? (
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-50 to-sky-50">
                      <Palette className="h-10 w-10 text-[#3B5BDB]" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#12182B]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="text-[11px] font-semibold text-slate-500">
                      {item.tools.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onInquireService(item.title)}
                      className="mt-2.5 inline-flex min-h-[32px] items-center gap-1 text-xs font-bold text-[#3B5BDB] transition-colors hover:text-[#0EA5E9]"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
