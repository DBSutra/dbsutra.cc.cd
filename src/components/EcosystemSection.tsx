import { useState } from 'react';
import {
  ArrowRight,
  Box,
  Check,
  Copy,
  Cpu,
  Layers,
  Monitor,
  Network,
  Sparkles,
  Terminal,
  Type,
} from 'lucide-react';
import { SectionEyebrow, SectionShell } from './SectionShell';

interface CrateSpec {
  id: string;
  index: string;
  name: string;
  role: string;
  summary: string;
  gpuPass: string;
  sizeKb: string;
  cargoLine: string;
  accent: string;
  icon: typeof Box;
}

const CAPABILITY_ITEMS = [
  'PostgreSQL Native v3 COPY',
  'ClickHouse Columnar Blocks',
  'Valkey & Redis RESP3',
  'MySQL 8 Binary Protocol',
  'MongoDB Zero-Copy BSON',
  'Turso & libSQL Hrana v3',
  'SQLite AES-256 SQLCipher',
  'Ed25519 SSH Bastions',
  'OS Keychain Credential Vault',
  '120Hz Virtualized Grid',
];

const CORE_CRATES: CrateSpec[] = [
  {
    id: 'dbsutra-pg',
    index: '01',
    name: 'dbsutra-pg',
    role: 'PostgreSQL & MySQL Wire Core',
    summary:
      'Asynchronous binary wire decoders supporting pipelined prepared queries, LISTEN/NOTIFY, and zero-copy COPY streams.',
    gpuPass: 'Wire Stream',
    sizeKb: '196 KB',
    cargoLine: 'dbsutra-pg = "0.1.0-beta.1"',
    accent: 'text-[#5B7CFA]',
    icon: Layers,
  },
  {
    id: 'dbsutra-olap',
    index: '02',
    name: 'dbsutra-olap',
    role: 'ClickHouse & Parquet Columnar Engine',
    summary:
      'Decodes LZ4-compressed ClickHouse Native blocks directly into columnar SIMD slices for sub-2ms sorting and filtering.',
    gpuPass: 'SIMD Scan',
    sizeKb: '142 KB',
    cargoLine: 'dbsutra-olap = "0.1.0-beta.1"',
    accent: 'text-[#FBBF24]',
    icon: Sparkles,
  },
  {
    id: 'dbsutra-kv',
    index: '03',
    name: 'dbsutra-kv',
    role: 'Valkey, Redis & MongoDB Codec',
    summary:
      'Cluster-slot aware RESP3 multiplexer paired with lazy BSON tree paging so huge documents never block the UI thread.',
    gpuPass: 'Mux Socket',
    sizeKb: '118 KB',
    cargoLine: 'dbsutra-kv = "0.1.0-beta.1"',
    accent: 'text-[#34D399]',
    icon: Network,
  },
  {
    id: 'dbsutra-edge',
    index: '04',
    name: 'dbsutra-edge',
    role: 'SQLite, SQLCipher & Turso libSQL',
    summary:
      'Memory-mapped WAL file inspector alongside Hrana WebSocket drivers and embedded replica frame synchronization.',
    gpuPass: 'Mmap + Hrana',
    sizeKb: '88 KB',
    cargoLine: 'dbsutra-edge = "0.1.0-beta.1"',
    accent: 'text-white',
    icon: Box,
  },
  {
    id: 'dbsutra-vault',
    index: '05',
    name: 'dbsutra-vault',
    role: 'Keychain, mTLS & SSH Bastion Host',
    summary:
      'Holds all credentials in OS keychains, terminates multi-hop SSH bastions in memory, and enforces read-only guards.',
    gpuPass: 'TLS 1.3 Vault',
    sizeKb: '74 KB',
    cargoLine: 'dbsutra-vault = "0.1.0-beta.1"',
    accent: 'text-[#34D399]',
    icon: Monitor,
  },
  {
    id: 'dbsutra-gpui',
    index: '06',
    name: 'dbsutra-gpui',
    role: '120Hz Virtualized Grid & Shader UI',
    summary:
      'Renders millions of database cells, nested JSON diffs, and EXPLAIN DAGs via batched WGSL shaders using ~42 MB RAM.',
    gpuPass: 'Fragment SDF',
    sizeKb: '184 KB',
    cargoLine: 'dbsutra-gpui = "0.1.0-beta.1"',
    accent: 'text-[#5B7CFA]',
    icon: Type,
  },
  {
    id: 'dbsutra-cli',
    index: '07',
    name: 'dbsutra-cli',
    role: 'Custom Keymaps, Plugins & CLI',
    summary:
      'Headless profile switcher, custom TOML theme loader, and terminal socket opener connecting scripts to native panes.',
    gpuPass: 'TOML + IPC',
    sizeKb: '43 KB',
    cargoLine: 'dbsutra-cli = "0.1.0-beta.1"',
    accent: 'text-white',
    icon: Cpu,
  },
];

interface EcosystemSectionProps {
  onJumpToDownload: () => void;
}

