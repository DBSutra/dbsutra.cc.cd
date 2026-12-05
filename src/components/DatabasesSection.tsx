import { useState } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { Check, Copy, Database, Lock, Terminal } from 'lucide-react';
import {
  ENGINE_CATEGORIES,
  filterDatabaseEngines,
  getDatabaseEngineById,
  type EngineCategory,
  type EngineId,
} from '../utils/databaseEngines';
import { DatabaseEngineIcon } from './DatabaseIcons';
import { SectionEyebrow, SectionShell } from './SectionShell';

interface DatabasesSectionProps {
  selectedEngineId: EngineId;
  onSelectEngineId: (id: EngineId) => void;
}

export function DatabasesSection({
  selectedEngineId,
  onSelectEngineId,
}: DatabasesSectionProps) {
  const [category, setCategory] = useState<EngineCategory>('all');
  const [copiedQuery, setCopiedQuery] = useState(false);
  const [gridRef] = useAutoAnimate<HTMLDivElement>({ duration: 220, easing: 'ease-out' });

  const visibleEngines = filterDatabaseEngines(category);
  const activeEngine = getDatabaseEngineById(selectedEngineId);

  const handleCategoryChange = (nextCategory: EngineCategory) => {
    setCategory(nextCategory);
    const nextList = filterDatabaseEngines(nextCategory);
    if (!nextList.some((item) => item.id === selectedEngineId) && nextList[0]) {
      onSelectEngineId(nextList[0].id);
    }
  };

  const handleCopyQuery = async () => {
    try {
      await navigator.clipboard.writeText(activeEngine.sampleQuery.join('\n'));
    } catch {
      // Clipboard fallback
    }
    setCopiedQuery(true);
    window.setTimeout(() => setCopiedQuery(false), 1600);
  };

  return (
    <SectionShell id="engines" rulerLabel="ENGINES">
      <SectionEyebrow
        index="01"
        label="Supported Engines"
        annotation="8 native Rust wire drivers · Zero JDBC/ODBC bridges"
      />

      <div className="px-5 py-16 sm:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2
              data-reveal
              className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.08]"
            >
              One workspace across{' '}
              <span className="text-[#5B7CFA]">relational, OLAP,</span> and in-memory stores.
            </h2>
            <p data-reveal className="max-w-md text-sm leading-relaxed text-[#9A9A9A]">
              Connect to PostgreSQL, MySQL, MongoDB, ClickHouse, SQLite, Valkey, Redis, and
              Turso over dedicated binary wire drivers—using 2–6 MB RSS per pool.
            </p>
          </div>

          {/* Sharp 0px Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.12] pt-5">
            <div
              className="inline-flex flex-wrap items-center border border-white/[0.16] bg-black"
              role="tablist"
              aria-label="Filter database engines"
            >
              {ENGINE_CATEGORIES.map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
                      selected
                        ? 'bg-white text-black font-semibold'
                        : 'bg-black text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[#737373] tabular-nums">
              Showing {visibleEngines.length} of 8 native engines
            </span>
          </div>
        </div>
      </div>

      {/* 8-Engine Flush Architectural Grid */}
      <div
        ref={gridRef}
        data-testid="database-engines-grid"
        className="grid gap-px border-t border-white/[0.14] bg-white/[0.14] sm:grid-cols-2 xl:grid-cols-4"
      >
        {visibleEngines.map((engine) => {
          const isSelected = engine.id === activeEngine.id;
          return (
            <button
              key={engine.id}
              type="button"
              onClick={() => onSelectEngineId(engine.id)}
              aria-pressed={isSelected}
              className={`group flex flex-col justify-between text-left p-6 sm:p-7 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#5B7CFA] ${
                isSelected ? 'bg-[#0b0b0e]' : 'bg-black hover:bg-[#050507]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:scale-110">
                    <DatabaseEngineIcon id={engine.id} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-[11px] text-[#737373]">{engine.categoryLabel}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
                  {engine.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#5B7CFA]">{engine.rustCrate}</p>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#9A9A9A]">
                  {engine.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.1] pt-3 font-mono text-[11px] text-[#737373]">
                <span className="truncate">{engine.wireProtocol.split(' + ')[0]}</span>
                <span className="text-[#34D399] tabular-nums shrink-0">{engine.poolMemoryMb}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Selected Engine Protocol & Query Inspector Drawer */}
      <div className="border-t border-white/[0.14] bg-[#040404] p-5 sm:p-8 lg:p-10">
        <div className="relative border border-white/[0.18] bg-black">
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

          <div className="flex">
            {/* Editorial vertical typographic spine transitioning into horizontal inspector headings */}
            <div
              aria-hidden="true"
              className="hidden md:flex w-10 shrink-0 items-center justify-center border-r border-white/[0.14] bg-[#030305] py-4"
            >
              <span className="vertical-rail-text font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A] uppercase">
                WIRE DRIVER // <span className="text-[#5B7CFA]">{activeEngine.shortName}</span>
              </span>
            </div>

            <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.14]">
              {/* Left Specs Pane */}
              <div className="p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="flex items-center justify-center shrink-0">
                      <DatabaseEngineIcon id={activeEngine.id} className="h-7 w-7" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] text-[#5B7CFA]">
                        ACTIVE DRIVER PROFILE
                      </div>
                      <h3 className="text-xl font-semibold text-white">{activeEngine.name}</h3>
                    </div>
                  </div>

                <dl className="mt-6 space-y-3 border-t border-white/[0.12] pt-5 text-xs">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[#737373] shrink-0">Wire Driver</dt>
                    <dd className="font-mono text-right text-white">{activeEngine.wireProtocol}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[#737373] shrink-0">Rust Crate</dt>
                    <dd className="font-mono text-right text-[#5B7CFA]">{activeEngine.rustCrate}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[#737373] shrink-0">Pool Memory</dt>
                    <dd className="font-mono text-right text-[#34D399] tabular-nums">
                      {activeEngine.poolMemoryMb}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[#737373] shrink-0 flex items-center gap-1.5">
                      <Lock className="h-3 w-3 text-[#737373]" aria-hidden="true" />
                      <span>Security</span>
                    </dt>
                    <dd className="font-mono text-right text-[#D4D4D4]">{activeEngine.authModes}</dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-white/[0.12] pt-4 text-xs text-[#9A9A9A]">
                <span className="font-mono text-white">Workbench capability: </span>
                {activeEngine.workbenchFeature}
              </div>
            </div>

            {/* Right Query & Stream Output Preview */}
            <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between bg-[#050505]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.12] pb-3.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-white">
                    <Database className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
                    <span>{activeEngine.sampleLabel}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyQuery}
                    className="inline-flex items-center gap-1.5 border border-white/[0.18] bg-black px-2.5 py-1 font-mono text-[11px] text-white hover:border-white/50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedQuery ? (
                      <>
                        <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                        <span className="text-[#34D399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy query</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="mt-4 overflow-x-auto border border-white/[0.12] bg-black p-4 font-mono text-xs sm:text-[12.5px] leading-[1.7] text-[#E5E5E5]">
                  <code>
                    {activeEngine.sampleQuery.map((line, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="select-none text-[#4A4A4A] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-3.5 font-mono text-xs">
                <span className="flex items-center gap-2 text-[#34D399]">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeEngine.sampleResultMeta}</span>
                </span>
                <span className="text-[#737373]">Streamed via dbsutra-gpui arena</span>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
