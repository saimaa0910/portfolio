import { Calendar, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolio';

type TierFilter = 'All' | CertificationItem['tier'];

const TIER_FILTERS: TierFilter[] = [
  'All',
  'Professional',
  'Associate',
  'Specialization',
  'Accreditation',
];

export function CertificationsSection() {
  const [tierFilter, setTierFilter] = useState<TierFilter>('All');

  const visibleCerts =
    tierFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.tier === tierFilter);

  const verifiableCount = CERTIFICATIONS.filter((c) => Boolean(c.verifyUrl)).length;

  return (
    <section id="certifications" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-black/15 pb-10 lg:flex-row lg:items-end dark:border-[#F0F0FA]/15">
          <div className="animate-rise-in">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">
              VERIFIED CREDENTIALS &middot; {CERTIFICATIONS.length} TOTAL
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
              CERTIFICATIONS &amp; SPECIALIZATIONS
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-70 sm:text-base">
              Verified Databricks credentials spanning Apache Spark, Data Engineering, Unity Catalog
              delivery, and Lakehouse Generative AI fundamentals.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Credential tiers">
            {TIER_FILTERS.map((tier) => (
              <button
                key={tier}
                type="button"
                role="tab"
                aria-selected={tierFilter === tier}
                onClick={() => setTierFilter(tier)}
                className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                  tierFilter === tier
                    ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                    : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Bar */}
        <div className="animate-rise-in mt-8 grid grid-cols-1 border border-black/15 bg-white sm:grid-cols-3 dark:border-[#F0F0FA]/15 dark:bg-[#050507]">
          <div className="border-b border-black/15 p-5 sm:border-r sm:border-b-0 dark:border-[#F0F0FA]/15">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
              ISSUER
            </div>
            <div className="mt-1 font-display text-2xl font-bold uppercase">DATABRICKS</div>
          </div>
          <div className="border-b border-black/15 p-5 sm:border-r sm:border-b-0 dark:border-[#F0F0FA]/15">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
              TOTAL CREDENTIALS
            </div>
            <div className="mt-1 font-display text-2xl font-bold uppercase">
              {String(CERTIFICATIONS.length).padStart(2, '0')} ACTIVE
            </div>
          </div>
          <div className="p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
              ONLINE VERIFICATION
            </div>
            <div className="mt-1 font-display text-2xl font-bold uppercase">
              {String(verifiableCount).padStart(2, '0')} DIRECT LINKS
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => (
            <article
              key={cert.id}
              style={{ animationDelay: `${idx * 65}ms` }}
              className="animate-rise-in spacex-surface spacex-card-hover flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[11px] uppercase tracking-[0.16em] opacity-65 dark:border-[#F0F0FA]/10">
                  <span>{String(idx + 1).padStart(2, '0')} // {cert.tier}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>VERIFIED</span>
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold uppercase leading-snug tracking-[0.03em]">
                  {cert.name}
                </h2>

                <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] opacity-65">
                  {cert.issuer}
                </div>

                <p className="mt-3 text-xs leading-relaxed opacity-75 sm:text-[13px]">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-black/10 pt-4 dark:border-[#F0F0FA]/10">
                {(cert.credentialId || cert.issued) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] opacity-75">
                    {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                    {cert.issued && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {cert.issued}
                        {cert.expires ? ` – ${cert.expires}` : ''}
                      </span>
                    )}
                  </div>
                )}

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spacex-pill-sm group w-full"
                  >
                    <span>VERIFY CREDENTIAL</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
