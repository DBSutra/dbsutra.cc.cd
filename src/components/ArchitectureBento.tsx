import { useState } from 'react';
import { Check, Copy, Cpu, Layers, Sparkles, TerminalSquare } from 'lucide-react';
import { SectionEyebrow, SectionShell } from './SectionShell';

type CodeTabId = 'view' | 'shader' | 'cargo';

interface CodeTokenLine {
  num: string;
  parts: { text: string; tone?: 'plain' | 'kw' | 'type' | 'fn' | 'str' | 'num' | 'comment' }[];
}

const CODE_SNIPPETS: Record<
  CodeTabId,
  { filename: string; description: string; raw: string; lines: CodeTokenLine[] }
> = {
  view: {
    filename: 'src/query/result_grid.rs',
    description: 'Zero-copy GPUI row virtualizer rendering millions of decoded tuples at 120Hz.',
    raw: `impl Render for TupleGrid {
  fn render(&mut self, _win: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
    div()
      .flex().flex_col().gap_1()
      .bg(rgb(0x000000))
      .border_1().border_color(rgba(0xFFFFFF24))
      .on_mouse_down(MouseButton::Left, cx.listener(Self::inspect_row))
      .child(self.render_arena_slice(cx))
  }
}`,
    lines: [
      {
        num: '01',
        parts: [
          { text: 'impl ', tone: 'kw' },
          { text: 'Render ', tone: 'type' },
          { text: 'for ', tone: 'kw' },
          { text: 'TupleGrid ', tone: 'type' },
          { text: '{' },
        ],
      },
      {
        num: '02',
        parts: [
          { text: '  ' },
          { text: 'fn ', tone: 'kw' },
          { text: 'render', tone: 'fn' },
          { text: '(&mut self, _win: &mut ' },
          { text: 'Window', tone: 'type' },
          { text: ', cx: &mut ' },
          { text: 'Context', tone: 'type' },
          { text: '<Self>) -> ' },
          { text: 'impl IntoElement ', tone: 'type' },
          { text: '{' },
        ],
      },
      {
        num: '03',
        parts: [{ text: '    ' }, { text: 'div', tone: 'fn' }, { text: '()' }],
      },
      {
        num: '04',
        parts: [
          { text: '      .' },
          { text: 'flex', tone: 'fn' },
          { text: '().' },
          { text: 'flex_col', tone: 'fn' },
          { text: '().' },
          { text: 'gap_1', tone: 'fn' },
          { text: '()' },
        ],
      },
      {
        num: '05',
        parts: [
          { text: '      .' },
          { text: 'bg', tone: 'fn' },
          { text: '(' },
          { text: 'rgb', tone: 'fn' },
          { text: '(' },
          { text: '0x000000', tone: 'num' },
          { text: '))' },
        ],
      },
      {
        num: '06',
        parts: [
          { text: '      .' },
          { text: 'border_1', tone: 'fn' },
          { text: '().' },
          { text: 'border_color', tone: 'fn' },
          { text: '(' },
          { text: 'rgba', tone: 'fn' },
          { text: '(' },
          { text: '0xFFFFFF24', tone: 'num' },
          { text: '))' },
        ],
      },
      {
        num: '07',
        parts: [
          { text: '      .' },
          { text: 'on_mouse_down', tone: 'fn' },
          { text: '(' },
          { text: 'MouseButton::Left', tone: 'type' },
          { text: ', cx.' },
          { text: 'listener', tone: 'fn' },
          { text: '(Self::inspect_row))' },
        ],
      },
      {
        num: '08',
        parts: [
          { text: '      .' },
          { text: 'child', tone: 'fn' },
          { text: '(self.' },
          { text: 'render_arena_slice', tone: 'fn' },
          { text: '(cx))' },
        ],
      },
      { num: '09', parts: [{ text: '  }' }] },
      { num: '10', parts: [{ text: '}' }] },
    ],
  },
  shader: {
    filename: 'crates/gpui/src/shaders/hairline_sdf.wgsl',
    description: 'Single-pass signed-distance-field crisp 1px border & refraction shader.',
    raw: `@fragment
fn fs_quad(in: QuadVertexOut) -> @location(0) vec4<f32> {
  let dist = sd_box(in.local_pos, in.half_size);
  let hairline = smoothstep(1.0, 0.0, abs(dist));
  let accent = mix(vec3<f32>(1.0), vec3<f32>(0.357, 0.486, 0.980), in.focus);
  return vec4<f32>(mix(in.surface_rgb, accent, hairline), in.alpha);
}`,
    lines: [
      { num: '01', parts: [{ text: '@fragment', tone: 'kw' }] },
      {
        num: '02',
        parts: [
          { text: 'fn ', tone: 'kw' },
          { text: 'fs_quad', tone: 'fn' },
          { text: '(in: ' },
          { text: 'QuadVertexOut', tone: 'type' },
          { text: ') -> @location(' },
          { text: '0', tone: 'num' },
          { text: ') ' },
          { text: 'vec4<f32> ', tone: 'type' },
          { text: '{' },
        ],
      },
      {
        num: '03',
        parts: [
          { text: '  ' },
          { text: 'let ', tone: 'kw' },
          { text: 'dist = ' },
          { text: 'sd_box', tone: 'fn' },
          { text: '(in.local_pos, in.half_size);' },
        ],
      },
      {
        num: '04',
        parts: [
          { text: '  ' },
          { text: 'let ', tone: 'kw' },
          { text: 'hairline = ' },
          { text: 'smoothstep', tone: 'fn' },
          { text: '(' },
          { text: '1.0', tone: 'num' },
          { text: ', ' },
          { text: '0.0', tone: 'num' },
          { text: ', ' },
          { text: 'abs', tone: 'fn' },
          { text: '(dist));' },
        ],
      },
      {
        num: '05',
        parts: [
          { text: '  ' },
          { text: 'let ', tone: 'kw' },
          { text: 'accent = ' },
          { text: 'mix', tone: 'fn' },
          { text: '(vec3(' },
          { text: '1.0', tone: 'num' },
          { text: '), vec3(' },
          { text: '0.357, 0.486, 0.980', tone: 'num' },
          { text: '), in.focus);' },
        ],
      },
      {
        num: '06',
        parts: [
          { text: '  ' },
          { text: 'return ', tone: 'kw' },
          { text: 'vec4<f32>', tone: 'type' },
          { text: '(' },
          { text: 'mix', tone: 'fn' },
          { text: '(in.surface_rgb, accent, hairline), in.alpha);' },
        ],
      },
      { num: '07', parts: [{ text: '}' }] },
    ],
  },
  cargo: {
    filename: 'Cargo.toml',
    description: 'Zero JVM, zero Electron, zero Node—pure Rust wire drivers and GPUI.',
    raw: `[workspace]
members = ["crates/dbsutra-app", "crates/dbsutra-wire", "crates/dbsutra-vault"]
resolver = "2"

[profile.release]
lto = "thin"
codegen-units = 1
strip = "symbols"
panic = "abort"`,
    lines: [
      { num: '01', parts: [{ text: '[workspace]', tone: 'kw' }] },
      {
        num: '02',
        parts: [
          { text: 'members = [' },
          { text: '"crates/dbsutra-app"', tone: 'str' },
          { text: ', ' },
          { text: '"crates/dbsutra-wire"', tone: 'str' },
          { text: ', ' },
          { text: '"crates/dbsutra-vault"', tone: 'str' },
          { text: ']' },
        ],
      },
      {
        num: '03',
        parts: [{ text: 'resolver = ' }, { text: '"2"', tone: 'str' }],
      },
      { num: '04', parts: [{ text: '' }] },
      { num: '05', parts: [{ text: '[profile.release]', tone: 'kw' }] },
      { num: '06', parts: [{ text: 'lto = ' }, { text: '"thin"', tone: 'str' }] },
      { num: '07', parts: [{ text: 'codegen-units = ' }, { text: '1', tone: 'num' }] },
      { num: '08', parts: [{ text: 'strip = ' }, { text: '"symbols"', tone: 'str' }] },
      { num: '09', parts: [{ text: 'panic = ' }, { text: '"abort"', tone: 'str' }] },
    ],
  },
};

