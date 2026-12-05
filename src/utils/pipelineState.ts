export interface PipelineChapter {
  id: string;
  indexLabel: string;
  shortLabel: string;
  topologyLabel: string;
  title: string;
  summary: string;
  detail: string;
  shaderMode: 'parse-helix' | 'columnar-cube' | 'torus-stream' | 'vault-geodesic';
  gpuBackendLabel: string;
  frameBudgetMs: number;
  memoryFootprintMb: number;
  drawCalls: number;
  morphTarget: number;
  conduitEnergy: number;
  cameraAzimuth: number;
  cameraElevation: number;
}

export const PIPELINE_CHAPTERS: PipelineChapter[] = [
  {
    id: 'scene-graph',
    indexLabel: '01',
    shortLabel: 'Wire Parser',
    topologyLabel: 'Helical AST Lattice',
    title: 'Zero-Copy Wire Protocol Parser',
    summary: 'Streams binary database frames straight into aligned Rust arenas.',
    detail:
      'PostgreSQL v3 COPY packets, MySQL rows, ClickHouse Native blocks, and RESP3 replies decode directly into contiguous buffers with zero intermediate JSON allocations.',
    shaderMode: 'parse-helix',
    gpuBackendLabel: 'libpq v3 · RESP3 · Native TCP',
    frameBudgetMs: 1.2,
    memoryFootprintMb: 42,
    drawCalls: 11,
    morphTarget: 0.0,
    conduitEnergy: 0.45,
    cameraAzimuth: 0.35,
    cameraElevation: 0.25,
  },
  {
    id: 'metal-vulkan',
    indexLabel: '02',
    shortLabel: 'Vector Arena',
    topologyLabel: 'Columnar Matrix Cube',
    title: 'Virtualized Arrow & Table Arena',
    summary: 'Browse 1,000,000+ rows without DOM bloat or frame drops.',
    detail:
      'Only visible viewport cells enter GPU vertex instances. Sort columns, inspect nested BSON trees, and scroll huge results under 2 ms per frame.',
    shaderMode: 'columnar-cube',
    gpuBackendLabel: 'Rust Arena · SIMD Columnar',
    frameBudgetMs: 1.8,
    memoryFootprintMb: 46,
    drawCalls: 8,
    morphTarget: 1.0,
    conduitEnergy: 0.82,
    cameraAzimuth: 1.25,
    cameraElevation: 0.4,
  },
  {
    id: 'damage-track',
    indexLabel: '03',
    shortLabel: 'SDF Rasterizer',
    topologyLabel: 'Trefoil 120Hz Waveguide',
    title: 'Unified Metal, Vulkan & DX12 Shaders',
    summary: '120Hz hardware surface passes synchronized to display VSync.',
    detail:
      'Subpixel HarfBuzz/CoreText glyph atlases and signed-distance hairlines draw across Metal 3, Vulkan 1.3, and DirectX 12 while drawing zero idle watts.',
    shaderMode: 'torus-stream',
    gpuBackendLabel: 'Metal 3 · Vulkan 1.3 · DX12',
    frameBudgetMs: 2.1,
    memoryFootprintMb: 48,
    drawCalls: 6,
    morphTarget: 2.0,
    conduitEnergy: 1.0,
    cameraAzimuth: 2.15,
    cameraElevation: 0.2,
  },
  {
    id: 'native-binary',
    indexLabel: '04',
    shortLabel: 'Crypto Vault',
    topologyLabel: 'Geodesic Vault Core',
    title: 'Local Keychain & Air-Gapped Security',
    summary: 'Hardware-backed secrets, mTLS & Ed25519 SSH tunnels inside a 15 MB binary.',
    detail:
      'Zero background telemetry, read-only production locks, and XChaCha20-Poly1305 encrypted history keep every database credential strictly on your machine.',
    shaderMode: 'vault-geodesic',
    gpuBackendLabel: 'OS Keychain · TLS 1.3 · SSH',
    frameBudgetMs: 0.9,
    memoryFootprintMb: 39,
    drawCalls: 4,
    morphTarget: 3.0,
    conduitEnergy: 0.72,
    cameraAzimuth: 3.05,
    cameraElevation: 0.34,
  },
];

export interface InterpolatedPipelineState {
  activeIndex: number;
  chapterProgress: number;
  morph: number;
  conduitEnergy: number;
  cameraAzimuth: number;
  cameraElevation: number;
  frameBudgetMs: number;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function clampMorph(value: number): number {
  const maxMorph = PIPELINE_CHAPTERS.length - 1;
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(maxMorph, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function computePipelineStateFromMorph(morphValue: number): InterpolatedPipelineState {
  const clampedMorph = clampMorph(morphValue);
  const maxIdx = PIPELINE_CHAPTERS.length - 1;
  const lowerIdx = Math.min(Math.floor(clampedMorph), maxIdx);
  const upperIdx = Math.min(lowerIdx + 1, maxIdx);
  const localT = lowerIdx === upperIdx ? 0 : clampedMorph - lowerIdx;
  const smoothT = localT * localT * (3 - 2 * localT);
  const from = PIPELINE_CHAPTERS[lowerIdx];
  const to = PIPELINE_CHAPTERS[upperIdx];
  const activeIndex = Math.min(Math.round(clampedMorph), maxIdx);

  return {
    activeIndex,
    chapterProgress: localT,
    morph: lerp(from.morphTarget, to.morphTarget, smoothT),
    conduitEnergy: lerp(from.conduitEnergy, to.conduitEnergy, smoothT),
    cameraAzimuth: lerp(from.cameraAzimuth, to.cameraAzimuth, smoothT),
    cameraElevation: lerp(from.cameraElevation, to.cameraElevation, smoothT),
    frameBudgetMs: Number(lerp(from.frameBudgetMs, to.frameBudgetMs, smoothT).toFixed(2)),
  };
}

export function computePipelineState(scrollProgress: number): InterpolatedPipelineState {
  const clamped = clamp01(scrollProgress);
  const maxIdx = PIPELINE_CHAPTERS.length - 1;
  return computePipelineStateFromMorph(clamped * maxIdx);
}

export function getSnapProgressForChapter(index: number): number {
  const maxIdx = PIPELINE_CHAPTERS.length - 1;
  const clampedIdx = Math.max(0, Math.min(maxIdx, Math.round(index)));
  return clampedIdx / maxIdx;
}
