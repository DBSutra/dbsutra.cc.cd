import { useState } from 'react';
import { Check, Copy, Keyboard, LayoutGrid, Lock, ShieldAlert, Sliders } from 'lucide-react';
import { SectionEyebrow, SectionShell } from './SectionShell';

type LayoutPresetId = 'triple' | 'split' | 'zen';
type KeymapId = 'vim' | 'standard' | 'emacs';
type SecurityPostureId = 'readonly-lock' | 'mtls-bastion' | 'airgap';

const LAYOUT_PRESETS: { id: LayoutPresetId; label: string; cols: string; summary: string }[] = [
  {
    id: 'triple',
    label: 'Schema + SQL + Grid',
    cols: 'grid-cols-12',
    summary: 'Three-pane command workbench with live schema tree and row inspector',
  },
  {
    id: 'split',
    label: '50/50 Query & Table',
    cols: 'grid-cols-2',
    summary: 'Side-by-side query buffer and 120Hz virtualized binary result grid',
  },
  {
    id: 'zen',
    label: 'Zen Fullscreen SQL',
    cols: 'grid-cols-1',
    summary: 'Distraction-free single buffer with inline bottom EXPLAIN drawer',
  },
];

const KEYMAP_PRESETS: { id: KeymapId; label: string; bindingHint: string }[] = [
  { id: 'vim', label: 'Vim Modal', bindingHint: 'SPC q · RUN  |  g t · NEXT TAB  |  :w · COMMIT' },
  { id: 'standard', label: 'Standard IDE', bindingHint: 'CMD+ENTER · RUN  |  CMD+P · SWITCH DB  |  CMD+K · VAULT' },
  { id: 'emacs', label: 'Emacs Chords', bindingHint: 'C-c C-c · RUN  |  C-x b · SWITCH BUFFER  |  M-x · COMMAND' },
];

const SECURITY_POSTURES: {
  id: SecurityPostureId;
  label: string;
  badgeColor: string;
  summary: string;
  tomlSnippet: string;
}[] = [
  {
    id: 'readonly-lock',
    label: 'Prod Read-Only Guard',
    badgeColor: '#F87171',
    summary: 'Blocks DELETE/TRUNCATE/DROP until double-confirmed in an isolated transaction diff modal.',
    tomlSnippet: `guardrail = "confirm_mutations"\nmax_rows_unbounded = 10000\nrequire_where_clause = true`,
  },
  {
    id: 'mtls-bastion',
    label: 'SSH Bastion + mTLS',
    badgeColor: '#5B7CFA',
    summary: 'Terminates Ed25519 SSH tunnels and X.509 client certificates strictly inside Rust memory.',
    tomlSnippet: `tunnel = "ed25519-bastion"\ntls_min_version = "1.3"\nkeychain_vault = "os_native"`,
  },
  {
    id: 'airgap',
    label: 'Zero-Telemetry Airgap',
    badgeColor: '#34D399',
    summary: 'Disables all outbound DNS/update checks; keeps credentials & query history encrypted locally.',
    tomlSnippet: `telemetry = false\noffline_mode = true\nhistory_cipher = "xchacha20poly1305"`,
  },
];