const TONE_CLASS: Record<NonNullable<CodeTokenLine['parts'][number]['tone']>, string> = {
  plain: 'text-[#D4D4D4]',
  kw: 'text-[#5B7CFA]',
  type: 'text-[#34D399]',
  fn: 'text-white font-medium',
  str: 'text-[#FBBF24]',
  num: 'text-[#A78BFA]',
  comment: 'text-[#666666]',
};

const MOTION_STACK_NOTES = [
  {
    index: '[01]',
    name: 'GSAP + ScrollTrigger',
    role: 'Pinned GPU pipeline choreography & deterministic chapter snaps',
    icon: Layers,
    iconColor: 'text-[#5B7CFA]',
  },
  {
    index: '[02]',
    name: 'Lenis Smooth Scroll',
    role: 'Sub-pixel inertia synchronization with frame-paced ticker updates',
    icon: TerminalSquare,
    iconColor: 'text-[#34D399]',
  },
  {
    index: '[03]',
    name: 'AutoAnimate',
    role: 'Zero-jank DOM reflow across OS, architecture, and workload filters',
    icon: Sparkles,
    iconColor: 'text-[#FBBF24]',
  },
  {
    index: '[04]',
    name: 'Three.js + GLSL Shaders',
    role: 'Halftone dot-matrix sphere, SDF borders, and architectural grid shaders',
    icon: Cpu,
    iconColor: 'text-[#5B7CFA]',
  },
];

