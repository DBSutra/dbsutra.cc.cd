import {
  GITHUB_RELEASE_URL,
  GITHUB_REPO_URL,
  RELEASE_BASE_URL,
  RELEASE_VERSION,
  SHA256SUMS_URL,
} from '../utils/osDetect';

interface SiteFooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_COLUMNS: {
  heading: string;
  links: { label: string; href: string; sectionId?: string; external?: boolean }[];
}[] = [
  {
    heading: 'Workbench',
    links: [
      { label: 'Supported Engines', href: '#engines', sectionId: 'engines' },
      { label: 'UI & Security', href: '#security', sectionId: 'security' },
      { label: 'Engine Architecture', href: '#architecture', sectionId: 'architecture' },
      { label: '3D Pipeline', href: '#pipeline', sectionId: 'pipeline' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'Open-Source Crates', href: '#crates', sectionId: 'crates' },
      { label: 'Ownership Charter', href: '#ownership', sectionId: 'ownership' },
      { label: 'Silicon Benchmarks', href: '#benchmarks', sectionId: 'benchmarks' },
      { label: 'Technical FAQ', href: '#faq', sectionId: 'faq' },
    ],
  },
  {
    heading: 'Downloads',
    links: [
      { label: 'All Platforms', href: '#download', sectionId: 'download' },
      {
        label: 'macOS Universal DMG',
        href: `${RELEASE_BASE_URL}/DBSutra-${RELEASE_VERSION}-universal.dmg`,
        external: true,
      },
      {
        label: 'Linux x86_64 AppImage',
        href: `${RELEASE_BASE_URL}/DBSutra-${RELEASE_VERSION}-x86_64.AppImage`,
        external: true,
      },
      {
        label: 'Windows x64 MSI',
        href: `${RELEASE_BASE_URL}/DBSutra-${RELEASE_VERSION}-x86_64.msi`,
        external: true,
      },
    ],
  },
  {
    heading: 'Verification',
    links: [
      { label: 'GitHub Repository', href: GITHUB_REPO_URL, external: true },
      { label: 'Beta Releases', href: GITHUB_RELEASE_URL, external: true },
      { label: 'SHA256SUMS.txt', href: SHA256SUMS_URL, external: true },
      { label: 'Manifest JSON', href: '/release-manifest.json', external: true },
    ],
  },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/[0.14] bg-black">
      <div className="mx-auto max-w-[1120px] border-x border-white/[0.14]">
        <div className="grid gap-px bg-white/[0.14] md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          {/* Wide Brand Column matching ArtCraft site-footer.tsx */}
          <div className="flex flex-col justify-between bg-black p-6 md:col-span-4 md:p-10 lg:col-span-1">
            <div>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('top');
                }}
                className="inline-flex items-center gap-3 text-white hover:opacity-80 transition-opacity"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect x="1" y="1" width="22" height="22" stroke="#FFFFFF" strokeWidth="1.5" />
                  <path
                    d="M7 6V18M7 6H12.5C15.5 6 17.5 8.2 17.5 12C17.5 15.8 15.5 18 12.5 18H7"
                    stroke="#FFFFFF"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <rect x="19" y="19" width="4" height="4" fill="#5B7CFA" />
                </svg>
                <span className="font-mono text-sm font-bold tracking-[0.16em] uppercase">
                  DBSUTRA
                </span>
              </a>

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9A9A9A]">
                Open-source, 42 MB universal database client built entirely in Rust with GPUI across
                PostgreSQL, MySQL, MongoDB, ClickHouse, SQLite, Valkey, Redis, and Turso.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-1.5">
              <a
                href="mailto:dropmail.amit@gmail.com"
                className="hud-label text-[#737373] hover:text-white transition-colors"
              >
                dropmail.amit@gmail.com
              </a>
              <span className="hud-label text-[#5B7CFA] tabular-nums">
                Release v{RELEASE_VERSION}
              </span>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="bg-black p-6 md:p-8">
              <p className="hud-label text-[#737373]">{col.heading}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.sectionId ? (
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(link.sectionId!);
                        }}
                        className="text-[#9A9A9A] hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="text-[#9A9A9A] hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/[0.14] px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="hud-label text-[#737373]">
            &copy; {new Date().getFullYear()} Amit Anand
          </p>
          <p className="hud-label text-[#737373]">Free &amp; open source · Apache-2.0</p>
        </div>
      </div>
    </footer>
  );
}
