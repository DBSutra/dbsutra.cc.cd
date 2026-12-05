import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownToLine, ArrowRight, Check, Copy, Terminal } from 'lucide-react';
import {
  DATABASE_ENGINES,
  getDatabaseEngineById,
  type EngineId,
} from '../utils/databaseEngines';
import {
  RELEASE_CATALOG,
  RELEASE_VERSION,
  getPrimaryArtifact,
  type DetectedEnvironment,
} from '../utils/osDetect';
import { prefersReducedMotion } from '../utils/webglDetect';
import { DatabaseEngineIcon } from './DatabaseIcons';
import { HeroShaderCanvas } from './HeroShaderCanvas';
import { HeroWordmark } from './HeroWordmark';

interface HeroSectionProps {
  env: DetectedEnvironment;
  onJumpToDownload: () => void;
  onSelectEngine?: (engineId: EngineId) => void;
}

export function HeroSection({
  env,
  onJumpToDownload,
  onSelectEngine,
}: HeroSectionProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const [featuredEngineId, setFeaturedEngineId] = useState<EngineId>('postgresql');
  const reducedMotion = prefersReducedMotion();

  const primaryArtifact = getPrimaryArtifact(env.os, env.arch);
  const primaryCommand = RELEASE_CATALOG[env.os].packageManagers[0];
  const featuredEngine = getDatabaseEngineById(featuredEngineId);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(primaryCommand.command);
    } catch {
      // Clipboard fallback
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  return (
    <section
      id="top"
      data-section="top"
      data-label="DBSUTRA"
      data-hero-section="true"
      className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-black pt-[48px]"
    >
      {/* Full-viewport architectural matrix + morphing 3D database engine lattice */}
      <HeroShaderCanvas />

      {/* Editorial vertical architectural text rails on desktop edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-4 text-[10px] font-mono tracking-[0.22em] text-white/55 uppercase"
      >
        <span className="h-12 w-px bg-white/20" />
        <span className="vertical-rail-text">
          <span className="text-[#5B7CFA]">RUST // GPUI</span> · ZERO ELECTRON · 42 MB RSS
        </span>
        <span className="h-12 w-px bg-white/20" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex absolute right-20 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-4 text-[10px] font-mono tracking-[0.22em] text-white/50 uppercase"
      >
        <span className="h-12 w-px bg-white/20" />
        <span className="vertical-rail-text-cw">
          MULTI-ENGINE <span className="text-[#34D399]">WIRE SHELL</span> · v{RELEASE_VERSION}
        </span>
        <span className="h-12 w-px bg-white/20" />
      </div>

      {/* Bottom transition fade cleanly into contained architectural sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/70 to-transparent"
      />

      {/* Centered ArtCraft-inspired Poster Stage scaled smoothly to both viewport height & width */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center justify-center px-4 py-5 sm:px-8 sm:py-6">
        <div
          data-reveal-group
          className="relative flex w-full max-w-[820px] flex-col items-center text-center"
        >
          {/* Smooth radial scrim behind wordmark & copy (zero backdrop-filter over WebGL) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-8 z-0"
            style={{
              background:
                'radial-gradient(closest-side, rgba(0,0,0,0.86) 46%, rgba(0,0,0,0.52) 76%, transparent 100%)',
            }}
          />

          <div className="relative z-10 flex w-full flex-col items-center">
            {/* Animated blade-unveil DBSUTRA wordmark */}
            <HeroWordmark />

            <h1
              data-reveal
              className="mt-4 font-display font-semibold tracking-[-0.03em] text-white sm:mt-5"
              style={{ fontSize: 'clamp(1.38rem, 2.6vw, 2.2rem)', lineHeight: 1.08 }}
            >
              One native DB client,{' '}
              <span className="text-[#5B7CFA]">42 MB idle RAM.</span>
            </h1>

            <p
              data-reveal
              className="mt-2.5 max-w-[54ch] text-xs sm:text-[15px] leading-[1.58] text-[#B2B2B2]"
            >
              Open-source Rust &amp; GPUI workbench for PostgreSQL, MySQL, MongoDB, ClickHouse,
              SQLite, Valkey, Redis, and Turso—with deep UI customization and zero-trust security.
            </p>

            {/* Primary Auto-Detected OS Action + Secondary Action */}
            <div
              data-reveal
              className="mt-5 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center"
            >
              <a
                href={primaryArtifact.downloadPath}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-primary-download"
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-between rounded-none bg-white font-mono text-[11px] sm:text-xs font-semibold text-black transition-all duration-150 hover:bg-[#E5E5E5] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFA]"
              >
                <span className="inline-flex min-w-0 items-center gap-2 px-4 py-2.5 sm:px-5">
                  <ArrowDownToLine
                    className="h-4 w-4 shrink-0 text-[#5B7CFA]"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    Download for {env.osLabel} ({env.archLabel})
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-full shrink-0 items-center border-l border-black/15 px-3 text-black/60 sm:px-3.5"
                >
                  {primaryArtifact.sizeMb}
                </span>
              </a>

              <button
                type="button"
                onClick={onJumpToDownload}
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-none border border-white/[0.24] bg-black/90 px-5 py-2.5 font-mono text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/[0.06] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFA]"
              >
                <span>All platforms</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
              </button>
            </div>

            {/* Slim copyable CLI bar */}
            <div
              data-reveal
              className="mt-3 flex w-full max-w-[440px] items-center justify-between gap-2 webgl-hud-surface px-3 py-1.5 text-xs"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
                <code className="font-mono text-[#E5E5E5] select-all whitespace-nowrap">
                  {primaryCommand.command}
                </code>
              </div>
              <button
                type="button"
                onClick={handleCopyCommand}
                aria-label="Copy install command"
                className="inline-flex shrink-0 items-center gap-1.5 border border-white/[0.16] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.1] whitespace-nowrap cursor-pointer"
              >
                {copiedCli ? (
                  <>
                    <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                    <span className="text-[#34D399]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Borderless Fluid Constellation Flow of Supported DB Icons (No Squares / No Rectangles) */}
            <div data-reveal className="mt-5 w-full max-w-[780px]">
              <div
                role="group"
                aria-label="Supported database engines"
                className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-7 py-2"
              >
                {DATABASE_ENGINES.map((engine, idx) => {
                  const active = engine.id === featuredEngineId;
                  const waveDelay = idx * 0.35;
                  return (
                    <motion.button
                      key={engine.id}
                      type="button"
                      animate={
                        reducedMotion
                          ? undefined
                          : {
                              y: [idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 4 : -4, idx % 2 === 0 ? -4 : 4],
                            }
                      }
                      transition={
                        reducedMotion
                          ? undefined
                          : {
                              duration: 3.6 + (idx % 3) * 0.55,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: waveDelay,
                            }
                      }
                      onMouseEnter={() => setFeaturedEngineId(engine.id)}
                      onFocus={() => setFeaturedEngineId(engine.id)}
                      onClick={() => {
                        setFeaturedEngineId(engine.id);
                        onSelectEngine?.(engine.id);
                      }}
                      aria-pressed={active}
                      className="group relative flex flex-col items-center justify-center gap-1.5 px-2 py-1 bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5B7CFA]"
                    >
                      <span
                        className="relative flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-125"
                        style={{
                          filter: active
                            ? 'drop-shadow(0 0 12px rgba(91, 124, 250, 0.72))'
                            : 'drop-shadow(0 0 4px rgba(0, 0, 0, 0.9))',
                        }}
                      >
                        <DatabaseEngineIcon
                          id={engine.id}
                          className={`transition-all duration-200 ${
                            active ? 'h-6 w-6 sm:h-7 sm:w-7 scale-110' : 'h-5 w-5 sm:h-6 sm:w-6 opacity-85 group-hover:opacity-100'
                          }`}
                        />
                      </span>
                      <span
                        className={`font-mono text-[10px] leading-none transition-colors ${
                          active ? 'text-white font-semibold' : 'text-[#8E8E8E] group-hover:text-white'
                        }`}
                      >
                        {engine.shortName}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-0.5 w-3 transition-all duration-200 ${
                          active ? 'bg-[#5B7CFA] opacity-100 scale-x-100' : 'bg-transparent opacity-0 scale-x-0'
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              <div
                data-testid="hero-engine-readout"
                className="mx-auto mt-1 flex max-w-[640px] flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-t border-white/[0.14] pt-2 font-mono text-[10.5px] sm:text-[11px] text-[#8E8E8E]"
              >
                <span className="font-semibold text-white">{featuredEngine.name}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate text-[#B5B5B5]">{featuredEngine.wireProtocol}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline text-[#34D399] tabular-nums">
                  {featuredEngine.poolMemoryMb}
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onSelectEngine?.(featuredEngine.id)}
                  className="inline-flex items-center gap-1 text-[#5B7CFA] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inspect driver</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Unboxed inline proof metadata with clean typographic separators */}
            <div
              data-reveal
              className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#8E8E8E]"
            >
              <span className="tabular-nums text-white">v{RELEASE_VERSION}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">38 ms cold launch</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">42 MB RAM</span>
              <span aria-hidden="true">·</span>
              <span>Zero telemetry</span>
              <span aria-hidden="true">·</span>
              <span>Apache-2.0 &amp; MIT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
