import { Plus } from 'lucide-react';
import { SectionEyebrow, SectionShell } from './SectionShell';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which databases and protocols are natively supported without plugins?',
    answer:
      'Out of the box, DBSutra compiles dedicated async Rust drivers for PostgreSQL, MySQL, MongoDB, ClickHouse, SQLite (plus SQLCipher), Valkey, Redis, and Turso / libSQL. Every protocol speaks its native binary or RESP3 format directly over tokio + rustls.',
  },
  {
    question: 'How does DBSutra stay around 42 MB of RAM compared to DataGrip or Electron clients?',
    answer:
      'DBSutra ships zero JVM and zero embedded browser engine. Query result tables virtualize rows straight into a compact Rust arena, and GPUI renders only the visible cells in batched hardware draw calls.',
  },
  {
    question: 'How customizable is the UI, frontend workspace, and keyboard workflow?',
    answer:
      'Everything from split-pane topologies, Vim/Emacs/custom chord keymaps, connection-frame warning stripes, row density, typography, and WGSL surface themes configures declaratively in ~/.config/dbsutra/dbsutra.toml with live hot-reload.',
  },
  {
    question: 'How are database credentials, SSH keys, and production tables protected?',
    answer:
      'Passwords and TLS certificates never hit disk in plaintext: DBSutra stores secrets strictly inside macOS Keychain, Linux SecretService, or Windows Credential Manager, runs SSH bastions in memory, and supports per-connection Read-Only Locks and mutation confirmation diffs.',
  },
  {
    question: 'Does DBSutra phone home or send queries through cloud telemetry servers?',
    answer:
      'Never. DBSutra runs 100% locally and works completely air-gapped out of the box. Every release binary is reproducible and verifiable via published SHA-256 digests and Sigstore Cosign attestations.',
  },
  {
    question: 'Can my team inspect or extend DBSutra crates under an open-source license?',
    answer:
      'Yes. All core database codecs, vault cryptography, and GPUI panels are dual-licensed under Apache-2.0—free for individuals, startups, and regulated enterprises.',
  },
];

export function FaqSection() {
  return (
    <SectionShell id="faq" rulerLabel="FAQ">
      <SectionEyebrow
        index="08"
        label="Technical FAQ"
        annotation="Databases, security & customization answers"
      />

      <div className="px-5 py-16 sm:px-6 md:px-10 md:py-20">
        <h2
          data-reveal
          className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
        >
          Questions engineers ask before switching their primary DB client.
        </h2>
      </div>

      <div className="flex flex-col gap-px border-t border-white/[0.14] bg-white/[0.14]">
        {FAQ_ITEMS.map((item, idx) => (
          <details key={item.question} className="group bg-black">
            <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-6 sm:px-6 lg:px-10 [&::-webkit-details-marker]:hidden hover:bg-[#060606] transition-colors">
              <span className="hud-label w-8 shrink-0 text-[#5B7CFA] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 font-display text-base sm:text-lg font-medium tracking-[-0.015em] text-white">
                {item.question}
              </span>
              <Plus
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#737373] transition-transform duration-150 group-open:rotate-45 group-open:text-[#5B7CFA]"
              />
            </summary>
            <p className="max-w-3xl px-5 pb-7 pl-17 text-sm leading-relaxed text-[#9A9A9A] sm:px-6 sm:pl-[4.5rem] lg:px-10 lg:pl-[5.5rem]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
