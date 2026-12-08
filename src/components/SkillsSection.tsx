import {
  ArrowRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  LayoutGrid,
  List,
  Search,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { SKILL_GROUPS, type SkillGroup, type TabId } from '../data/portfolio';

interface SkillsSectionProps {
  onNavigate: (tab: TabId, inquirySubject?: string) => void;
}

type ViewMode = 'ledger' | 'grid';

const GROUP_ICONS: Record<string, typeof Database> = {
  'big-data': Database,
  'full-stack': Globe,
  programming: Code2,
  'cloud-warehousing': Cloud,
  concepts: ShieldCheck,
  'devops-bi': Workflow,
};

function SkillSpecRow({
  group,
  index,
  selectedTool,
  onSelectTool,
  onNavigate,
}: {
  group: SkillGroup;
  index: number;
  selectedTool: { groupId: string; tool: string; layerLabel: string } | null;
  onSelectTool: (info: { groupId: string; tool: string; layerLabel: string } | null) => void;
  onNavigate: (tab: TabId, inquirySubject?: string) => void;
}) {
  const Icon = GROUP_ICONS[group.id] ?? Cpu;
  const activeInGroup = selectedTool?.groupId === group.id ? selectedTool : null;

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-rise-in spacex-surface spacex-card-hover"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left Specification Header Column */}
        <div className="flex flex-col justify-between border-b border-black/10 p-7 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-[#F0F0FA]/10">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60">
                0{index + 1} // DISCIPLINE
              </span>
              <Icon className="h-4 w-4 opacity-60" />
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.03em] sm:text-3xl">
              {group.category}
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed opacity-70 sm:text-sm">
              {group.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] opacity-60 dark:border-[#F0F0FA]/10">
            <span>TECHNOLOGIES</span>
            <span>{String(group.items.length).padStart(2, '0')} ITEMS</span>
          </div>
        </div>

        {/* Right Structured Sub-Layers & Interactive Tool Cells */}
        <div className="divide-y divide-black/10 lg:col-span-8 dark:divide-[#F0F0FA]/10">
          {group.layers.map((layer) => (
            <div key={layer.label} className="p-6 sm:px-8 sm:py-6">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">
                {layer.label}
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4">
                {layer.tools.map((tool) => {
                  const isSelected = activeInGroup?.tool === tool;
                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={() =>
                        onSelectTool(
                          isSelected ? null : { groupId: group.id, tool, layerLabel: layer.label }
                        )
                      }
                      className={`flex items-center justify-between border px-3.5 py-2.5 text-left font-mono text-xs font-medium tracking-[0.02em] transition-all duration-200 ${
                        isSelected
                          ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                          : 'border-black/12 bg-[#F4F5F8] hover:-translate-y-0.5 hover:border-black/40 hover:bg-black hover:text-white dark:border-[#F0F0FA]/12 dark:bg-[#0B0B0E] dark:hover:border-[#F0F0FA]/45 dark:hover:bg-[#F0F0FA] dark:hover:text-black'
                      }`}
                    >
                      <span className="truncate">{tool}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Interactive Tool Context Bar */}
          {activeInGroup && (
            <div className="animate-msg-enter flex flex-col justify-between gap-3 bg-[#F4F5F8] px-6 py-4 sm:flex-row sm:items-center sm:px-8 dark:bg-[#0B0B0E]">
              <div className="font-mono text-xs">
                <span className="font-semibold uppercase tracking-[0.1em]">
                  {activeInGroup.tool}
                </span>
                <span className="mx-2 opacity-40">/</span>
                <span className="opacity-70">
                  {group.category} &middot; {activeInGroup.layerLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      group.id === 'full-stack' ? 'contact' : 'projects',
                      group.id === 'full-stack' ? 'Full-Stack Development' : undefined
                    )
                  }
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] underline underline-offset-4 hover:opacity-75"
                >
                  <span>
                    {group.id === 'full-stack' ? 'BOOK FULL-STACK PROJECT' : 'SEE IN CASE STUDIES'}
                  </span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function SkillCompactCard({ group, index }: { group: SkillGroup; index: number }) {
  const Icon = GROUP_ICONS[group.id] ?? Cpu;

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-rise-in spacex-surface spacex-card-hover flex flex-col justify-between p-7"
    >
      <div>
        <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-[#F0F0FA]/10">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] opacity-65">
            0{index + 1} // {group.shortLabel}
          </span>
          <Icon className="h-4 w-4 opacity-60" />
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.04em]">
          {group.category}
        </h2>
        <p className="mt-2 text-xs leading-relaxed opacity-70 sm:text-sm">{group.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {group.items.map((item) => (
            <span
              key={item}
              className="border border-black/15 bg-[#F4F5F8] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.05em] dark:border-[#F0F0FA]/15 dark:bg-[#0B0B0E]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function SkillsSection({ onNavigate }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('ledger');
  const [selectedTool, setSelectedTool] = useState<{
    groupId: string;
    tool: string;
    layerLabel: string;
  } | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    const byCategory =
      selectedCategory === 'all'
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((group) => group.id === selectedCategory);

    if (!normalizedQuery) return byCategory;

    return byCategory
      .map((group) => {
        const filteredLayers = group.layers
          .map((layer) => ({
            ...layer,
            tools: layer.tools.filter(
              (tool) =>
                tool.toLowerCase().includes(normalizedQuery) ||
                layer.label.toLowerCase().includes(normalizedQuery)
            ),
          }))
          .filter((layer) => layer.tools.length > 0);

        const directItemMatches = group.items.filter((item) =>
          item.toLowerCase().includes(normalizedQuery)
        );
        const layerToolMatches = filteredLayers.flatMap((layer) => layer.tools);
        const filteredItems = Array.from(new Set([...directItemMatches, ...layerToolMatches]));

        const categoryMatches =
          group.category.toLowerCase().includes(normalizedQuery) ||
          group.description.toLowerCase().includes(normalizedQuery);

        if (categoryMatches) return group;
        if (filteredLayers.length === 0 && filteredItems.length === 0) return null;

        return {
          ...group,
          items: filteredItems,
          layers: filteredLayers.length > 0 ? filteredLayers : group.layers,
        };
      })
      .filter((g): g is SkillGroup => g !== null);
  }, [selectedCategory, normalizedQuery]);

  const totalUniqueTechnologies = useMemo(() => {
    return new Set(SKILL_GROUPS.flatMap((g) => g.items)).size;
  }, []);

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-black/15 pb-10 lg:flex-row lg:items-end dark:border-[#F0F0FA]/15">
          <div className="animate-rise-in">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">
              TECHNICAL STACK &middot; {totalUniqueTechnologies} TECHNOLOGIES
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
              DATA &amp; FULL-STACK CAPABILITIES
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-70 sm:text-base">
              End-to-end engineering across distributed Spark data platforms, cloud warehouses,
              Unity Catalog governance, BI delivery, and modern full-stack web development.
            </p>
          </div>

          {/* Search & View Switcher */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="w-full sm:w-64">
              <label htmlFor="skill-search" className="sr-only">
                Search technical skills
              </label>
              <div className="ai-input-shell relative flex items-center rounded-full border border-black/25 bg-white dark:border-[#F0F0FA]/30 dark:bg-[#050507]">
                <Search className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 opacity-55" />
                <input
                  id="skill-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedTool(null);
                  }}
                  placeholder="SEARCH STACK..."
                  className="w-full rounded-full bg-transparent py-2.5 pr-9 pl-9 font-mono text-[11px] uppercase tracking-[0.08em] placeholder:opacity-50 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 opacity-60 hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Layout Mode Toggle */}
            <div
              className="inline-flex rounded-full border border-black/25 p-1 dark:border-[#F0F0FA]/30"
              role="group"
              aria-label="Layout mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('ledger')}
                aria-label="Detailed ledger view"
                title="Detailed ledger view"
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'ledger'
                    ? 'bg-black text-white dark:bg-[#F0F0FA] dark:text-black'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Compact grid view"
                title="Compact grid view"
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-black text-white dark:bg-[#F0F0FA] dark:text-black'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => {
              setSelectedCategory('all');
              setSelectedTool(null);
            }}
            className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
              selectedCategory === 'all'
                ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                : 'border-black/25 bg-transparent opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
            }`}
          >
            ALL STACK ({SKILL_GROUPS.length})
          </button>
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === group.id}
              onClick={() => {
                setSelectedCategory(group.id);
                setSelectedTool(null);
              }}
              className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                selectedCategory === group.id
                  ? 'border-black bg-black text-white dark:border-[#F0F0FA] dark:bg-[#F0F0FA] dark:text-black'
                  : 'border-black/25 bg-transparent opacity-70 hover:opacity-100 dark:border-[#F0F0FA]/30'
              }`}
            >
              {group.shortLabel} ({group.items.length})
            </button>
          ))}
        </div>

        {/* Core Dual-Track Summary Banner */}
        {selectedCategory === 'all' && !normalizedQuery && (
          <div className="animate-rise-in mt-8 grid border border-black/15 bg-white md:grid-cols-2 dark:border-[#F0F0FA]/15 dark:bg-[#050507]">
            <button
              type="button"
              onClick={() => setSelectedCategory('big-data')}
              className="group border-b border-black/15 p-7 text-left transition-all duration-300 hover:bg-black hover:text-white md:border-r md:border-b-0 dark:border-[#F0F0FA]/15 dark:hover:bg-[#F0F0FA] dark:hover:text-black"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">
                <span>CORE TRACK 01</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  EXPLORE &rarr;
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.04em] sm:text-3xl">
                DATA ENGINEERING &amp; LAKEHOUSE
              </h2>
              <p className="mt-2 font-mono text-xs opacity-75">
                Databricks &middot; PySpark &middot; Delta Lake &middot; Unity Catalog &middot; Snowflake &middot; AWS &middot; Power BI
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedCategory('full-stack')}
              className="group p-7 text-left transition-all duration-300 hover:bg-black hover:text-white dark:hover:bg-[#F0F0FA] dark:hover:text-black"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">
                <span>CORE TRACK 02</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  EXPLORE &rarr;
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.04em] sm:text-3xl">
                FULL-STACK WEB DEVELOPMENT
              </h2>
              <p className="mt-2 font-mono text-xs opacity-75">
                React &middot; Next.js &middot; TypeScript &middot; Node.js &middot; FastAPI &middot; Spring Boot &middot; PostgreSQL &middot; Docker
              </p>
            </button>
          </div>
        )}

        {/* Skills Content */}
        {visibleGroups.length > 0 ? (
          viewMode === 'ledger' ? (
            <div className="mt-8 space-y-6">
              {visibleGroups.map((group, idx) => (
                <SkillSpecRow
                  key={group.id}
                  group={group}
                  index={idx}
                  selectedTool={selectedTool}
                  onSelectTool={setSelectedTool}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleGroups.map((group, idx) => (
                <SkillCompactCard key={group.id} group={group} index={idx} />
              ))}
            </div>
          )
        ) : (
          <div className="spacex-surface mt-8 p-12 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-70">
              NO TECHNOLOGIES MATCHED &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedTool(null);
              }}
              className="spacex-pill-sm mt-5"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
