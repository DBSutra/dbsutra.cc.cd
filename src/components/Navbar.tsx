import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  Box,
  ChevronDown,
  Cpu,
  Database,
  FileCheck2,
  HelpCircle,
  Layers,
  Lock,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  RELEASE_VERSION,
  SHA256SUMS_URL,
  GITHUB_REPO_URL,
  GITHUB_RELEASE_URL,
  type DetectedEnvironment,
} from '../utils/osDetect';

interface NavbarProps {
  env: DetectedEnvironment;
  onNavigate: (sectionId: string) => void;
}

type MegaMenuId = 'systems' | 'resources';

interface MegaItem {
  title: string;
  description: string;
  sectionId?: string;
  href: string;
  icon: typeof Cpu;
  accent?: string;
}

const MEGA_MENUS: Record<
  MegaMenuId,
  {
    col1Heading: string;
    col1Items: MegaItem[];
    col2Heading: string;
    col2Items: MegaItem[];
    spotlightEyebrow: string;
    spotlightTitle: string;
    spotlightActionLabel: string;
    spotlightTarget: string;
  }
> = {
  systems: {
    col1Heading: 'Database Workbench',
    col1Items: [
      {
        title: '8 Native Wire Drivers',
        description: 'PostgreSQL, MySQL, MongoDB, ClickHouse, SQLite, Valkey, Redis & Turso.',
        sectionId: 'engines',
        href: '#engines',
        icon: Database,
        accent: 'text-[#5B7CFA]',
      },
      {
        title: 'UI & Zero-Trust Security',
        description: 'Custom split panes, Vim chords, OS Keychain vaults & Ed25519 SSH.',
        sectionId: 'security',
        href: '#security',
        icon: Lock,
        accent: 'text-[#34D399]',
      },
      {
        title: '3D Morphing Pipeline',
        description: 'Interactive GPU vertex arena from wire parser to encrypted vault.',
        sectionId: 'pipeline',
        href: '#pipeline',
        icon: Layers,
        accent: 'text-white',
      },
    ],
    col2Heading: 'Engine & Benchmarks',
    col2Items: [
      {
        title: 'Native GPUI Engine Core',
        description: 'Zero-copy row streaming over Metal 3, Vulkan 1.3 & DirectX 12.',
        sectionId: 'architecture',
        href: '#architecture',
        icon: Cpu,
        accent: 'text-[#5B7CFA]',
      },
      {
        title: '42 MB Memory Telemetry',
        description: 'Measured idle RAM & launch latency vs Electron & JVM clients.',
        sectionId: 'benchmarks',
        href: '#benchmarks',
        icon: Cpu,
        accent: 'text-[#34D399]',
      },
    ],
    spotlightEyebrow: 'Universal DB Core',
    spotlightTitle: 'Connect to SQL, OLAP, document, and RESP3 engines inside a 42 MB Rust shell.',
    spotlightActionLabel: 'Inspect 8 DB engines',
    spotlightTarget: 'engines',
  },
  resources: {
    col1Heading: 'Open Source',
    col1Items: [
      {
        title: 'Rust Driver & UI Crates',
        description: 'Inspect dbsutra-wire, dbsutra-vault, dbsutra-gpui, and WGSL shaders.',
        sectionId: 'crates',
        href: '#crates',
        icon: Box,
        accent: 'text-[#5B7CFA]',
      },
      {
        title: 'Ownership & Privacy Charter',
        description: 'Apache-2.0 & MIT licensed with air-gap mode and zero phone-home.',
        sectionId: 'ownership',
        href: '#ownership',
        icon: ShieldCheck,
        accent: 'text-[#34D399]',
      },
      {
        title: 'Technical FAQ',
        description: 'Answers on connection pooling, SSH bastions, WGSL themes & drivers.',
        sectionId: 'faq',
        href: '#faq',
        icon: HelpCircle,
        accent: 'text-white',
      },
    ],
    col2Heading: 'Verification & Builds',
    col2Items: [
      {
        title: 'All Platform Installers',
        description: 'Native binaries for macOS, Linux, and Windows (v0.1.0-beta.1).',
        sectionId: 'download',
        href: '#download',
        icon: ArrowDownToLine,
        accent: 'text-[#5B7CFA]',
      },
      {
        title: 'SHA256SUMS.txt',
        description: 'Verify official release SHA-256 build digests.',
        href: SHA256SUMS_URL,
        icon: FileCheck2,
        accent: 'text-[#34D399]',
      },
    ],
    spotlightEyebrow: `Beta v${RELEASE_VERSION}`,
    spotlightTitle: 'Auto-detected installers ready for macOS Apple Silicon, Linux, and Windows.',
    spotlightActionLabel: 'Open downloads matrix',
    spotlightTarget: 'download',
  },
};

export { GITHUB_REPO_URL, GITHUB_RELEASE_URL };

