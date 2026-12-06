import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  selectedTopic: string;
}

const CORE_SKILL_SUBJECTS = [
  'MERN Stack',
  'Web Developer',
  'Digital Marketer',
  'MERN Stack · Web Developer · Digital Marketer',
];

function mapServiceToSkillSubject(topic: string): string {
  const lower = topic.toLowerCase();
  if (lower.includes('mern') || lower.includes('full stack')) {
    return 'MERN Stack';
  }
  if (
    lower.includes('marketing') ||
    lower.includes('seo') ||
    lower.includes('ads') ||
    lower.includes('brand') ||
    lower.includes('content') ||
    lower.includes('social')
  ) {
    return 'Digital Marketer';
  }
  if (lower.includes('web') || lower.includes('ui/ux') || lower.includes('design') || lower.includes('ai')) {
    return 'Web Developer';
  }
  return topic;
}

export default function Contact({ selectedTopic }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(CORE_SKILL_SUBJECTS[0]);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (selectedTopic) {
      setSubject(mapServiceToSkillSubject(selectedTopic));
      setSubmitted(false);
    }
  }, [selectedTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(`[${subject}] Inquiry from ${name || 'Website Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
    );
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${body}`;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorText('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText('Please complete your name, email address, and message before submitting.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setErrorText('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrorText('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="border-t border-slate-200/70 bg-gradient-soft py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#3B5BDB] uppercase">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#12182B] sm:text-5xl [text-wrap:balance]">
            Let&apos;s build something great
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Looking for a <span className="font-semibold text-[#12182B]">MERN Stack Developer</span>, <span className="font-semibold text-[#12182B]">Web Developer</span>, or <span className="font-semibold text-[#12182B]">Digital Marketer</span>? Reach out directly below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <a
              href={PROFILE.phoneHref}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-[#3B5BDB] hover:shadow-glow"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Phone
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-[#12182B] tabular-nums">
                    {PROFILE.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3B5BDB]" />
            </a>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block truncate text-sm font-bold text-[#12182B] transition-colors hover:text-[#3B5BDB]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-[#3B5BDB] hover:text-[#3B5BDB]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#3B5BDB]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-[#3B5BDB] hover:shadow-glow"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                  <Instagram className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Instagram
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-[#12182B]">
                    {PROFILE.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3B5BDB]" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-[#3B5BDB] hover:shadow-glow"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                  <Github className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-[#12182B]">
                    {PROFILE.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3B5BDB]" />
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Location &amp; Company
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#12182B]">
                  Tamil Nadu, India ·{' '}
                  <a
                    href={PROFILE.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3B5BDB] hover:underline"
                  >
                    SoRa Innovative Solution
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h3 className="font-display text-xl font-extrabold text-[#12182B]">
                  Send Message
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#3B5BDB]">
                  MERN Stack · Web Developer · Digital Marketer
                </p>
              </div>

              {submitted ? (
                <div className="space-y-5 py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-white shadow-soft">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-2xl font-extrabold text-[#12182B]">
                    Message ready for {PROFILE.name}
                  </h4>
                  <p className="text-sm leading-[1.7] text-slate-600">
                    Thank you, {name}. Your inquiry under subject{' '}
                    <span className="font-bold text-[#12182B]">{subject}</span> is ready to dispatch directly to {PROFILE.email}.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-glow transition-transform hover:-translate-y-0.5"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Message via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-[#3B5BDB] hover:text-[#3B5BDB]"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-slate-700"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Priya Sharma"
                        className="mt-2 block w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#12182B] placeholder-slate-400 transition-colors focus:border-[#3B5BDB] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-slate-700"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@company.com"
                        className="mt-2 block w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#12182B] placeholder-slate-400 transition-colors focus:border-[#3B5BDB] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold text-slate-700"
                    >
                      Subject (Core Skill Area)
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#12182B] transition-colors focus:border-[#3B5BDB] focus:bg-white focus:outline-none"
                    >
                      {CORE_SKILL_SUBJECTS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                      {!CORE_SKILL_SUBJECTS.includes(subject) && (
                        <option value={subject}>{subject}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-slate-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Tell me about your MERN Stack, Web Development, or Digital Marketing project or role..."
                      className="mt-2 block w-full resize-y rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#12182B] placeholder-slate-400 transition-colors focus:border-[#3B5BDB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorText && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
                    >
                      {errorText}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Direct: {PROFILE.phone} · {PROFILE.email}
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-primary px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
