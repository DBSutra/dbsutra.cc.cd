import { useState } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { SectionEyebrow, SectionShell } from './SectionShell';

type BenchmarkId = 'startup' | 'memory' | 'scroll' | 'latency';

interface BenchmarkEntry {
  runtime: string;
  value: number;
  unit: string;
  barPercent: number;
  note: string;
  highlight: boolean;
}

interface BenchmarkSuite {
  id: BenchmarkId;
  label: string;
  headline: string;
  methodology: string;
  entries: BenchmarkEntry[];
}

const BENCHMARK_SUITES: BenchmarkSuite[] = [
  {
    id: 'memory',
    label: 'Idle RAM (4 DBs)',
    headline: '42 MB resident RAM across active Postgres, ClickHouse, Redis & SQLite panes.',
    methodology:
      'Physical RSS measured 60 seconds after opening 4 encrypted DB pools · Lower is better.',
    entries: [
      {
        runtime: 'DBSutra DB (Rust + GPUI)',
        value: 42,
        unit: 'MB',
        barPercent: 5,
        note: 'Single native binary with shared glyph atlas & wire buffers',
        highlight: true,
      },
      {
        runtime: 'Electron SQL Client',
        value: 490,
        unit: 'MB',
        barPercent: 53,
        note: 'Chromium multi-process + Node query worker helpers',
        highlight: false,
      },
      {
        runtime: 'JVM / Eclipse DB IDE',
        value: 920,
        unit: 'MB',
        barPercent: 100,
        note: 'JVM heap + JDBC driver reflection + Swing/AWT caches',
        highlight: false,
      },
    ],
  },
  {
    id: 'startup',
    label: 'Cold Launch',
    headline: '38 ms from launch to live SQL prompt with keychain unlock.',
    methodology: 'Median of 30 cold starts with warm OS page cache · Lower is better.',
    entries: [
      {
        runtime: 'DBSutra DB (Rust + GPUI)',
        value: 38,
        unit: 'ms',
        barPercent: 6,
        note: 'Direct Metal / Vulkan surface presentation',
        highlight: true,
      },
      {
        runtime: 'Electron SQL Client',
        value: 390,
        unit: 'ms',
        barPercent: 56,
        note: 'Chromium GPU init + JS plugin hydration',
        highlight: false,
      },
      {
        runtime: 'JVM / Eclipse DB IDE',
        value: 690,
        unit: 'ms',
        barPercent: 100,
        note: 'JVM classloading + OSGi bundle activation',
        highlight: false,
      },
    ],
  },
  {
    id: 'scroll',
    label: '1M-Row Grid Scroll',
    headline: '120 fps virtualized table scrolling over 1,000,000 Postgres rows.',
    methodology:
      'Trackpad inertia scroll across 24-column Postgres tuples & JSONB cells · Higher is better.',
    entries: [
      {
        runtime: 'DBSutra DB (Rust + GPUI)',
        value: 120,
        unit: 'fps',
        barPercent: 100,
        note: 'Zero dropped frames at 4K HiDPI scale',
        highlight: true,
      },
      {
        runtime: 'Electron SQL Client',
        value: 54,
        unit: 'fps',
        barPercent: 45,
        note: 'Virtual DOM cell recycling + GC pauses',
        highlight: false,
      },
      {
        runtime: 'JVM / Eclipse DB IDE',
        value: 61,
        unit: 'fps',
        barPercent: 51,
        note: 'Swing table repaint stalls on JSONB columns',
        highlight: false,
      },
    ],
  },
  {
    id: 'latency',
    label: 'ClickHouse Scan',
    headline: '18.4M rows/s binary Native block decode straight to columnar grid.',
    methodology:
      'End-to-end LZ4 Native TCP decode to first painted interactive table · Lower is better.',
    entries: [
      {
        runtime: 'DBSutra DB (Rust + GPUI)',
        value: 14,
        unit: 'ms',
        barPercent: 12,
        note: 'Zero-copy SIMD columnar decode in dbsutra-olap',
        highlight: true,
      },
      {
        runtime: 'Electron SQL Client',
        value: 84,
        unit: 'ms',
        barPercent: 72,
        note: 'HTTP JSONEachRow string parse in JS main thread',
        highlight: false,
      },
      {
        runtime: 'JVM / Eclipse DB IDE',
        value: 116,
        unit: 'ms',
        barPercent: 100,
        note: 'JDBC boxed object allocation per cell',
        highlight: false,
      },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Replacing DBeaver and separate Redis GUIs with DBSutra dropped workstation RAM from 1.2 GB to 44 MB and finally lets our SREs inspect ClickHouse spans without fan spin.',
    author: 'Henrik Lindholm',
    role: 'Principal Database Reliability Engineer',
    org: 'Nordic Telemetry Systems',
  },
  {
    quote:
      'The read-only production frame lock, OS Keychain SSH bastions, and Vim table motions turned DBSutra into our default client across Postgres, Valkey, and Turso.',
    author: 'Maya Takahashi',
    role: 'Staff Storage Architect',
    org: 'Helios Instruments',
  },
];

export function BenchmarksSection() {
  const [activeSuiteId, setActiveSuiteId] = useState<BenchmarkId>('memory');
  const [listRef] = useAutoAnimate<HTMLDivElement>({ duration: 220, easing: 'ease-out' });

  const suite = BENCHMARK_SUITES.find((s) => s.id === activeSuiteId) || BENCHMARK_SUITES[0];

  return (
    <SectionShell id="benchmarks" rulerLabel="METRICS">
      <SectionEyebrow
        index="07"
        label="Verified Telemetry"
        annotation="DBSutra vs Electron & JVM clients · Median of 30 runs"
      />

      <div className="px-5 py-20 sm:px-6 md:py-24 lg:px-10">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              data-reveal
              className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
            >
              Measured on real production workloads.
            </h2>
          </div>

          {/* Sharp 0px workload filter bar */}
          <div className="max-w-full overflow-x-auto">
            <div
              className="inline-flex items-center border border-white/[0.16] bg-black"
              role="tablist"
              aria-label="Benchmark workloads"
            >
              {BENCHMARK_SUITES.map((item) => {
                const selected = item.id === activeSuiteId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSuiteId(item.id)}
                    className={`px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
                      selected
                        ? 'bg-white text-black font-semibold'
                        : 'bg-black text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sharp 0px Monochrome Benchmark Panel */}
        <div className="relative border border-white/[0.16] bg-[#050505] p-7 sm:p-9 lg:p-10">
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

          <div className="flex flex-col gap-2 border-b border-white/[0.12] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {suite.headline}
              </h3>
              <p className="mt-1.5 text-sm text-[#8A8A8A]">{suite.methodology}</p>
            </div>
            <div className="font-mono text-xs text-[#737373]">
              M3 Pro · Ubuntu 24.04 Wayland · Win 11 24H2
            </div>
          </div>

          <div ref={listRef} className="mt-9 space-y-8">
            {suite.entries.map((entry) => (
              <div key={`${suite.id}-${entry.runtime}`} className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span
                      className={`font-mono text-sm font-semibold ${
                        entry.highlight ? 'text-white' : 'text-[#8E8E8E]'
                      }`}
                    >
                      {entry.runtime}
                    </span>
                    <span className="text-xs text-[#6E6E6E]">{entry.note}</span>
                  </div>
                  <span
                    className={`font-mono text-base font-semibold tabular-nums ${
                      entry.highlight ? 'text-[#34D399]' : 'text-[#8A8A8A]'
                    }`}
                  >
                    {entry.value} {entry.unit}
                  </span>
                </div>

                {/* Sharp 0px bar meter */}
                <div className="h-2 w-full bg-white/[0.08]">
                  <div
                    className={`h-full transition-all duration-300 ${
                      entry.highlight ? 'bg-white' : 'bg-[#3A3A3A]'
                    }`}
                    style={{ width: `${entry.barPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Flush 2-column engineering quotes with shared 1px hairline divider */}
        <div className="grid grid-cols-1 border-x border-b border-white/[0.16] divide-y md:divide-y-0 md:divide-x divide-white/[0.16] md:grid-cols-2 bg-black">
          {TESTIMONIALS.map((item) => (
            <figure key={item.author} className="p-7 sm:p-8">
              <blockquote className="text-sm leading-relaxed text-[#D4D4D4] sm:text-[15px]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-[#7A7A7A]">
                <span className="font-semibold text-white">{item.author}</span>
                <span aria-hidden="true">/</span>
                <span>{item.role}</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#5B7CFA]">{item.org}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