const NAV_CELLS: (
  | { kind: 'mega'; id: MegaMenuId; label: string }
  | { kind: 'link'; id: string; label: string }
)[] = [
  { kind: 'mega', id: 'systems', label: 'Systems' },
  { kind: 'link', id: 'engines', label: 'Engines' },
  { kind: 'link', id: 'security', label: 'Security' },
  { kind: 'link', id: 'pipeline', label: 'Pipeline' },
  { kind: 'mega', id: 'resources', label: 'Resources' },
];

export function Navbar({ env, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number>(0);
  const navRootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRootRef.current && !navRootRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
      window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const scheduleClose = () => {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const cancelClose = () => {
    window.clearTimeout(closeTimerRef.current);
  };

  const handleNavigate = (sectionId?: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (sectionId) {
      onNavigate(sectionId);
    }
  };

  const activeMega = openMenu ? MEGA_MENUS[openMenu] : null;

  return (
    <div ref={navRootRef} onMouseLeave={scheduleClose} onMouseEnter={cancelClose}>
      <header
        id="site-nav"
        className={`fixed top-0 inset-x-0 z-50 h-[48px] border-b transition-colors duration-150 ${
          scrolled || openMenu
            ? 'bg-black/95 border-white/[0.18] backdrop-blur-md'
            : 'bg-black/90 border-white/[0.14] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1120px] items-stretch justify-between gap-8 border-x border-white/[0.14]">
          {/* Zone 1: Crisp architectural wordmark cell */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('top');
            }}
            className="flex items-center gap-2.5 border-r border-white/[0.14] px-5 font-mono text-sm font-bold tracking-[0.16em] uppercase text-white whitespace-nowrap shrink-0 hover:bg-white/[0.04] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B7CFA]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="22" height="22" stroke="#FFFFFF" strokeWidth="1.75" />
              <path
                d="M7 6V18M7 6H12.5C15.5 6 17.5 8.2 17.5 12C17.5 15.8 15.5 18 12.5 18H7"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <rect x="19" y="19" width="4" height="4" fill="#5B7CFA" />
            </svg>
            <span>DBSUTRA</span>
          </a>

          {/* Zone 2: 5 concise single-line nav items with ArtCraft block inversion + mega menu triggers */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-stretch gap-1 font-mono text-xs text-[#9A9A9A]"
          >
            {NAV_CELLS.map((cell) => {
              if (cell.kind === 'mega') {
                const isOpen = openMenu === cell.id;
                return (
                  <button
                    key={cell.id}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mega-${cell.id}`}
                    onMouseEnter={() => {
                      cancelClose();
                      setOpenMenu(cell.id);
                    }}
                    onClick={() => setOpenMenu(isOpen ? null : cell.id)}
                    className={`group flex h-full items-center px-2.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B7CFA] ${
                      isOpen ? 'text-white' : 'text-[#9A9A9A] hover:text-white'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-1 transition-colors ${
                        isOpen
                          ? 'bg-white text-black font-semibold'
                          : 'group-hover:bg-white group-hover:text-black'
                      }`}
                    >
                      <span>{cell.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3 w-3 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                );
              }

              return (
                <a
                  key={cell.id}
                  href={`#${cell.id}`}
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenMenu(null);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(cell.id);
                  }}
                  className="group flex h-full items-center px-2.5 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B7CFA]"
                >
                  <span className="px-2 py-1 transition-colors group-hover:bg-white group-hover:text-black">
                    {cell.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single sharp primary action CTA + mobile drawer toggle */}
          <div className="flex items-stretch shrink-0">
            <a
              href="#download"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('download');
              }}
              className="hidden md:inline-flex items-center gap-2 border-l border-white/[0.14] bg-white px-5 font-mono text-xs font-semibold text-black transition-colors duration-150 hover:bg-[#E5E5E5] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B7CFA]"
            >
              <ArrowDownToLine className="h-3.5 w-3.5 text-[#5B7CFA]" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex md:hidden h-full w-12 items-center justify-center border-l border-white/[0.14] bg-black text-white transition-colors duration-150 hover:bg-white hover:text-black active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B7CFA]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Architectural Mega Menu Panel */}
        <AnimatePresence>
          {openMenu && activeMega && (
            <motion.div
              id={`mega-${openMenu}`}
              role="region"
              aria-label={`${openMenu} menu`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={cancelClose}
              className="hidden md:block border-b border-white/[0.16] bg-black/95 backdrop-blur-md shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
            >
              <div className="mx-auto max-w-[1120px] border-x border-white/[0.14]">
                <div className="grid grid-cols-12 gap-px bg-white/[0.14]">
                  {/* Column 1 */}
                  <div className="col-span-4 bg-black p-6">
                    <p className="hud-label text-[#737373] mb-4">{activeMega.col1Heading}</p>
                    <ul className="space-y-1.5">
                      {activeMega.col1Items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.title}>
                            <a
                              href={item.href}
                              onClick={(e) => {
                                if (item.sectionId) {
                                  e.preventDefault();
                                  handleNavigate(item.sectionId);
                                } else {
                                  setOpenMenu(null);
                                }
                              }}
                              className="group flex items-start gap-3 border border-transparent p-2.5 transition-colors hover:border-white/[0.16] hover:bg-[#070707]"
                            >
                              <Icon
                                className={`mt-0.5 h-4 w-4 shrink-0 ${item.accent || 'text-white'}`}
                                aria-hidden="true"
                              />
                              <div>
                                <div className="font-mono text-xs font-semibold text-white group-hover:text-[#5B7CFA] transition-colors">
                                  {item.title}
                                </div>
                                <div className="mt-0.5 text-xs text-[#8A8A8A] leading-relaxed">
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 2 */}
                  <div className="col-span-4 bg-black p-6">
                    <p className="hud-label text-[#737373] mb-4">{activeMega.col2Heading}</p>
                    <ul className="space-y-1.5">
                      {activeMega.col2Items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.title}>
                            <a
                              href={item.href}
                              onClick={(e) => {
                                if (item.sectionId) {
                                  e.preventDefault();
                                  handleNavigate(item.sectionId);
                                } else {
                                  setOpenMenu(null);
                                }
                              }}
                              className="group flex items-start gap-3 border border-transparent p-2.5 transition-colors hover:border-white/[0.16] hover:bg-[#070707]"
                            >
                              <Icon
                                className={`mt-0.5 h-4 w-4 shrink-0 ${item.accent || 'text-white'}`}
                                aria-hidden="true"
                              />
                              <div>
                                <div className="font-mono text-xs font-semibold text-white group-hover:text-[#5B7CFA] transition-colors">
                                  {item.title}
                                </div>
                                <div className="mt-0.5 text-xs text-[#8A8A8A] leading-relaxed">
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column 3: Architectural Spotlight Cell */}
                  <div className="col-span-4 flex flex-col justify-between bg-[#050505] p-6">
                    <div>
                      <p className="hud-label text-[#5B7CFA]">{activeMega.spotlightEyebrow}</p>
                      <p className="mt-3 font-display text-lg font-medium leading-snug tracking-tight text-white">
                        {activeMega.spotlightTitle}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.12] pt-4">
                      <span className="font-mono text-[11px] text-[#737373]">
                        {env.osLabel} · {env.archLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleNavigate(activeMega.spotlightTarget)}
                        className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 font-mono text-[11px] font-semibold text-black hover:bg-[#E5E5E5] transition-colors cursor-pointer"
                      >
                        <span>{activeMega.spotlightActionLabel}</span>
                        <ArrowRight className="h-3 w-3 text-[#5B7CFA]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Sharp monochrome tactile mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-40 md:hidden bg-black/90 pt-[48px]"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
              className="mx-3 mt-3 max-h-[calc(100svh-72px)] overflow-y-auto border border-white/[0.16] bg-black p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <div>
                  <p className="hud-label text-[#737373] mb-2">Workbench</p>
                  <nav aria-label="Systems navigation" className="divide-y divide-white/[0.1]">
                    {[
                      { id: 'engines', label: '8 Supported DB Engines' },
                      { id: 'security', label: 'UI Customization & Security' },
                      { id: 'architecture', label: 'Native GPUI Architecture' },
                      { id: 'pipeline', label: '3D Morphing Pipeline' },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleNavigate(item.id)}
                        className="flex min-h-[44px] w-full items-center justify-between py-2.5 text-left font-mono text-sm text-white active:text-[#5B7CFA]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="border-t border-white/[0.14] pt-4">
                  <p className="hud-label text-[#737373] mb-2">Resources</p>
                  <nav aria-label="Resources navigation" className="divide-y divide-white/[0.1]">
                    {[
                      { id: 'crates', label: 'Open-Source Crates' },
                      { id: 'ownership', label: 'Ownership Charter' },
                      { id: 'benchmarks', label: 'Silicon Benchmarks' },
                      { id: 'faq', label: 'Technical FAQ' },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleNavigate(item.id)}
                        className="flex min-h-[44px] w-full items-center justify-between py-2.5 text-left font-mono text-sm text-white active:text-[#5B7CFA]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                      </button>
                    ))}
                  </nav>
                </div>
              </div>

              <div className="mt-5 border-t border-white/[0.14] pt-4">
                <a
                  href="#download"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('download');
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-none bg-white px-4 py-3 font-mono text-xs font-semibold text-black active:scale-[0.98] transition-transform"
                >
                  <ArrowDownToLine className="h-4 w-4 text-[#5B7CFA]" aria-hidden="true" />
                  <span>
                    Download for {env.osLabel} ({env.archLabel})
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
