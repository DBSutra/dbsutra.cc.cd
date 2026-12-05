import type { ReactNode } from 'react';

interface SectionShellProps {
  id?: string;
  rulerLabel?: string;
  children: ReactNode;
  className?: string;
  ticks?: boolean;
  isHero?: boolean;
}

/**
 * Contained architectural section frame shared across the entire landing page:
 * - Full-bleed top hairline rule (`[data-draw-rule]`) that draws across cleanly
 * - Continuous `max-w-[1280px] border-x border-white/[0.14]` side datum rails
 * - Half-crosshair ticks (`[data-draw-tick]`) straddling the top rail intersections
 * - `data-section` & `data-label` hooks consumed by ScrollRuler & HeadingFlow
 */
export function SectionShell({
  id,
  rulerLabel,
  children,
  className = '',
  ticks = true,
  isHero = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-choreo
      data-section={rulerLabel ? id || 'section' : undefined}
      data-label={rulerLabel}
      data-hero-section={isHero ? 'true' : undefined}
      className={`relative overflow-x-clip bg-black ${className}`}
    >
      <span
        aria-hidden="true"
        data-draw-rule
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-white/[0.14]"
      />
      <div className="relative mx-auto max-w-[1120px] border-x border-white/[0.14]">
        {ticks && (
          <>
            <span
              aria-hidden="true"
              data-draw-tick
              className="tick tick-half z-[31] -top-[5px] -left-[6px]"
            />
            <span
              aria-hidden="true"
              data-draw-tick
              className="tick tick-half z-[31] -top-[5px] -right-[6px]"
            />
          </>
        )}
        {children}
      </div>
    </section>
  );
}

interface SectionEyebrowProps {
  index: string;
  label: string;
  annotation?: string;
}

/**
 * Sticky frosted architectural eyebrow band (`top-[48px]`, pushes cleanly away
 * when the next section arrives) mirroring ArtCraft's chapter index strip.
 */
export function SectionEyebrow({ index, label, annotation }: SectionEyebrowProps) {
  return (
    <div
      data-draw-eyebrow
      className="sticky top-[48px] z-30 border-y border-white/[0.14] bg-black/75 backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-2.5 sm:px-6 lg:px-10">
        <p className="hud-label text-[#A3A3A3]">
          <span className="text-[#5B7CFA] tabular-nums">{index}</span>
          <span aria-hidden="true" className="mx-2 text-white/25">
            /
          </span>
          <span className="text-white">{label}</span>
        </p>
        {annotation && (
          <p className="hud-label hidden text-[#737373] sm:block">{annotation}</p>
        )}
      </div>
    </div>
  );
}
