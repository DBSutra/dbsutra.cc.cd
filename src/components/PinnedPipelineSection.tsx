import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  PIPELINE_CHAPTERS,
  computePipelineState,
  computePipelineStateFromMorph,
  getSnapProgressForChapter,
  type InterpolatedPipelineState,
} from '../utils/pipelineState';
import { PipelineStageCanvas, type ShaderInspectorPreset } from './PipelineStageCanvas';
import { SectionEyebrow, SectionShell } from './SectionShell';

const SHADER_PRESETS: { id: ShaderInspectorPreset; label: string }[] = [
  { id: 'alpha-morph', label: 'Alpha Particles' },
  { id: 'cad-solid', label: 'CAD Solid + Core' },
  { id: 'wire-lattice', label: 'Wire Lattice' },
];

export function PinnedPipelineSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const manualOverrideRef = useRef<boolean>(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [morphValue, setMorphValue] = useState(0);
  const [explodeAmount, setExplodeAmount] = useState(0.08);
  const [shaderPreset, setShaderPreset] = useState<ShaderInspectorPreset>('alpha-morph');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const pipelineStateRef = useRef<InterpolatedPipelineState>(computePipelineState(0));
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 22%',
        end: 'bottom 78%',
        scrub: 0.3,
        onUpdate: (self) => {
          if (manualOverrideRef.current) return;
          const next = computePipelineState(self.progress);
          pipelineStateRef.current = next;
          setActiveIndex((prev) => (prev === next.activeIndex ? prev : next.activeIndex));
          setMorphValue(Number(next.morph.toFixed(2)));
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, self.progress)})`;
          }
        },
      });
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleSelectChapter = (idx: number) => {
    manualOverrideRef.current = false;
    const snapProgress = getSnapProgressForChapter(idx);
    const nextState = computePipelineState(snapProgress);
    pipelineStateRef.current = nextState;
    setActiveIndex(idx);
    setMorphValue(Number(nextState.morph.toFixed(2)));
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${Math.max(0.08, snapProgress)})`;
    }
    const targetEl = chapterRefs.current[idx];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleManualMorphScrub = (nextMorph: number) => {
    manualOverrideRef.current = true;
    const nextState = computePipelineStateFromMorph(nextMorph);
    pipelineStateRef.current = nextState;
    setMorphValue(nextMorph);
    setActiveIndex(nextState.activeIndex);
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${Math.max(0.08, nextMorph / 3)})`;
    }
  };

  const currentChapter = PIPELINE_CHAPTERS[activeIndex];

  return (
    <SectionShell id="pipeline" rulerLabel="PIPELINE">
      <SectionEyebrow
        index="04"
        label="3D Engine Pipeline"
        annotation="Interactive 3D vertex morph · Scroll or scrub live"
      />

      <div
        ref={sectionRef}
        data-active-chapter={currentChapter.id}
        className="px-5 py-16 sm:px-6 md:py-24 lg:px-10"
      >
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              data-reveal
              className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.08]"
            >
              Interactive 3D query-to-GPU{' '}
              <span className="text-[#5B7CFA]">morphing pipeline.</span>
            </h2>
            <p data-reveal className="mt-3 text-sm sm:text-base leading-relaxed text-[#9A9A9A]">
              Drag to orbit 360°, switch stages directly on the sticky viewport bar, or scrub the
              continuous morph slider to inspect how DBSutra decodes bytes into pixels.
            </p>
          </div>
          <div className="font-mono text-xs text-[#7A7A7A]">
            Active Topology:{' '}
            <span className="text-white font-semibold">{currentChapter.topologyLabel}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column: Scroll-linked pipeline stage chapters + sticky visible vertical rail */}
          <div className="relative lg:col-span-4 pl-8 sm:pl-9">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute left-0 top-1 bottom-1 w-4 font-mono text-[9.5px] tracking-[0.2em] text-[#8A8A8A] uppercase"
            >
              <span className="sticky top-[108px] inline-block vertical-rail-text">
                <span className="text-[#5B7CFA]">04</span> // ENGINE MORPH // WIRE TO GPUI
              </span>
            </div>
            <div className="absolute left-5 top-1 bottom-1 w-px bg-white/[0.14]">
              <div
                ref={progressBarRef}
                className="w-full h-full origin-top bg-gradient-to-b from-[#5B7CFA] via-white to-[#34D399] transition-transform duration-150"
                style={{ transform: 'scaleY(0.12)' }}
              />
            </div>

            <div className="space-y-6 lg:space-y-20">
              {PIPELINE_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={chapter.id}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    className={`rounded-none border p-5 sm:p-6 transition-all duration-200 ${
                      isActive
                        ? 'border-[#5B7CFA] bg-[#070709]'
                        : 'border-white/[0.12] bg-black opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#7A7A7A] mb-2.5">
                      <span className={isActive ? 'text-[#5B7CFA] font-semibold' : 'text-white'}>
                        [{chapter.indexLabel}] {chapter.topologyLabel}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-[#D4D4D4]">
                      {chapter.summary}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#8E8E8E]">
                      {chapter.detail}
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.12] pt-3.5 text-xs">
                      <div>
                        <div className="font-mono text-[10px] text-[#737373]">Frame</div>
                        <div className="mt-0.5 font-mono font-medium text-white tabular-nums">
                          {chapter.frameBudgetMs.toFixed(1)} ms
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-[#737373]">RSS</div>
                        <div className="mt-0.5 font-mono font-medium text-white tabular-nums">
                          {chapter.memoryFootprintMb} MB
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-[#737373]">Passes</div>
                        <div className="mt-0.5 font-mono font-medium text-white tabular-nums">
                          {chapter.drawCalls}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectChapter(idx)}
                      className={`mt-4 font-mono text-xs transition-colors cursor-pointer ${
                        isActive ? 'text-white font-semibold' : 'text-[#5B7CFA] hover:text-white'
                      }`}
                    >
                      {isActive ? 'Focused in 3D stage' : `Morph to ${chapter.shortLabel} ->`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Sticky Interactive 3D Morph Stage clearing Navbar (48px) + SectionEyebrow (37px) */}
          <div className="lg:col-span-8 lg:sticky lg:top-[96px] z-20">
            <div className="relative border border-white/[0.2] bg-black">
              <span aria-hidden="true" className="grid-crosshair -top-[4px] -left-[4px]" />
              <span aria-hidden="true" className="grid-crosshair -top-[4px] -right-[4px]" />
              <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -left-[4px]" />
              <span aria-hidden="true" className="grid-crosshair -bottom-[4px] -right-[4px]" />

              {/* PINNED TOP STAGE TABS: Always visible alongside 3D viewport while scrolling! */}
              <div className="webgl-hud-surface flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 border-x-0 border-t-0 border-b border-white/[0.16] px-2.5 sm:px-3 py-2">
                <div
                  className="flex min-w-0 max-w-full overflow-x-auto border border-white/[0.18] bg-black"
                  role="tablist"
                  aria-label="GPUI pipeline stages"
                >
                  {PIPELINE_CHAPTERS.map((chapter, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectChapter(idx)}
                        className={`px-2 py-1.5 font-mono text-[10px] xl:text-[10.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B7CFA] ${
                          isActive
                            ? 'bg-white text-black font-semibold'
                            : 'bg-black text-[#8A8A8A] hover:text-white'
                        }`}
                      >
                        {chapter.indexLabel} {chapter.shortLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Camera Orbit Controls Bar */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAutoOrbit((prev) => !prev)}
                    aria-pressed={autoOrbit}
                    className="inline-flex items-center gap-1 border border-white/[0.18] bg-black px-2 py-1.5 font-mono text-[10px] xl:text-[10.5px] text-white hover:border-white/50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {autoOrbit ? (
                      <>
                        <Pause className="h-3 w-3 text-[#5B7CFA]" aria-hidden="true" />
                        <span>Orbit</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                        <span>Paused</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      manualOverrideRef.current = false;
                      setResetSignal((n) => n + 1);
                    }}
                    aria-label="Reset 3D camera"
                    className="inline-flex items-center gap-1 border border-white/[0.18] bg-black px-2 py-1.5 font-mono text-[10px] xl:text-[10.5px] text-[#9A9A9A] hover:text-white hover:border-white/50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* 100% Unobstructed Interactive 3D Morph Viewport */}
              <div className="relative h-[360px] sm:h-[400px] lg:h-[420px] w-full bg-[#020203]">
                <PipelineStageCanvas
                  pipelineStateRef={pipelineStateRef}
                  shaderPreset={shaderPreset}
                  explodeAmount={explodeAmount}
                  autoOrbit={autoOrbit}
                  resetSignal={resetSignal}
                />

                {/* Minimal Non-Obstructing Corner Legend */}
                <div className="pointer-events-none absolute top-3 left-3 webgl-hud-surface px-2.5 py-1 font-mono text-[10px] text-[#B5B5B5]">
                  <span>{currentChapter.topologyLabel}</span>
                  <span aria-hidden="true" className="mx-1.5 text-white/30">
                    ·
                  </span>
                  <span className="text-[#5B7CFA] tabular-nums">
                    morph {morphValue.toFixed(2)}
                  </span>
                </div>
                <div className="pointer-events-none hidden sm:block absolute bottom-3 right-3 webgl-hud-surface px-2.5 py-1 font-mono text-[10px] text-[#7A7A7A]">
                  Drag canvas to orbit 360°
                </div>
              </div>

              {/* Interactive Bottom 3D Sculpting Dock (Zero Clipping / Zero Overlap) */}
              <div className="webgl-hud-surface border-x-0 border-b-0 border-t border-white/[0.16] p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  {/* Continuous Morph Scrub Slider */}
                  <label className="md:col-span-6 flex flex-col gap-1.5">
                    <span className="flex items-center justify-between font-mono text-[11px] text-[#9A9A9A]">
                      <span>Geometry Morph</span>
                      <span className="text-white tabular-nums">{morphValue.toFixed(2)} / 3.00</span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={3}
                      step={0.01}
                      value={morphValue}
                      aria-label="Morph topology slider"
                      onChange={(e) => handleManualMorphScrub(parseFloat(e.target.value))}
                      className="w-full accent-[#5B7CFA] cursor-pointer"
                    />
                  </label>

                  {/* Alpha Scatter / Explode Slider */}
                  <label className="md:col-span-6 flex flex-col gap-1.5">
                    <span className="flex items-center justify-between font-mono text-[11px] text-[#9A9A9A]">
                      <span>Alpha Dispersion</span>
                      <span className="text-[#34D399] tabular-nums">
                        {Math.round(explodeAmount * 100)}%
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.02}
                      value={explodeAmount}
                      aria-label="Alpha particle dispersion"
                      onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                      className="w-full accent-[#34D399] cursor-pointer"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-3">
                  <span className="font-mono text-[11px] text-[#9A9A9A]">Render Pass</span>
                  <div
                    className="inline-flex max-w-full flex-wrap border border-white/[0.18] bg-black"
                    role="group"
                    aria-label="Live shader mode"
                  >
                    {SHADER_PRESETS.map((preset) => {
                      const selected = shaderPreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setShaderPreset(preset.id)}
                          className={`px-3 py-1.5 font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer border-r last:border-r-0 border-white/[0.14] ${
                            selected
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

                {/* Bottom Metrics Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/[0.12] border-t border-white/[0.12] pt-3 text-[11px]">
                  <div className="pr-3">
                    <div className="font-mono text-[10px] text-[#737373]">Active Backend</div>
                    <div className="mt-0.5 font-mono text-white leading-snug">
                      {currentChapter.gpuBackendLabel}
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="font-mono text-[10px] text-[#737373]">Topology</div>
                    <div
                      className="mt-0.5 font-mono text-[#5B7CFA] leading-snug"
                      data-testid="active-shader-mode"
                    >
                      {currentChapter.topologyLabel}
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="font-mono text-[10px] text-[#737373]">Frame Pacing</div>
                    <div className="mt-0.5 font-mono text-white tabular-nums leading-snug">
                      {currentChapter.frameBudgetMs.toFixed(1)} ms / 8.3 ms
                    </div>
                  </div>
                  <div className="pl-3">
                    <div className="font-mono text-[10px] text-[#737373]">Batched Passes</div>
                    <div className="mt-0.5 font-mono text-white tabular-nums leading-snug">
                      {currentChapter.drawCalls} calls
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
