import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { FREELANCE_SERVICES, PROFILE } from '../data/portfolio';

const SUBJECT_PRESETS = [
  'Freelance Project Inquiry',
  'Full-Stack Development',
  'Data Engineering Role',
];

interface ContactSectionProps {
  initialSubject?: string;
  onCopyToast: (value: string, label: string) => void;
}

export function ContactSection({ initialSubject, onCopyToast }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState(initialSubject || SUBJECT_PRESETS[0]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const copyValue = async (
    text: string,
    field: 'email' | 'phone' | 'draft',
    label: string
  ) => {
    await onCopyToast(text, label);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const buildMailtoHref = () => {
    const formattedBody = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim() ||
        'Hi Sai Mukhesh, I came across your portfolio and would like to discuss a project or engineering opportunity.',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Engineering Inquiry'
    )}&body=${encodeURIComponent(formattedBody)}`;
  };

  const handleOpenEmailClient = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoHref();
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-10 md:flex-row md:items-end dark:border-[#F0F0FA]/15">
          <div className="animate-rise-in">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">
              CONTACT &amp; FREELANCING
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
              GET IN TOUCH
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-70 sm:text-base">
              Available for full-time Data Engineering &amp; Full-Stack roles as well as freelance
              data platforms, web applications, and BI analytics engagements.
            </p>
          </div>

          <span className="animate-rise-in inline-flex w-fit items-center gap-2 rounded-full border border-black/25 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] dark:border-[#F0F0FA]/30">
            <span className="animate-status-pulse h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{PROFILE.freelanceStatus}</span>
          </span>
        </div>

        {/* Freelance Engagement Scope */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {FREELANCE_SERVICES.map((service, sIdx) => (
            <div
              key={service.code}
              style={{ animationDelay: `${sIdx * 70}ms` }}
              className="animate-rise-in spacex-surface spacex-card-hover p-6"
            >
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">
                {service.code}
              </div>
              <h2 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.03em]">
                {service.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed opacity-75 sm:text-[13px]">
                {service.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="animate-rise-in space-y-3 lg:col-span-5" style={{ animationDelay: '120ms' }}>
            <div className="spacex-surface spacex-card-hover flex items-center justify-between gap-3 p-5">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  EMAIL
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 flex items-center gap-2 truncate font-mono text-sm font-medium hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.email, 'email', 'Email')}
                aria-label="Copy email address"
                className="spacex-pill-sm px-3.5 py-1.5 text-[10px]"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            <div className="spacex-surface spacex-card-hover flex items-center justify-between gap-3 p-5">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  PHONE
                </div>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-1 flex items-center gap-2 font-mono text-sm font-medium hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.phone, 'phone', 'Phone')}
                aria-label="Copy phone number"
                className="spacex-pill-sm px-3.5 py-1.5 text-[10px]"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            <div className="spacex-surface spacex-card-hover flex items-center gap-3 p-5">
              <MapPin className="h-4 w-4 shrink-0 opacity-70" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  LOCATION
                </div>
                <div className="mt-0.5 font-mono text-sm font-medium">{PROFILE.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="spacex-pill-sm py-3"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LINKEDIN</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="spacex-pill-sm py-3"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GITHUB</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Message Composer */}
          <div className="animate-rise-in lg:col-span-7" style={{ animationDelay: '180ms' }}>
            <form onSubmit={handleOpenEmailClient} className="spacex-surface p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
                  SEND A MESSAGE
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-55">
                  {message.trim().length > 0 ? `${message.trim().length} CHARS` : 'DRAFT READY'}
                </span>
              </div>

              <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.04em]">
                START A PROJECT OR CONVERSATION
              </h2>
              <p className="mt-1.5 text-xs opacity-70 sm:text-sm">
                Select an inquiry type or write your message below to open in your email client or
                copy to send to <span className="font-mono">{PROFILE.email}</span>.
              </p>

              {/* Quick Inquiry Type Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {SUBJECT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSubject(preset)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-all ${
                      subject === preset
                        ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                        : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Client / Recruiter / Hiring Manager"
                    className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Sai Mukhesh, I'd like to discuss a freelance project / full-stack application / data engineering role..."
                  className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="submit" className="spacex-pill-btn group">
                  <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>OPEN EMAIL CLIENT</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyValue(
                      `To: ${PROFILE.email}\nSubject: ${subject}\n\n${
                        message ||
                        'Hi Sai Mukhesh, I would like to connect regarding a project or engineering opportunity.'
                      }`,
                      'draft',
                      'Message draft'
                    )
                  }
                  className="spacex-pill-sm py-3"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>DRAFT COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY DRAFT</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
