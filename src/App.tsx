import { Check } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { NAV_TABS, PROFILE, type TabId } from './data/portfolio';
import { useTheme } from './hooks/useTheme';

const VALID_TABS = new Set<TabId>(NAV_TABS.map((t) => t.id));

function getTabFromHash(): TabId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '') as TabId;
  return VALID_TABS.has(raw) ? raw : 'home';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabId>(getTabFromHash);
  const [chatOpen, setChatOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string>('Freelance Project Inquiry');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(getTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const tabMeta = NAV_TABS.find((t) => t.id === activeTab);
    if (activeTab === 'home' || !tabMeta) {
      document.title = `${PROFILE.name.toUpperCase()} — DATA ENGINEER & FULL-STACK DEVELOPER`;
    } else {
      document.title = `${tabMeta.label.toUpperCase()} — ${PROFILE.name.toUpperCase()}`;
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSelectTab = useCallback((tab: TabId, nextInquirySubject?: string) => {
    if (nextInquirySubject) {
      setInquirySubject(nextInquirySubject);
    }
    setActiveTab(tab);
    const targetHash = tab === 'home' ? '' : `#${tab}`;
    if (window.location.hash !== targetHash) {
      if (targetHash) {
        window.history.pushState(null, '', targetHash);
      } else {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
    }
    window.scrollTo(0, 0);
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const handleCopyToast = useCallback(
    async (value: string, label: string): Promise<boolean> => {
      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error('Clipboard API unavailable');
        }
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied to clipboard`);
        return true;
      } catch {
        showToast('Clipboard unavailable — please copy manually');
        return false;
      }
    },
    [showToast]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7FA] text-[#0A0A0D] dark:bg-black dark:text-[#F0F0FA]">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <main className="flex-1">
        <div key={activeTab} className="animate-tab-enter">
          {activeTab === 'home' && (
            <Hero
              onNavigate={handleSelectTab}
              onOpenChat={() => setChatOpen(true)}
              theme={theme}
            />
          )}
          {activeTab === 'skills' && <SkillsSection onNavigate={handleSelectTab} />}
          {activeTab === 'experience' && <ExperienceSection />}
          {activeTab === 'projects' && <ProjectsSection onNavigate={handleSelectTab} />}
          {activeTab === 'certifications' && <CertificationsSection />}
          {activeTab === 'contact' && (
            <ContactSection
              initialSubject={inquirySubject}
              onCopyToast={handleCopyToast}
            />
          )}
        </div>
      </main>

      <Footer />

      <PortfolioChatbot
        open={chatOpen}
        onOpenChange={setChatOpen}
        onNavigate={handleSelectTab}
        onCopyToast={handleCopyToast}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-6 bottom-20 z-[110] inline-flex items-center gap-2 border border-black/25 bg-black px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white shadow-xl dark:border-[#F0F0FA]/30 dark:bg-[#F0F0FA] dark:text-black"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