export function CustomizationSecuritySection() {
  const [layoutPreset, setLayoutPreset] = useState<LayoutPresetId>('triple');
  const [keymap, setKeymap] = useState<KeymapId>('vim');
  const [securityPosture, setSecurityPosture] = useState<SecurityPostureId>('mtls-bastion');
  const [copiedToml, setCopiedToml] = useState(false);

  const activeLayout = LAYOUT_PRESETS.find((l) => l.id === layoutPreset) || LAYOUT_PRESETS[0];
  const activeKeymap = KEYMAP_PRESETS.find((k) => k.id === keymap) || KEYMAP_PRESETS[0];
  const activeSecurity =
    SECURITY_POSTURES.find((s) => s.id === securityPosture) || SECURITY_POSTURES[1];

  const liveToml = `# ~/.config/dbsutra/dbsutra.toml
[ui]
layout = "${activeLayout.id}"
keymap = "${activeKeymap.id}"
row_height_px = 26
frame_pace_hz = 120

[security]
profile = "${activeSecurity.id}"
${activeSecurity.tomlSnippet}`;

  const handleCopyToml = async () => {
    try {
      await navigator.clipboard.writeText(liveToml);
    } catch {
      // Clipboard fallback
    }
    setCopiedToml(true);
    window.setTimeout(() => setCopiedToml(false), 1600);
  };

  return (
    <SectionShell id="security" rulerLabel="CUSTOMIZE">
      <SectionEyebrow
        index="02"
        label="UI Customization & Security"
        annotation="Declarative TOML profiles · Zero-trust local vaults"
      />

      <div className="px-5 py-16 sm:px-6 md:py-24 lg:px-10">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              data-reveal
              className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.08]"
            >
              Every pane customizable.{' '}
              <span className="text-[#34D399]">Zero-trust by default.</span>
            </h2>
          </div>
          <p data-reveal className="max-w-md text-sm leading-relaxed text-[#9A9A9A]">
            Configure workspace splits, modal keybindings, WGSL surface shaders, and hardware-backed
            TLS/SSH security policies in one inspectable local file.
          </p>
        </div>

        {/* Interactive Configurator Grid */}
        <div className="relative border border-white/[0.16] bg-black">
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.14]">
            {/* Left Controls + Live dbsutra.toml Output */}
            <div className="p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between gap-7 bg-[#040404]">
              <div className="space-y-6">
                {/* Control Group 1: UI Layout */}
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-white mb-2.5">
                    <LayoutGrid className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
                    <span>Workspace Pane Topology</span>
                  </div>
                  <div
                    role="group"
                    aria-label="Workspace pane topology"
                    className="grid grid-cols-1 sm:grid-cols-3 border border-white/[0.16] bg-black"
                  >
                    {LAYOUT_PRESETS.map((preset) => {
                      const active = layoutPreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setLayoutPreset(preset.id)}
                          className={`px-3 py-2 font-mono text-[11px] text-left sm:text-center border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-white/[0.14] transition-colors cursor-pointer ${
                            active
                              ? 'bg-white text-black font-semibold'
                              : 'bg-black text-[#8A8A8A] hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Control Group 2: Keymap Mode */}
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-white mb-2.5">
                    <Keyboard className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                    <span>Input &amp; Keymap Chords</span>
                  </div>
                  <div
                    role="group"
                    aria-label="Keymap mode"
                    className="grid grid-cols-3 border border-white/[0.16] bg-black"
                  >
                    {KEYMAP_PRESETS.map((item) => {
                      const active = keymap === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setKeymap(item.id)}
                          className={`px-3 py-2 font-mono text-[11px] border-r last:border-r-0 border-white/[0.14] transition-colors cursor-pointer whitespace-nowrap ${
                            active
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

                {/* Control Group 3: Security Guardrail */}
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-white mb-2.5">
                    <Lock className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                    <span>Connection Security Posture</span>
                  </div>
                  <div
                    role="group"
                    aria-label="Security posture"
                    className="grid grid-cols-1 gap-px border border-white/[0.16] bg-white/[0.14]"
                  >
                    {SECURITY_POSTURES.map((posture) => {
                      const active = securityPosture === posture.id;
                      return (
                        <button
                          key={posture.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSecurityPosture(posture.id)}
                          className={`flex items-start justify-between gap-3 p-3.5 text-left transition-colors cursor-pointer ${
                            active ? 'bg-[#0e0e12]' : 'bg-black hover:bg-[#070709]'
                          }`}
                        >
                          <div>
                            <div className="font-mono text-xs font-semibold text-white">
                              {posture.label}
                            </div>
                            <div className="mt-1 text-xs leading-relaxed text-[#8E8E8E]">
                              {posture.summary}
                            </div>
                          </div>
                          <span
                            className="mt-1 h-2.5 w-2.5 shrink-0"
                            style={{
                              backgroundColor: active ? posture.badgeColor : 'rgba(255,255,255,0.16)',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Generated TOML Preview */}
              <div className="border border-white/[0.14] bg-black p-4">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.1]">
                  <span className="font-mono text-[11px] text-[#7A7A7A]">
                    Live dbsutra.toml preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyToml}
                    className="inline-flex items-center gap-1.5 border border-white/[0.16] bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white hover:border-white/50 transition-colors cursor-pointer"
                  >
                    {copiedToml ? (
                      <>
                        <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                        <span className="text-[#34D399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy TOML</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-[11.5px] leading-[1.6] text-[#D4D4D4]">
                  <code>{liveToml}</code>
                </pre>
              </div>
            </div>

            {/* Right Interactive GPUI Client Wireframe Preview */}
            <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between bg-black">
              <div className="border border-white/[0.2] bg-[#050505]">
                {/* Top Guardrail Connection Frame reacting live to Security Posture */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 font-mono text-[11px]"
                  style={{ borderColor: activeSecurity.badgeColor }}
                >
                  <div className="flex items-center gap-2 text-white">
                    <Sliders className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
                    <span>prod-eu-west · postgresql+tls</span>
                  </div>
                  <span
                    className="font-semibold uppercase tracking-wider"
                    style={{ color: activeSecurity.badgeColor }}
                  >
                    {activeSecurity.label}
                  </span>
                </div>

                {/* Reactive Workspace Panes + Editorial Vertical Rail */}
                <div className="flex min-h-[300px]">
                  <div
                    aria-hidden="true"
                    className="hidden md:flex w-8 shrink-0 items-center justify-center border-r border-white/[0.14] bg-black py-3"
                  >
                    <span className="vertical-rail-text font-mono text-[9.5px] tracking-[0.22em] text-[#8A8A8A] uppercase">
                      GPUI COMPOSITOR // <span className="text-[#34D399]">120 HZ</span>
                    </span>
                  </div>
                  <div className="grid flex-1 min-w-0 grid-cols-12 divide-x divide-white/[0.12] font-mono text-xs">
                  {layoutPreset === 'triple' && (
                    <div className="col-span-3 hidden sm:block p-4 space-y-2 text-[#7A7A7A] bg-black">
                      <div className="text-white font-semibold">public (18)</div>
                      <div className="pl-2 text-[#5B7CFA]">▸ users</div>
                      <div className="pl-2 text-[#D4D4D4]">▸ orders</div>
                      <div className="pl-2">▸ audit_events</div>
                      <div className="pl-2">▸ embeddings_v3</div>
                      <div className="pt-3 text-white font-semibold">replicas (2)</div>
                      <div className="pl-2 text-[#34D399]">turso-iad-01</div>
                    </div>
                  )}

                  <div
                    className={`${
                      layoutPreset === 'triple'
                        ? 'col-span-12 sm:col-span-9'
                        : 'col-span-12'
                    } flex flex-col justify-between`}
                  >
                    <div
                      className={`grid ${
                        layoutPreset === 'split' ? 'sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x' : 'grid-cols-1 divide-y'
                      } divide-white/[0.12] flex-1`}
                    >
                      {/* SQL Buffer */}
                      <div className="p-4 space-y-2 text-[#D4D4D4] bg-[#060606]">
                        <div className="flex items-center justify-between text-[11px] text-[#737373]">
                          <span>01 · query_audit.sql</span>
                          <span className="text-[#34D399]">AST checked</span>
                        </div>
                        <div className="pt-1 leading-relaxed text-[11.5px]">
                          <div>
                            <span className="text-[#5B7CFA]">SELECT</span> id, org_slug, plan_tier
                          </div>
                          <div>
                            <span className="text-[#5B7CFA]">FROM</span> public.workspaces
                          </div>
                          <div>
                            <span className="text-[#5B7CFA]">WHERE</span> rss_mb &lt;{' '}
                            <span className="text-[#A78BFA]">64</span>{' '}
                            <span className="text-[#5B7CFA]">LIMIT</span>{' '}
                            <span className="text-[#A78BFA]">100</span>;
                          </div>
                        </div>
                      </div>

                      {/* Virtualized GPU Table Result */}
                      {layoutPreset !== 'zen' && (
                        <div className="p-4 bg-black text-[11px]">
                          <div className="flex items-center justify-between text-[#737373] pb-2 border-b border-white/[0.1]">
                            <span>id · org_slug · plan · latency</span>
                            <span className="tabular-nums text-white">1.2 ms</span>
                          </div>
                          <div className="divide-y divide-white/[0.08]">
                            {[
                              ['094a', 'nordic-ops', 'team', '1.1ms'],
                              ['094b', 'helios-lab', 'core', '0.9ms'],
                              ['094c', 'delta-edge', 'oss', '1.4ms'],
                              ['094d', 'acme-infra', 'core', '1.0ms'],
                            ].map((row) => (
                              <div
                                key={row[0]}
                                className="grid grid-cols-4 gap-2 py-2 text-[#C4C4C4] tabular-nums"
                              >
                                <span className="text-[#737373]">{row[0]}</span>
                                <span className="text-white truncate">{row[1]}</span>
                                <span className="text-[#5B7CFA]">{row[2]}</span>
                                <span className="text-right text-[#34D399]">{row[3]}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Keymap & Encryption Status Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.14] bg-[#080808] px-4 py-2 text-[11px]">
                      <span className="text-[#D4D4D4]">{activeKeymap.bindingHint}</span>
                      <span className="text-[#737373] tabular-nums">RAM: 41.8 MB</span>
                    </div>
                  </div>
                </div>
                </div>
              </div>

              {/* Three Zero-Trust Guarantees Row */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-px border border-white/[0.14] bg-white/[0.14]">
                <div className="bg-[#050505] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-white">
                    <Lock className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                    <span>OS Keychain Vault</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#8E8E8E]">
                    Credentials store strictly in macOS Keychain, Linux SecretService, or WinCred—never plain JSON.
                  </p>
                </div>
                <div className="bg-[#050505] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-white">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#F87171]" aria-hidden="true" />
                    <span>Environment Guardrails</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#8E8E8E]">
                    Lock production profiles read-only or enforce transaction diffs before DDL/DML executes.
                  </p>
                </div>
                <div className="bg-[#050505] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-white">
                    <Sliders className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
                    <span>Composable WGSL UI</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#8E8E8E]">
                    Swap row density, subpixel fonts, color frames, and custom WGSL panels without restarts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
