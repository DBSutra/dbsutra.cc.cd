import { ArrowDownToLine, FileCode2, LockOpen, ShieldCheck } from 'lucide-react';
import { SectionEyebrow, SectionShell } from './SectionShell';

const OWNERSHIP_PILLARS = [
  {
    index: 'A',
    title: 'Inspectable source',
    body: 'Every workspace pane, GPU shader pass, and platform backend lives in one readable Rust repository licensed under Apache-2.0.',
    icon: FileCode2,
    iconAccent: 'text-[#5B7CFA]',
  },
  {
    index: 'B',
    title: 'Yours with zero rent',
    body: 'Compiled static desktop binaries run completely offline with zero account walls, zero cloud round-trips, and zero forced auto-updaters.',
    icon: LockOpen,
    iconAccent: 'text-white',
  },
  {
    index: 'C',
    title: 'Zero background telemetry',
    body: 'No bundled analytics beacons, no hidden Electron crash reporters, and deterministic reproducible builds verifiable against published SHA-256 sums.',
    icon: ShieldCheck,
    iconAccent: 'text-[#34D399]',
  },
];

interface OwnershipSectionProps {
  onJumpToDownload: () => void;
}

export function OwnershipSection({ onJumpToDownload }: OwnershipSectionProps) {
  return (
    <SectionShell id="ownership" rulerLabel="OWNERSHIP">
      <SectionEyebrow
        index="06"
        label="Ownership"
        annotation="Apache-2.0 & MIT · Local credential sovereignity"
      />

      <div className="px-5 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              data-reveal
              className="max-w-3xl font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl"
            >
              Your credentials belong on{' '}
              <span className="italic font-normal text-[#5B7CFA]">your machine,</span> never a
              SaaS proxy.
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#9A9A9A]"
            >
              Zero forced cloud sync, zero telemetry beacons, and zero seat subscriptions. Customize
              every shortcut, layout grid, and security rule offline.
            </p>
          </div>

          <div data-reveal className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpToDownload}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-none bg-white px-5 py-2.5 font-mono text-xs font-semibold text-black hover:bg-[#E5E5E5] active:scale-[0.985] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowDownToLine className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
              <span>Download binary</span>
            </button>
            <a
              href="/release-manifest.json"
              className="inline-flex min-h-[44px] items-center rounded-none border border-white/[0.2] bg-black px-5 py-2.5 font-mono text-xs font-medium text-white hover:border-white transition-colors whitespace-nowrap shrink-0"
            >
              Inspect manifest JSON
            </a>
          </div>
        </div>
      </div>

      <div
        data-reveal-group
        className="grid gap-px border-t border-white/[0.14] bg-white/[0.14] md:grid-cols-3"
      >
        {OWNERSHIP_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.index}
              data-reveal
              className="group bg-black p-7 sm:p-9 transition-colors hover:bg-[#050505]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="hud-label text-[#737373]">{pillar.index}</span>
                <Icon
                  className={`h-4 w-4 transition-transform duration-150 group-hover:scale-110 ${pillar.iconAccent}`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9A9A9A]">{pillar.body}</p>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