function handleLiquidPointer(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
  const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
  e.currentTarget.style.setProperty('--pointer-x', `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty('--pointer-y', `${y.toFixed(1)}%`);
}

export function ArchitectureBento() {
  const [activeTab, setActiveTab] = useState<CodeTabId>('view');
  const [copiedCode, setCopiedCode] = useState(false);

  const snippet = CODE_SNIPPETS[activeTab];

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet.raw);
    } catch {
      // Clipboard fallback
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <SectionShell id="architecture" rulerLabel="SYSTEMS" className="arch-grid-bg">
      <SectionEyebrow
        index="03"
        label="Database Engine Core"
        annotation="Rust + GPUI · Binary wire protocol arenas"
      />

      <div className="px-5 py-16 sm:px-6 md:py-24 lg:px-10">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              data-reveal
              className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
            >
              Built like a storage engine,{' '}
              <span className="text-[#7A7A7A]">not a Chromium wrapper.</span>
            </h2>
          </div>
          <p data-reveal className="max-w-md text-sm leading-relaxed text-[#9A9A9A]">
            Pure Rust wire decoders stream database tuples straight into Metal, Vulkan, and DX12
            surfaces at a fraction of typical IDE RAM.
          </p>
        </div>

        {/* Flush 0px Architectural Grid Matrix with Shared 1px Borders */}
        <div className="relative border-t border-l border-white/[0.16] bg-black">
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
          <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

          {/* Row 1: 7 + 5 columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Cell 01: Monochrome Native GPUI Desktop Schematic */}
            <article
              onPointerMove={handleLiquidPointer}
              className="liquid-cell flex flex-col justify-between border-r border-b border-white/[0.16] bg-[#050505] lg:col-span-7"
            >
              {/* Stark monochrome terminal/editor wireframe viewport (opencode.ai style) */}
              <div className="border-b border-white/[0.14] bg-black p-6 sm:p-8">
                <div className="border border-white/[0.18] bg-[#060606]">
                  <div className="flex items-center justify-between border-b border-white/[0.14] px-4 py-2.5 font-mono text-[11px] text-[#888888]">
                    <span>dbsutra — query_stream.rs · 120Hz arena</span>
                    <span className="text-[#34D399]">42 MB RSS · Metal 3</span>
                  </div>
                  <div className="grid grid-cols-12 divide-x divide-white/[0.12] font-mono text-xs">
                    <div className="col-span-4 p-4 space-y-2 text-[#7A7A7A]">
                      <div className="text-white">crates/</div>
                      <div className="pl-3 text-[#5B7CFA]">dbsutra-wire/</div>
                      <div className="pl-6 text-[#D4D4D4]">pg_v3.rs</div>
                      <div className="pl-6">ch_block.rs</div>
                      <div className="pl-6">resp3.rs</div>
                      <div className="pl-3">dbsutra-gpui/</div>
                    </div>
                    <div className="col-span-8 p-4 space-y-2 text-[11px] sm:text-xs">
                      <div className="flex items-center justify-between text-[#7A7A7A]">
                        <span>pg_v3.rs</span>
                        <span className="text-[#FBBF24]">0 heap copies</span>
                      </div>
                      <div className="pt-1 text-[#D4D4D4]">
                        <span className="text-[#5B7CFA]">pub fn</span>{' '}
                        <span className="text-white">decode_data_row</span>(arena: &amp;
                        <span className="text-[#34D399]">RowArena</span>) &#123;
                      </div>
                      <div className="pl-4 text-[#A3A3A3]">
                        gpu.<span className="text-white">upload_glyph_slice</span>(arena.bytes);
                      </div>
                      <div className="pl-4 text-[#A3A3A3]">
                        gpu.<span className="text-white">present_vsync</span>(
                        <span className="text-[#A78BFA]">120</span>);
                      </div>
                      <div className="text-[#D4D4D4]">&#125;</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex items-center gap-2 font-mono text-xs text-[#7A7A7A] mb-2">
                  <span className="text-white">01</span>
                  <span aria-hidden="true">/</span>
                  <span>Zero-Copy Wire-to-GPU Shell</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Stream 500k query rows cleanly on macOS, Wayland Linux, and Windows 11.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9A9A]">
                  Zero Electron DOM overhead: binary wire decoders feed GPUI glyph atlases directly
                  inside a locked 42 MB memory budget.
                </p>
              </div>
            </article>

            {/* Cell 02: Playful Interactive Monochrome SVG Shader Drafting Blueprint */}
            <article
              onPointerMove={handleLiquidPointer}
              className="group liquid-cell flex flex-col justify-between border-r border-b border-white/[0.16] bg-[#050505] lg:col-span-5"
            >
              <div className="relative flex h-[236px] items-center justify-center border-b border-white/[0.14] bg-black p-6 overflow-hidden">
                <svg
                  viewBox="0 0 360 200"
                  aria-hidden="true"
                  className="h-full w-full max-w-[340px]"
                >
                  {/* Precision orthographic drafting axes */}
                  <line x1="16" y1="100" x2="344" y2="100" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                  <line x1="180" y1="12" x2="180" y2="188" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                  {/* Playful rotating compass circle on hover */}
                  <g className="origin-center transition-transform duration-500 ease-out group-hover:rotate-45">
                    <circle cx="180" cy="100" r="74" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3 4" />
                    <circle cx="180" cy="100" r="46" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  </g>
                  {/* Crisp 0px SDF bounding geometry */}
                  <rect x="116" y="48" width="128" height="104" fill="rgba(255,255,255,0.03)" stroke="#FFFFFF" strokeWidth="1" />
                  <rect
                    x="136"
                    y="68"
                    width="88"
                    height="64"
                    fill="none"
                    stroke="#5B7CFA"
                    strokeWidth="1.25"
                    className="origin-center transition-transform duration-300 ease-out group-hover:scale-110"
                  />
                  {/* Corner registration squares */}
                  <rect x="113" y="45" width="6" height="6" fill="#000000" stroke="#FFFFFF" strokeWidth="1" />
                  <rect x="241" y="45" width="6" height="6" fill="#000000" stroke="#FFFFFF" strokeWidth="1" />
                  <rect x="113" y="149" width="6" height="6" fill="#000000" stroke="#FFFFFF" strokeWidth="1" />
                  <rect x="241" y="149" width="6" height="6" fill="#000000" stroke="#FFFFFF" strokeWidth="1" />
                  <text x="20" y="30" fill="#8A8A8A" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    WGSL · SDF PASS
                  </text>
                  <text x="258" y="182" fill="#5B7CFA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    1.9ms / 8.3ms
                  </text>
                </svg>
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex items-center gap-2 font-mono text-xs text-[#7A7A7A] mb-2">
                  <span className="text-white">02</span>
                  <span aria-hidden="true">/</span>
                  <span>Shader-First Surface Rendering</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Signed-distance borders, razor hairlines, and batched glyph atlases.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9A9A]">
                  Unified WGSL fragment passes eliminate software rasterization with sub-2ms GPU frames.
                </p>
              </div>
            </article>
          </div>

          {/* Row 2: 5 + 7 columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Cell 03: Developer Motion & Shader Engineering Stack */}
            <article
              onPointerMove={handleLiquidPointer}
              className="liquid-cell flex flex-col justify-between border-r border-b border-white/[0.16] bg-[#050505] p-7 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#7A7A7A] mb-2">
                  <span className="text-white">03</span>
                  <span aria-hidden="true">/</span>
                  <span>Motion &amp; Shader Craft</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Built for engineers who inspect every frame and pixel.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9A9A9A]">
                  Both DBSutra and this homepage treat motion as structural precision:
                  compositor-only transforms, hardware shaders, and zero layout thrashing.
                </p>
              </div>

              <ul className="mt-6 divide-y divide-white/[0.12] border-t border-white/[0.12]">
                {MOTION_STACK_NOTES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.name} className="flex items-start gap-3 py-3.5">
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${item.iconColor}`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-white">{item.name}</span>
                          <span className="font-mono text-[11px] text-[#666666]">{item.index}</span>
                        </div>
                        <div className="mt-0.5 text-xs leading-relaxed text-[#8A8A8A]">
                          {item.role}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>

            {/* Cell 04: Interactive Syntax-Highlighted Rust + WGSL Inspector */}
            <article
              onPointerMove={handleLiquidPointer}
              className="liquid-cell min-w-0 flex flex-col justify-between border-r border-b border-white/[0.16] bg-[#050505] p-5 sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.14] pb-4">
                <div className="max-w-full overflow-x-auto">
                  <div
                    className="inline-flex items-center border border-white/[0.16] bg-black"
                    role="tablist"
                    aria-label="Source code files"
                  >
                    {(['view', 'shader', 'cargo'] as CodeTabId[]).map((tabId) => {
                      const selected = activeTab === tabId;
                      const label =
                        tabId === 'view'
                          ? 'result_grid.rs'
                          : tabId === 'shader'
                            ? 'hairline_sdf.wgsl'
                            : 'Cargo.toml';
                      return (
                        <button
                          key={tabId}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveTab(tabId)}
                          className={`px-3 sm:px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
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

                <button
                  type="button"
                  onClick={handleCopySnippet}
                  aria-label={`Copy ${snippet.filename}`}
                  className="inline-flex items-center gap-1.5 rounded-none border border-white/[0.18] bg-black px-3 py-2 font-mono text-xs font-medium text-white hover:border-white/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#34D399]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy snippet</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#7A7A7A] mb-3">
                  <span className="text-white">{snippet.filename}</span>
                  <span>{snippet.description}</span>
                </div>

                <pre className="max-w-full overflow-x-auto border border-white/[0.14] bg-black p-4 sm:p-5 font-mono text-[12px] sm:text-[12.5px] leading-[1.7]">
                  <code>
                    {snippet.lines.map((line) => (
                      <div key={line.num} className="flex gap-4">
                        <span className="select-none text-[#4A4A4A] tabular-nums">{line.num}</span>
                        <span>
                          {line.parts.map((part, i) => (
                            <span
                              key={i}
                              className={TONE_CLASS[part.tone || 'plain']}
                            >
                              {part.text}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-4 font-mono text-xs text-[#7A7A7A]">
                <span>Rust 2024 Edition · Zero unsafe in UI views</span>
                <span className="text-white">MIT OR Apache-2.0</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
