import { useEffect, useState } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { ArrowDownToLine, Check, Copy, ShieldCheck, Terminal, X } from 'lucide-react';
import {
  RELEASE_CATALOG,
  RELEASE_VERSION,
  SHA256SUMS_URL,
  GITHUB_RELEASE_URL,
  getArtifactsForSelection,
  type DetectedEnvironment,
  type DownloadArtifact,
  type TargetArch,
  type TargetOS,
} from '../utils/osDetect';
import { SectionEyebrow, SectionShell } from './SectionShell';

interface DownloadSectionProps {
  env: DetectedEnvironment;
}

const OS_TABS: { id: TargetOS; label: string }[] = [
  { id: 'macos', label: 'macOS' },
  { id: 'linux', label: 'Linux' },
  { id: 'windows', label: 'Windows' },
];

export function DownloadSection({ env }: DownloadSectionProps) {
  const [selectedOs, setSelectedOs] = useState<TargetOS>(env.os);
  const [selectedArch, setSelectedArch] = useState<TargetArch>(env.arch);
  const [selectedPmIndex, setSelectedPmIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inspectArtifact, setInspectArtifact] = useState<DownloadArtifact | null>(null);
  const [userOverrodeOs, setUserOverrodeOs] = useState(false);

  const [artifactListRef] = useAutoAnimate<HTMLDivElement>({ duration: 220 });
  const [pmBoxRef] = useAutoAnimate<HTMLDivElement>({ duration: 180 });

  useEffect(() => {
    if (!userOverrodeOs) {
      setSelectedOs(env.os);
      setSelectedArch(env.arch);
    }
  }, [env.os, env.arch, userOverrodeOs]);

  useEffect(() => {
    if (!inspectArtifact) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectArtifact(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectArtifact]);

  const platform = RELEASE_CATALOG[selectedOs];
  const artifacts = getArtifactsForSelection(selectedOs, selectedArch);
  const activePm = platform.packageManagers[selectedPmIndex] || platform.packageManagers[0];

  const handleSelectOs = (os: TargetOS) => {
    setUserOverrodeOs(true);
    setSelectedOs(os);
    setSelectedPmIndex(0);
    setSelectedArch(os === 'macos' ? 'arm64' : 'x64');
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback
    }
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const verifyCmd = inspectArtifact
    ? inspectArtifact.os === 'windows'
      ? `Get-FileHash .\\${inspectArtifact.filename} -Algorithm SHA256`
      : `shasum -a 256 ${inspectArtifact.filename}`
    : '';

  return (
    <SectionShell id="download" rulerLabel="DOWNLOAD" className="arch-grid-bg">
      <SectionEyebrow
        index="09"
        label="Available Everywhere"
        annotation={`Release v${RELEASE_VERSION} · Reproducible signed builds`}
      />

      {/* ArtCraft-inspired centered monumental closing lead-in */}
      <div className="border-b border-white/[0.14] bg-black/80 px-5 pt-20 pb-14 text-center sm:px-6 md:pt-24 md:pb-16 lg:px-10">
        <p className="hud-label text-[#737373]">Free · Open source · Zero telemetry</p>
        <h2
          data-reveal
          className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl"
        >
          Query <span className="italic font-normal text-[#5B7CFA]">native</span>, everywhere.
        </h2>
        <p data-reveal className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#9A9A9A]">
          Auto-detected DB client binary for{' '}
          <span className="font-medium text-white">
            {env.osLabel} ({env.archLabel})
          </span>
          . Signed, air-gap ready installers with all 8 wire drivers compiled in.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {/* Sharp 0px OS Selector */}
          <div className="max-w-full overflow-x-auto">
            <div
              className="inline-flex items-center border border-white/[0.18] bg-black"
              role="tablist"
              aria-label="Target operating system"
            >
              {OS_TABS.map((tab) => {
                const selected = selectedOs === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectOs(tab.id)}
                    className={`px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
                      selected
                        ? 'bg-white text-black font-semibold'
                        : 'bg-black text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sharp 0px Architecture Selector */}
          <div className="max-w-full overflow-x-auto">
            <div
              className="inline-flex items-center border border-white/[0.18] bg-black"
              role="group"
              aria-label="CPU architecture"
            >
              {(['arm64', 'x64'] as TargetArch[]).map((arch) => {
                const selected = selectedArch === arch;
                const label =
                  selectedOs === 'macos'
                    ? arch === 'arm64'
                      ? 'Apple Silicon'
                      : 'Intel x64'
                    : arch === 'arm64'
                      ? 'ARM64'
                      : 'x86_64';
                return (
                  <button
                    key={arch}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setUserOverrodeOs(true);
                      setSelectedArch(arch);
                    }}
                    className={`px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
                      selected
                        ? 'bg-white text-black font-semibold'
                        : 'bg-black text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-14 sm:px-6 md:py-20 lg:px-10">

        {/* Platform Metadata Hairline Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.14] py-4 font-mono text-xs text-[#8A8A8A]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-white">{platform.name} Target</span>
            <span aria-hidden="true">/</span>
            <span>GPU Backend: {platform.gpuApi}</span>
            <span aria-hidden="true">/</span>
            <span>Windowing: {platform.windowing}</span>
          </div>
          <a
            href={SHA256SUMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5B7CFA] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Download SHA256SUMS.txt
          </a>
        </div>

        {/* Sharp 0px Flush Artifact Matrix (AutoAnimate controlled) */}
        <div
          ref={artifactListRef}
          data-testid="download-artifact-grid"
          className="relative grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.16] bg-black"
        >
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

          {artifacts.map((artifact) => {
            const isRecommended = artifact.arch === selectedArch && artifact.primary;
            return (
              <div
                key={artifact.id}
                className={`flex flex-col justify-between border-r border-b border-white/[0.16] p-6 sm:p-7 transition-colors ${
                  isRecommended ? 'bg-[#080808]' : 'bg-[#030303]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#737373] mb-3">
                    <span className="uppercase text-white">{artifact.arch}</span>
                    {isRecommended && (
                      <span className="text-[#34D399]">Recommended</span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-white">{artifact.format}</h3>
                  <p className="mt-1.5 font-mono text-xs text-[#8A8A8A] break-all">
                    {artifact.filename}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.12] pt-4 text-xs">
                    <div>
                      <dt className="font-mono text-[11px] text-[#737373]">Installer Size</dt>
                      <dd className="mt-0.5 font-mono text-white tabular-nums">{artifact.sizeMb}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#737373]">Graphics API</dt>
                      <dd className="mt-0.5 font-mono text-white">{artifact.gpuBackend}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-mono text-[11px] text-[#737373]">Compatibility</dt>
                      <dd className="mt-0.5 text-[#C4C4C4]">{artifact.minOsVersion}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center gap-2 pt-2">
                  <a
                    href={artifact.downloadPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex flex-1 min-h-[42px] items-center justify-center gap-2 rounded-none px-4 py-2 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isRecommended
                        ? 'bg-white text-black hover:bg-[#E5E5E5]'
                        : 'border border-white/[0.22] bg-black text-white hover:border-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <ArrowDownToLine
                      className={`h-3.5 w-3.5 ${isRecommended ? 'text-[#5B7CFA]' : 'text-white'}`}
                      aria-hidden="true"
                    />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setInspectArtifact(artifact)}
                    aria-label={`Verify SHA-256 checksum for ${artifact.filename}`}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-none border border-white/[0.18] bg-black px-3 py-2 font-mono text-xs font-medium text-[#D4D4D4] hover:border-white/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                    <span>SHA-256</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sharp 0px Package Manager CLI Switcher */}
        <div className="mt-8 border border-white/[0.16] bg-[#050505] p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">
                Install via package manager ({platform.name})
              </h3>
              <p className="mt-1 text-xs text-[#8A8A8A]">{activePm.note}</p>
            </div>

            <div
              className="inline-flex items-center border border-white/[0.16] bg-black"
              role="tablist"
              aria-label="Package managers"
            >
              {platform.packageManagers.map((pm, idx) => {
                const selected = idx === selectedPmIndex;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedPmIndex(idx)}
                    className={`px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
                      selected
                        ? 'bg-white text-black font-semibold'
                        : 'bg-black text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {pm.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={pmBoxRef}
            className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border border-white/[0.14] bg-black px-4 py-3.5"
          >
            <div className="flex items-center gap-2.5 overflow-x-auto">
              <Terminal className="h-4 w-4 text-[#34D399] shrink-0" aria-hidden="true" />
              <code
                key={activePm.command}
                data-testid="package-manager-command"
                className="font-mono text-sm text-white select-all whitespace-nowrap"
              >
                {activePm.command}
              </code>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(activePm.command, activePm.id)}
              aria-label={`Copy ${activePm.label} command`}
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-none border border-white/[0.2] bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium text-white hover:border-white/50 hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === activePm.id ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span className="text-[#34D399]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy command</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sharp 0px Checksum Verification Modal */}
      {inspectArtifact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checksum-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
          onClick={() => setInspectArtifact(null)}
        >
          <div
            className="glass-panel relative w-full max-w-xl rounded-none p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
            <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
            <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
            <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#34D399]">Reproducible Build Verification</p>
                <h3
                  id="checksum-dialog-title"
                  className="mt-1 font-mono text-base font-semibold text-white"
                >
                  {inspectArtifact.filename}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectArtifact(null)}
                aria-label="Close checksum dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/[0.18] bg-black text-white hover:border-white/50 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <div className="font-mono text-xs text-[#7A7A7A] mb-1.5">SHA-256 Digest</div>
                <div className="border border-white/[0.14] bg-black p-3 font-mono text-xs text-white break-all select-all">
                  {inspectArtifact.sha256}
                </div>
              </div>

              <div>
                <div className="font-mono text-xs text-[#7A7A7A] mb-1.5">Verify locally</div>
                <div className="flex items-center justify-between gap-3 border border-white/[0.14] bg-black p-3">
                  <code className="font-mono text-xs text-[#D4D4D4] overflow-x-auto whitespace-nowrap">
                    {verifyCmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(verifyCmd, 'verify-cmd')}
                    className="inline-flex items-center gap-1 rounded-none border border-white/[0.18] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-white hover:border-white/50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === 'verify-cmd' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-4 font-mono text-xs text-[#7A7A7A]">
              <span>Beta Release · v{RELEASE_VERSION}</span>
              <a
                href={SHA256SUMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5B7CFA] hover:text-white transition-colors"
              >
                Full SHA256SUMS.txt
              </a>
            </div>
            <div className="mt-2 font-mono text-[11px] text-[#737373]">
              Release page:{' '}
              <a
                href={GITHUB_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3A3A3] hover:text-white underline"
              >
                {GITHUB_RELEASE_URL}
              </a>
            </div>
          </div>
        </div>
      )}
    </SectionShell>
  );
}