export function EcosystemSection({ onJumpToDownload }: EcosystemSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(CORE_CRATES[0].id);
  const [copiedCargo, setCopiedCargo] = useState(false);

  const selectedCrate = CORE_CRATES.find((c) => c.id === selectedId) || CORE_CRATES[0];

  const handleCopyCargo = async () => {
    try {
      await navigator.clipboard.writeText(selectedCrate.cargoLine);
    } catch {
      // Clipboard fallback
    }
    setCopiedCargo(true);
    window.setTimeout(() => setCopiedCargo(false), 1600);
  };

  return (
    <SectionShell id="crates" rulerLabel="CRATES">
      <SectionEyebrow
        index="05"
        label="Open-Source Crates"
        annotation="7 modular DB & UI crates · Zero JVM or JS bridge"
      />

      {/* Seamless ArtCraft-style Mono Capability Marquee */}
      <div className="border-b border-white/[0.14] bg-[#040404] py-3.5">
        <div className="marquee" aria-label="Supported native subsystems">
          {[0, 1].map((dup) => (
            <div key={dup} aria-hidden={dup === 1} className="marquee-track items-center gap-6 px-3">
              {CAPABILITY_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="hud-label flex items-center gap-6 text-[#8A8A8A] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="text-white/25" aria-hidden="true">
                    /
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Header */}
      <div className="px-5 py-16 sm:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              data-reveal
              className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
            >
              Seven audited crates.{' '}
              <span className="italic font-normal text-[#5B7CFA]">Every protocol</span> compiled native.
            </h2>
            <p data-reveal className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#9A9A9A]">
              Every subsystem of DBSutra is published as an independent, strictly audited Rust
              crate. Inspect any module below to copy its Cargo dependency line or verify its GPU
              pipeline role.
            </p>
          </div>

          {/* Interactive Selected Crate Cargo Inspector Bar */}
          <div
            data-reveal
            className="flex flex-col sm:flex-row sm:items-center gap-3 border border-white/[0.16] bg-[#050505] p-3 sm:px-4"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <Terminal className="h-3.5 w-3.5 text-[#34D399] shrink-0" aria-hidden="true" />
              <code
                data-testid="selected-crate-cargo"
                className="font-mono text-xs text-white whitespace-nowrap overflow-x-auto"
              >
                {selectedCrate.cargoLine}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyCargo}
              className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-none border border-white/[0.18] bg-black px-3 py-1 font-mono text-[11px] font-medium text-white hover:border-white/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedCargo ? (
                <>
                  <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                  <span className="text-[#34D399]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy Cargo.toml</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Balanced 4x2 Flush Hairline Crate Matrix (7 interactive crates + 1 closing extension card) */}
      <div
        data-reveal-group
        className="grid gap-px border-t border-white/[0.14] bg-white/[0.14] sm:grid-cols-2 xl:grid-cols-4"
      >
        {CORE_CRATES.map((crateItem) => {
          const Icon = crateItem.icon;
          const isSelected = crateItem.id === selectedId;
          return (
            <button
              key={crateItem.id}
              type="button"
              data-reveal
              onClick={() => setSelectedId(crateItem.id)}
              aria-pressed={isSelected}
              className={`group flex flex-col justify-between text-left p-7 sm:p-8 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#5B7CFA] ${
                isSelected ? 'bg-[#090909]' : 'bg-black hover:bg-[#060606]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`flex h-9 w-9 items-center justify-center border transition-all duration-150 group-hover:-translate-y-0.5 group-hover:scale-105 ${
                      isSelected
                        ? 'border-[#5B7CFA] bg-[#5B7CFA]/10'
                        : 'border-white/[0.16] bg-black group-hover:border-white/40'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${crateItem.accent}`} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#737373] tabular-nums">
                    {crateItem.index}
                  </span>
                </div>

                <h3 className="mt-5 font-mono text-base font-semibold tracking-tight text-white">
                  {crateItem.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#5B7CFA]">{crateItem.role}</p>
                <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#9A9A9A]">
                  {crateItem.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/[0.1] pt-3.5 font-mono text-[11px] text-[#737373]">
                <span>{crateItem.gpuPass}</span>
                <span className="tabular-nums text-[#D4D4D4]">{crateItem.sizeKb}</span>
              </div>
            </button>
          );
        })}

        {/* 8th balanced grid slot completing the 4-column matrix */}
        <article
          data-reveal
          className="flex flex-col justify-between bg-[#050505] p-6 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="hud-label text-[#34D399]">Extension SDK</span>
              <span className="font-mono text-xs text-[#737373]">08</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
              Ship your own native panels.
            </h3>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#9A9A9A]">
              Compile custom GPUI workspaces, instrument viewers, or terminal multiplexers directly
              against the stable DBSutra crate graph—no Node bridge required.
            </p>
          </div>

          <div className="mt-6 pt-3.5">
            <button
              type="button"
              onClick={onJumpToDownload}
              className="inline-flex items-center gap-2 rounded-none bg-white px-4 py-2.5 font-mono text-xs font-semibold text-black hover:bg-[#E5E5E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get native SDK</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </SectionShell>
  );
}
