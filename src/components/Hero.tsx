import { ArrowRight, ChevronDown, ExternalLink, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE, type TabId } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import type { Theme } from '../hooks/useTheme';

interface HeroProps {
  onNavigate: (tab: TabId, inquirySubject?: string) => void;
  onOpenChat: () => void;
  theme: Theme;
}

const SCENES = [
  { id: 'home-hero', label: '01' },
  { id: 'home-philosophy', label: '02' },
  { id: 'home-practice', label: '03' },
  { id: 'home-cta', label: '04' },
] as const;

const PRINCIPLES = [
  {
    code: '01',
    label: 'DETERMINISTIC FLOW',
    title: 'BUILT FOR ZERO SILENT FAILURES',
    body: 'Every ingestion and transformation pipeline is designed with explicit schema expectations, automated anomaly isolation, and repeatable recovery—ensuring downstream teams always trust the numbers.',
  },
  {
    code: '02',
    label: 'CENTRALIZED GOVERNANCE',
    title: 'SECURITY & LINEAGE AT THE CORE',
    body: 'Replacing ad-hoc scripts and fragmented permissions with unified catalog boundaries, least-privilege access controls, and environment-consistent configuration.',
  },
  {
    code: '03',
    label: 'PRODUCT VELOCITY',
    title: 'FROM INFRASTRUCTURE TO INTERFACE',
    body: 'Combining production data engineering with full-stack web delivery so insights, internal tools, and customer-facing products ship as one cohesive system.',
  },
];

const PRACTICE_PILLARS = [
  {
    index: '01',
    tag: 'DATA INFRASTRUCTURE',
    title: 'LAKEHOUSE & CLOUD ETL',
    description:
      'High-throughput batch and streaming pipelines, automated quality gates, and governed data platform migrations built for enterprise reliability.',
    cta: 'EXPLORE CASE STUDIES',
    tab: 'projects' as TabId,
  },
  {
    index: '02',
    tag: 'WEB ENGINEERING',
    title: 'FULL-STACK APPLICATIONS',
    description:
      'Clean responsive interfaces, resilient backend APIs, and relational/NoSQL data layers built from blueprint to production.',
    cta: 'VIEW TECH STACK',
    tab: 'skills' as TabId,
  },
  {
    index: '03',
    tag: 'CLIENT DELIVERY',
    title: 'FREELANCE & ADVISORY',
    description:
      'Direct, milestone-driven collaboration for teams needing architecture modernization, custom web builds, or analytics delivery.',
    cta: 'START A PROJECT',
    tab: 'contact' as TabId,
    subject: 'Freelance Project Inquiry',
  },
];

