import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  FREELANCE_SERVICES,
  GOOGLE_FORM_CONFIG,
  isGoogleFormConfigured,
  PROFILE,
} from '../data/portfolio';

const SUBJECT_PRESETS = [
  'Freelance Project Inquiry',
  'Full-Stack Development',
  'Data Engineering Role',
];

function stripLineBreaks(value: string): string {
  return value.replace(/\r|\n/g, ' ').trim();
}

interface ContactSectionProps {
  initialSubject?: string;
  onCopyToast: (value: string, label: string) => Promise<boolean> | boolean;
}

export function ContactSection({ initialSubject, onCopyToast }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject || SUBJECT_PRESETS[0]);
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'submitted' | 'fallback'>(
    'idle'
  );
  const [formError, setFormError] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const googleFormReady = isGoogleFormConfigured();

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyValue = async (
    text: string,
    field: 'email' | 'phone' | 'draft',
    label: string
  ) => {
    const copied = await onCopyToast(text, label);
    if (!copied) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedField(field);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      copyTimerRef.current = null;
    }, 2000);
  };

  const buildMailtoHref = () => {
    const safeName = stripLineBreaks(senderName);
    const safeEmail = stripLineBreaks(senderEmail);
    const safeSubject = stripLineBreaks(subject) || 'Engineering Inquiry';
    const formattedBody = [
      safeName ? `From: ${safeName}` : '',
      safeEmail ? `Reply Email: ${safeEmail}` : '',
      '',
      message.trim() ||
        'Hi Sai Mukhesh, I came across your portfolio and would like to discuss a project or engineering opportunity.',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      safeSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
  };

  const handleOpenEmailClient = () => {
    window.location.href = buildMailtoHref();
  };

  const handleSubmitInquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (submitState === 'submitting') return;
    setFormError(null);

    const trimmedName = stripLineBreaks(senderName);
    const trimmedEmail = stripLineBreaks(senderEmail);
    const trimmedSubject = stripLineBreaks(subject) || 'Engineering Inquiry';
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name before sending.');
      return;
    }

    if (!trimmedEmail || !/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid reply email address.');
      return;
    }

    if (!trimmedMessage) {
      setFormError('Please write a brief message or project outline.');
      return;
    }

    if (!googleFormReady) {
      setSubmitState('fallback');
      handleOpenEmailClient();
      return;
    }

    setSubmitState('submitting');

    try {
      const payload = new URLSearchParams();
      payload.append(GOOGLE_FORM_CONFIG.entries.name, trimmedName);
      payload.append(GOOGLE_FORM_CONFIG.entries.email, trimmedEmail);
      payload.append(GOOGLE_FORM_CONFIG.entries.subject, trimmedSubject);
      payload.append(GOOGLE_FORM_CONFIG.entries.message, trimmedMessage);
      payload.append('fvv', '1');
      payload.append('pageHistory', '0');

      // Google Forms formResponse does not return CORS headers; no-cors delivers the POST cleanly.
      await fetch(GOOGLE_FORM_CONFIG.formActionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      setSubmitState('submitted');
      setSenderName('');
      setSenderEmail('');
      setMessage('');
    } catch {
      setSubmitState('idle');
      setFormError(
        'Could not reach Google Forms right now. Use "Open Email Client" or "Copy Draft" below.'
      );
    }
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

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="spacex-surface spacex-card-hover flex items-center justify-between gap-3 p-5 transition-colors hover:border-black dark:hover:border-[#F0F0FA]"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 shrink-0 opacity-70" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                    RESUME / CV
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-medium">
                    View Full Resume (Google Drive)
                  </div>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-65" />
            </a>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="spacex-pill-sm py-3"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LINKEDIN</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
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
            <form onSubmit={handleSubmitInquiry} noValidate className="spacex-surface p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
                  SEND A MESSAGE
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">
                  {googleFormReady ? 'DIRECT INQUIRY · ' : ''}
                  {message.trim().length > 0 ? `${message.trim().length} CHARS` : 'DRAFT READY'}
                </span>
              </div>

              <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.04em]">
                START A PROJECT OR CONVERSATION
              </h2>
              <p className="mt-1.5 text-xs opacity-70 sm:text-sm">
                {googleFormReady
                  ? `Submit your inquiry directly below, or open a draft for ${PROFILE.email} in your email client.`
                  : `Fill out the form below to prepare an email draft for ${PROFILE.email}, or connect a Google Form via scripts/create-contact-google-form.gs.`}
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
                    maxLength={120}
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (submitState === 'submitted') setSubmitState('idle');
                    }}
                    placeholder="Client / Recruiter / Hiring Manager"
                    className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    maxLength={160}
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (submitState === 'submitted') setSubmitState('idle');
                    }}
                    placeholder="name@company.com"
                    className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70"
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  maxLength={180}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                />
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
                  maxLength={3000}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitState === 'submitted') setSubmitState('idle');
                  }}
                  placeholder="Hi Sai Mukhesh, I'd like to discuss a freelance project / full-stack application / data engineering role..."
                  className="ai-input-shell mt-1.5 w-full border border-black/20 bg-[#F7F7FA] px-3.5 py-2.5 font-mono text-xs placeholder:opacity-50 focus:border-black focus:outline-none dark:border-[#F0F0FA]/20 dark:bg-black dark:focus:border-[#F0F0FA]"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 border border-black/30 bg-black/[0.04] px-3.5 py-2.5 font-mono text-[11px] dark:border-[#F0F0FA]/30 dark:bg-[#F0F0FA]/[0.06]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {submitState === 'submitted' && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 border border-emerald-600/40 bg-emerald-500/10 px-3.5 py-2.5 font-mono text-[11px]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    Thank you! Your inquiry has been received — Sai Mukhesh will follow up via email.
                  </span>
                </div>
              )}

              {submitState === 'fallback' && !googleFormReady && (
                <div
                  role="status"
                  className="mt-4 border border-black/20 bg-black/[0.03] px-3.5 py-2.5 font-mono text-[11px] opacity-85 dark:border-[#F0F0FA]/20 dark:bg-[#F0F0FA]/[0.04]"
                >
                  Google Form endpoint not configured yet, so your default email client was opened
                  with this draft. (Run <span className="font-semibold">scripts/create-contact-google-form.gs</span> to store directly in Google Forms.)
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="spacex-pill-btn group disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>
                    {submitState === 'submitting'
                      ? 'SENDING INQUIRY...'
                      : googleFormReady
                        ? 'SEND INQUIRY'
                        : 'SEND VIA EMAIL CLIENT'}
                  </span>
                </button>

                {googleFormReady && (
                  <button
                    type="button"
                    onClick={handleOpenEmailClient}
                    className="spacex-pill-sm py-3"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>OPEN EMAIL CLIENT</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    copyValue(
                      `To: ${PROFILE.email}\nFrom: ${senderName || 'Visitor'} (${senderEmail || 'no-reply'})\nSubject: ${subject}\n\n${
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
