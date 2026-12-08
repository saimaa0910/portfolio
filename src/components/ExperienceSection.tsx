import { Calendar, MapPin } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

export function ExperienceSection() {
  const [roleFilter, setRoleFilter] = useState<'all' | string>('all');

  const visibleExperience =
    roleFilter === 'all' ? EXPERIENCE : EXPERIENCE.filter((item) => item.id === roleFilter);

  return (
    <section id="experience" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-10 lg:flex-row lg:items-end dark:border-[#F0F0FA]/15">
          <div className="animate-rise-in">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">
              CAREER HISTORY &middot; {PROFILE.experienceYears.toUpperCase()}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
              PROFESSIONAL EXPERIENCE
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-70 sm:text-base">
              Hands-on delivery across Databricks Lakehouse engineering, Hive-to-Unity Catalog
              migrations, Snowflake/dbt analytics, and stakeholder BI dashboards.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter roles">
            <button
              type="button"
              role="tab"
              aria-selected={roleFilter === 'all'}
              onClick={() => setRoleFilter('all')}
              className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                roleFilter === 'all'
                  ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                  : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
              }`}
            >
              ALL ROLES ({EXPERIENCE.length})
            </button>
            {EXPERIENCE.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={roleFilter === role.id}
                onClick={() => setRoleFilter(role.id)}
                className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                  roleFilter === role.id
                    ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                    : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
                }`}
              >
                {role.company ? role.company : role.role}
              </button>
            ))}
          </div>
        </div>

        {/* 12-Column Precision Timeline Ledger with Vertical Rail */}
        <div className="relative mt-10 space-y-8 before:absolute before:top-4 before:bottom-4 before:left-3.5 before:hidden before:w-px before:bg-black/15 xl:pl-10 xl:before:block dark:before:bg-[#F0F0FA]/15">
          {visibleExperience.map((item, idx) => (
            <article
              key={item.id}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="animate-rise-in relative spacex-surface spacex-card-hover"
            >
              {/* Timeline Node Marker on XL screens */}
              <span
                aria-hidden="true"
                className={`absolute top-8 -left-[34px] hidden h-3 w-3 rounded-full border-2 xl:block ${
                  item.current
                    ? 'animate-status-pulse border-emerald-500 bg-emerald-500'
                    : 'border-black/40 bg-[#F7F7FA] dark:border-[#F0F0FA]/50 dark:bg-black'
                }`}
              />

              <div className="grid lg:grid-cols-12">
                {/* Left Role Metadata Column */}
                <div className="flex flex-col justify-between border-b border-black/10 p-7 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-[#F0F0FA]/10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] opacity-65">
                        ROLE {String(idx + 1).padStart(2, '0')}
                      </span>
                      {item.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-black/30 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] dark:border-[#F0F0FA]/35">
                          <span className="animate-status-pulse h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>CURRENT</span>
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.03em] sm:text-3xl">
                      {item.role}
                    </h2>

                    {item.company && (
                      <div className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] opacity-75">
                        {item.company}
                      </div>
                    )}

                    <p className="mt-4 text-xs leading-relaxed opacity-75 sm:text-sm">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-black/10 pt-4 font-mono text-xs uppercase tracking-[0.1em] opacity-70 dark:border-[#F0F0FA]/10">
                    <div className="flex items-center gap-2 font-semibold opacity-100">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.period}</span>
                    </div>
                    {item.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Deliverables Grid */}
                <div className="grid divide-y divide-black/10 md:grid-cols-2 md:divide-x md:divide-y-0 lg:col-span-8 dark:divide-[#F0F0FA]/10">
                  {item.highlights.map((highlight, hIdx) => (
                    <div
                      key={highlight.area}
                      className={`flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#F7F7FA]/80 sm:p-7 dark:hover:bg-[#0A0A0E] ${
                        hIdx >= 2 ? 'md:border-t md:border-black/10 dark:md:border-[#F0F0FA]/10' : ''
                      }`}
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
                          {String(hIdx + 1).padStart(2, '0')} // DELIVERABLE
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-[0.04em]">
                          {highlight.area}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed opacity-75 sm:text-[13px]">
                          {highlight.detail}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {highlight.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-black/15 bg-[#F4F5F8] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] opacity-85 dark:border-[#F0F0FA]/15 dark:bg-[#0B0B0E]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