export function Hero({ onNavigate, onOpenChat, theme }: HeroProps) {
  const isLight = theme === 'light';
  const [activeScene, setActiveScene] = useState<string>('home-hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [scrollY, setScrollY] = useState<number>(0);
  const [activePrinciple, setActivePrinciple] = useState<number>(0);

  const scene2Reveal = useInView(0.18);
  const scene3Reveal = useInView(0.15);
  const scene4Reveal = useInView(0.2);

  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    const altPaths = isLight
      ? [`${base}images/arch-dark.jpg`, `${base}images/arch-dark-2.jpg`]
      : [`${base}images/arch-light.jpg`, `${base}images/arch-light-2.jpg`];
    for (const src of altPaths) {
      const img = new Image();
      img.src = src;
    }
  }, [isLight]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id);
          }
        }
      },
      { threshold: 0.4 }
    );

    for (const scene of SCENES) {
      const el = document.getElementById(scene.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollY(y);
        setScrollProgress(
          docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
        );
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToScene = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentPrinciple = PRINCIPLES[activePrinciple];
  const heroParallaxY = Math.min(80, scrollY * 0.14);

  return (
    <div
      id="top"
      className="relative bg-[#F7F7FA] text-[#0A0A0D] transition-colors duration-300 dark:bg-black dark:text-[#F0F0FA]"
    >
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 z-[60] h-[2px] bg-black transition-[width] duration-150 dark:bg-[#F0F0FA]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Right-Edge Minimal Scene Rail */}
      <nav
        aria-label="Home sections"
        className="no-print fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        {SCENES.map((scene) => {
          const isCurrent = activeScene === scene.id;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => scrollToScene(scene.id)}
              aria-label={`Jump to section ${scene.label}`}
              className="group flex items-center gap-2 py-1 focus:outline-none"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.14em] transition-opacity ${
                  isCurrent ? 'font-semibold opacity-90' : 'opacity-0 group-hover:opacity-65'
                }`}
              >
                {scene.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isCurrent
                    ? 'w-6 bg-current opacity-100'
                    : 'w-3 bg-current opacity-35 group-hover:w-5 group-hover:opacity-70'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* SCENE 1: Full-Viewport Architectural Hero */}
      <section
        id="home-hero"
        className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/${isLight ? 'arch-light.jpg' : 'arch-dark.jpg'}`}
          alt={
            isLight
              ? 'Minimalist white and brushed aluminum modern architecture'
              : 'Minimalist dark matte graphite and brushed steel architectural curve'
          }
          loading="eager"
          decoding="async"
          style={{ transform: `translate3d(0, ${heroParallaxY}px, 0) scale(1.04)` }}
          className="animate-hero-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 will-change-transform"
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-t from-[#F7F7FA]/85 via-[#F7F7FA]/15 to-[#F7F7FA]/40'
              : 'bg-gradient-to-t from-black/88 via-black/25 to-black/50'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-r from-[#F7F7FA]/80 via-transparent to-transparent'
              : 'bg-gradient-to-r from-black/80 via-transparent to-transparent'
          }`}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-[11vh] sm:px-10 lg:px-14">
          <p
            style={{ animationDelay: '70ms' }}
            className="animate-rise-in text-xs font-medium uppercase tracking-[0.2em] opacity-75 sm:text-sm"
          >
            {PROFILE.name} &middot; {PROFILE.title}
          </p>

          <h1
            style={{ animationDelay: '150ms' }}
            className="animate-rise-in mt-3 max-w-3xl font-display text-4xl font-bold uppercase leading-[1.02] tracking-[0.04em] sm:text-6xl lg:text-[4.35rem]"
          >
            ENGINEERING DATA PLATFORMS AT SCALE
          </h1>

          <p
            style={{ animationDelay: '230ms' }}
            className="animate-rise-in mt-4 max-w-xl text-xs font-normal uppercase leading-relaxed tracking-[0.1em] opacity-75 sm:text-sm"
          >
            {PROFILE.homeBrief}
          </p>

          <div
            style={{ animationDelay: '320ms' }}
            className="animate-rise-in mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="spacex-pill-btn group"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="spacex-pill-sm group"
            >
              <span>VIEW RESUME</span>
              <ExternalLink className="h-3 w-3 opacity-75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => scrollToScene('home-practice')}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] opacity-70 underline-offset-4 transition-opacity hover:underline hover:opacity-100"
            >
              EXPLORE OVERVIEW
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToScene('home-philosophy')}
          aria-label="Scroll to next section"
          className="animate-float-down absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        >
          <ChevronDown className="h-6 w-6 stroke-[1.5]" />
        </button>
      </section>

      {/* SCENE 2: Full-Viewport Architectural Principles Interactive Scene */}
      <section
        id="home-philosophy"
        className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden border-t border-black/10 dark:border-[#F0F0FA]/10"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/${isLight ? 'arch-light-2.jpg' : 'arch-dark-2.jpg'}`}
          alt={
            isLight
              ? 'Minimalist sunlit concrete gallery architecture'
              : 'Dark architectural aluminum fins and geometric concrete shadows'
          }
          loading="lazy"
          decoding="async"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out ${
            scene2Reveal.inView ? 'scale-100' : 'scale-[1.06]'
          }`}
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-r from-[#F7F7FA]/90 via-[#F7F7FA]/45 to-transparent'
              : 'bg-gradient-to-r from-black/88 via-black/45 to-transparent'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-t from-[#F7F7FA]/85 via-transparent to-[#F7F7FA]/25'
              : 'bg-gradient-to-t from-black/90 via-transparent to-black/35'
          }`}
        />

        <div
          ref={scene2Reveal.ref}
          className={`relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-[10vh] sm:px-10 lg:px-14 ${
            scene2Reveal.inView ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-75 sm:text-sm">
            ENGINEERING APPROACH
          </p>

          <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold uppercase leading-[1.02] tracking-[0.04em] sm:text-5xl lg:text-6xl">
            RELIABILITY BY DESIGN
          </h2>

          {/* Interactive 3-Principle Switcher */}
          <div
            className="mt-7 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Engineering principles"
          >
            {PRINCIPLES.map((item, idx) => {
              const isSelected = activePrinciple === idx;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePrinciple(idx)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
                    isSelected
                      ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                      : 'border-black/30 bg-white/40 backdrop-blur-xs opacity-75 hover:opacity-100 dark:border-[#F0F0FA]/30 dark:bg-black/40'
                  }`}
                >
                  {item.code} // {item.label}
                </button>
              );
            })}
          </div>

          <div key={currentPrinciple.code} className="animate-tab-enter mt-5 max-w-xl">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] opacity-85">
              {currentPrinciple.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed tracking-[0.03em] opacity-80 sm:text-sm">
              {currentPrinciple.body}
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="spacex-pill-btn group"
            >
              <span>EXPLORE SKILLS</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* SCENE 3: Practice Focus Overview Band */}
      <section
        id="home-practice"
        className="relative border-t border-black/10 bg-white px-6 py-24 sm:px-10 lg:px-14 dark:border-[#F0F0FA]/10 dark:bg-[#050507]"
      >
        <div
          ref={scene3Reveal.ref}
          className={`mx-auto w-full max-w-[1400px] ${
            scene3Reveal.inView ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-8 md:flex-row md:items-end dark:border-[#F0F0FA]/15">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">
                AREAS OF FOCUS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
                HOW I DELIVER VALUE
              </h2>
            </div>
            <p className="max-w-md text-xs uppercase leading-relaxed tracking-[0.08em] opacity-65 sm:text-sm">
              THREE DISCIPLINES UNIFIED BY CLEAN ARCHITECTURE AND MEASURABLE RELIABILITY.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRACTICE_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.index}
                style={{ animationDelay: `${idx * 80}ms` }}
                className="spacex-surface-subtle spacex-card-hover flex flex-col justify-between p-8"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60 dark:border-[#F0F0FA]/10">
                    <span>{pillar.index} // {pillar.tag}</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-[0.04em]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed opacity-75">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-black/10 pt-5 dark:border-[#F0F0FA]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate(pillar.tab, pillar.subject)}
                    className="group inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-75"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 4: Closing Callout */}
      <section
        id="home-cta"
        className="relative flex min-h-[58vh] w-full flex-col justify-center overflow-hidden border-t border-black/10 bg-[#F7F7FA] px-6 py-24 sm:px-10 lg:px-14 dark:border-[#F0F0FA]/10 dark:bg-black"
      >
        <div
          ref={scene4Reveal.ref}
          className={`mx-auto w-full max-w-[1400px] ${
            scene4Reveal.inView ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-65 sm:text-sm">
            FREELANCE &amp; FULL-TIME OPPORTUNITIES
          </p>

          <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold uppercase leading-[1.02] tracking-[0.04em] sm:text-5xl lg:text-6xl">
            LET&apos;S WORK TOGETHER
          </h2>

          <p className="mt-4 max-w-lg text-xs font-normal uppercase leading-relaxed tracking-[0.1em] opacity-70 sm:text-sm">
            AVAILABLE FOR FULL-TIME ENGINEERING ROLES AS WELL AS FREELANCE DATA ENGINEERING AND
            FULL-STACK WEB DEVELOPMENT PROJECTS.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('contact', 'Freelance Project Inquiry')}
              className="spacex-pill-btn group"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onOpenChat}
              className="spacex-pill-sm py-3.5 px-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>ASK ASSISTANT</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
