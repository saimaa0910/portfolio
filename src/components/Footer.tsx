import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="no-print border-t border-black/10 bg-[#F7F7FA] pt-8 pb-24 text-[#0A0A0D] transition-colors md:py-8 md:pr-44 dark:border-[#F0F0FA]/10 dark:bg-black dark:text-[#F0F0FA]">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-medium uppercase tracking-[0.14em] opacity-70 sm:justify-start">
          <span>{PROFILE.name} &copy; 2026</span>
          <span>DATA ENGINEER &amp; FULL-STACK DEVELOPER</span>
          <span>FREELANCE AVAILABLE</span>
          <span>{PROFILE.location}</span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70 transition-opacity hover:opacity-100"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </footer>
  );
}
