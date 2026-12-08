import { ArrowRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';
import {
  PROFILE,
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
  type TabId,
} from '../data/portfolio';

type ProjectTab = 'architecture' | 'details' | 'comparison';

function ProjectCard({
  project,
  index,
  onNavigate,
}: {
  project: ProjectCaseStudy;
  index: number;
  onNavigate: (tab: TabId, inquirySubject?: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<ProjectTab>('architecture');
  const [focusedStage, setFocusedStage] = useState<number>(0);

  const stageProgress = ((focusedStage + 1) / project.architectureStages.length) * 100;

  return (
    <article
      style={{ animationDelay: `${index * 90}ms` }}
      className="animate-rise-in spacex-surface spacex-card-hover"
    >
      <div className="border-b border-black/15 p-7 sm:p-9 dark:border-[#F0F0FA]/15">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60">
              PROJECT {String(index + 1).padStart(2, '0')} // {project.badge}
            </span>
            <span className="border border-black/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] opacity-70 dark:border-[#F0F0FA]/25">
              {project.clientDomain}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all ${
                activeTab === 'architecture'
                  ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                  : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
              }`}
            >
              ARCHITECTURE
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('details')}
              className={`rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all ${
                activeTab === 'details'
                  ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                  : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
              }`}
            >
              DELIVERABLES
            </button>
            {project.governanceComparison && (
              <button
                type="button"
                onClick={() => setActiveTab('comparison')}
                className={`rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all ${
                  activeTab === 'comparison'
                    ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                    : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
                }`}
              >
                BEFORE VS AFTER
              </button>
            )}
          </div>
        </div>

        <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-[0.03em] sm:text-4xl">
          {project.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed opacity-75 sm:text-base">
          {project.summary}
        </p>

        {/* Specification Metrics Grid */}
        <div className="mt-7 grid grid-cols-2 border border-black/15 sm:grid-cols-4 dark:border-[#F0F0FA]/15">
          {project.metrics.map((metric, mIdx) => (
            <div
              key={metric.label}
              className={`p-4 ${
                mIdx % 2 === 0 ? 'border-r border-black/15 dark:border-[#F0F0FA]/15' : ''
              } ${
                mIdx < 2 ? 'border-b border-black/15 sm:border-b-0 dark:border-[#F0F0FA]/15' : ''
              } ${
                mIdx < 3 ? 'sm:border-r sm:border-black/15 dark:sm:border-[#F0F0FA]/15' : ''
              }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                {metric.label}
              </div>
              <div className="mt-1 font-display text-xl font-bold uppercase tracking-tight">
                {metric.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-7 sm:p-9">
        <div key={activeTab} className="animate-tab-enter">
          {activeTab === 'architecture' && (
            <div>
              {/* Stage Progress Header & Animated Bar */}
              <div className="mb-5 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  <span>
                    PIPELINE FLOW // STAGE {String(focusedStage + 1).padStart(2, '0')} OF{' '}
                    {String(project.architectureStages.length).padStart(2, '0')}
                  </span>
                  <span>SELECT STAGE TO INSPECT</span>
                </div>
                <div className="h-[2px] w-full bg-black/10 dark:bg-[#F0F0FA]/10">
                  <div
                    className="h-full bg-black transition-all duration-300 dark:bg-[#F0F0FA]"
                    style={{ width: `${stageProgress}%` }}
                  />
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                {project.architectureStages.map((stage, idx) => {
                  const isFocused = focusedStage === idx;
                  return (
                    <button
                      key={stage.stage}
                      type="button"
                      onClick={() => setFocusedStage(idx)}
                      className={`flex flex-col justify-between border p-5 text-left transition-all duration-200 ${
                        isFocused
                          ? '-translate-y-0.5 border-black bg-white shadow-md dark:border-[#F0F0FA] dark:bg-[#0B0B0E]'
                          : 'border-black/12 bg-[#F4F5F8] opacity-80 hover:opacity-100 dark:border-[#F0F0FA]/12 dark:bg-[#08080B]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-65">
                            {stage.stage}
                          </span>
                          {idx < project.architectureStages.length - 1 && (
                            <ArrowRight
                              className={`hidden h-3.5 w-3.5 transition-transform duration-200 lg:block ${
                                isFocused ? 'translate-x-0.5 opacity-80' : 'opacity-35'
                              }`}
                            />
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.03em]">
                          {stage.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] opacity-65">{stage.subtitle}</p>

                        <ul className="mt-4 space-y-2">
                          {stage.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-xs leading-relaxed opacity-85"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 bg-current opacity-60" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-black/10 pt-3.5 dark:border-[#F0F0FA]/10">
                        {stage.tools.map((tool) => (
                          <span
                            key={tool}
                            className="border border-black/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] opacity-85 dark:border-[#F0F0FA]/15"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <ul className="grid gap-3 md:grid-cols-2">
              {project.bullets.map((bullet, bIdx) => (
                <li
                  key={bullet}
                  style={{ animationDelay: `${bIdx * 40}ms` }}
                  className="animate-rise-in spacex-surface-subtle flex items-start gap-3 p-4 text-sm leading-relaxed opacity-85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 opacity-75" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'comparison' && project.governanceComparison && (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="spacex-surface-subtle p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
                  LEGACY STATE
                </div>
                <h3 className="mt-1.5 font-display text-xl font-bold uppercase tracking-[0.04em]">
                  {project.governanceComparison.beforeTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {project.governanceComparison.beforeItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm opacity-75">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-current opacity-60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="spacex-surface-subtle border-black/30 p-6 dark:border-[#F0F0FA]/35">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
                  TARGET ARCHITECTURE
                </div>
                <h3 className="mt-1.5 font-display text-xl font-bold uppercase tracking-[0.04em]">
                  {project.governanceComparison.afterTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {project.governanceComparison.afterItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm opacity-90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-col justify-between gap-4 border-t border-black/15 pt-5 lg:flex-row lg:items-center dark:border-[#F0F0FA]/15">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
              STACK //
            </span>
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-black/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] opacity-80 dark:border-[#F0F0FA]/15"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spacex-pill-sm w-fit shrink-0"
              >
                <span>LIVE SITE</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spacex-pill-sm w-fit shrink-0"
              >
                <Github className="h-3 w-3" />
                <span>SOURCE REPO</span>
              </a>
            )}
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  'contact',
                  project.category === 'full-stack'
                    ? 'Full-Stack Development'
                    : 'Freelance Project Inquiry'
                )
              }
              className="spacex-pill-sm group w-fit shrink-0"
            >
              <span>DISCUSS SIMILAR ARCHITECTURE</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

type CategoryFilter = 'all' | ProjectCategory;

export function ProjectsSection({
  onNavigate,
}: {
  onNavigate: (tab: TabId, inquirySubject?: string) => void;
}) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const dataEngCount = PROJECTS.filter((p) => p.category === 'data-engineering').length;
  const fullStackCount = PROJECTS.filter((p) => p.category === 'full-stack').length;
  const visibleProjects =
    categoryFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === categoryFilter);

  const categoryTabs: { id: CategoryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'ALL', count: PROJECTS.length },
    { id: 'data-engineering', label: 'DATA ENGINEERING', count: dataEngCount },
    { id: 'full-stack', label: 'FULL-STACK & AI', count: fullStackCount },
  ];

  return (
    <section id="projects" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="animate-rise-in border-b border-black/15 pb-10 dark:border-[#F0F0FA]/15">
          <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">
            CASE STUDIES &middot; {PROJECTS.length} PRODUCTION PLATFORMS &amp; BUILDS
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
            FEATURED PLATFORMS &amp; CASE STUDIES
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-70 sm:text-base">
            Enterprise Lakehouse platforms, automated Snowflake &amp; IBM DataStage migration
            accelerators, Unity Catalog governance upgrades, and full-stack web applications.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {categoryTabs.map((tab) => {
              const isActive = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-all ${
                    isActive
                      ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                      : 'border-black/25 opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <div className="spacex-surface spacex-card-hover mt-8 flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
              OPEN SOURCE &amp; CODE
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.04em]">
              EXPLORE REPOSITORIES ON GITHUB
            </h2>
            <p className="mt-1 text-sm opacity-70">
              Public repositories, SQL/PySpark utilities, and personal builds at{' '}
              <span className="font-mono">@sai200-coder</span>.
            </p>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="spacex-pill-btn shrink-0"
          >
            <Github className="h-4 w-4" />
            <span>OPEN GITHUB</span>
          </a>
        </div>
      </div>
    </section>
  );
}
