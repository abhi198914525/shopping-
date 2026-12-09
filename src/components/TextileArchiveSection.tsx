import { useState } from 'react';
import { TEXTILE_ARCHIVE } from '../data/catalog';

export function TextileArchiveSection() {
  const [activeId, setActiveId] = useState(TEXTILE_ARCHIVE[0].id);
  const current = TEXTILE_ARCHIVE.find((t) => t.id === activeId) ?? TEXTILE_ARCHIVE[0];

  return (
    <section
      id="atelier-archive"
      className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 lg:py-20 border-t border-[var(--border-hairline)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Material Narrative & Interactive Tabs */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Atelier Material Provenance
            </p>
            <h2
              className="font-display text-2xl lg:text-3xl font-semibold text-[var(--text-primary)] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              02. Craftsmanship & Textile Archive
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Textile archive stories"
            className="flex flex-wrap gap-2"
          >
            {TEXTILE_ARCHIVE.map((item, idx) => {
              const active = item.id === activeId;
              const shortLabels = ['Normandy Flax', 'Japanese Selvedge', 'Goodyear Calfskin'];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {shortLabels[idx]}
                </button>
              );
            })}
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">{current.title}</h3>
              <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                {current.origin}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {current.summary}
            </p>

            <dl className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--border-hairline)]">
              {current.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="text-xs text-[var(--text-muted)]">{m.label}</dt>
                  <dd className="font-mono-tabular text-xs sm:text-sm font-medium text-[var(--text-primary)] mt-1">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right: Custom Architectural Garment Drafting Schematic (Bespoke Inline SVG) */}
        <div className="lg:col-span-6 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-8 flex items-center justify-center min-h-[320px]">
          {activeId === 'linen' && (
            <svg
              viewBox="0 0 420 260"
              className="w-full max-w-[400px] h-auto text-[var(--text-primary)]"
              role="img"
              aria-label="Tailored blazer pattern drafting schematic"
            >
              <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
                <line x1="20" y1="30" x2="400" y2="30" strokeDasharray="3 4" />
                <line x1="20" y1="130" x2="400" y2="130" strokeDasharray="3 4" />
                <line x1="20" y1="230" x2="400" y2="230" strokeDasharray="3 4" />
                <line x1="210" y1="15" x2="210" y2="245" strokeDasharray="3 4" />
              </g>
              {/* Left & Right Tailored Blazer Pattern */}
              <path
                d="M120 45 L175 35 L195 65 L195 220 L110 220 L110 115 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M300 45 L245 35 L225 65 L225 220 L310 220 L310 115 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              {/* Lapel & Horn Buttons */}
              <path d="M175 35 L195 110 L175 110" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
              <path d="M245 35 L225 110 L245 110" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
              <circle cx="182" cy="145" r="3" fill="currentColor" />
              <circle cx="182" cy="180" r="3" fill="currentColor" />
              <circle cx="238" cy="145" r="3" fill="currentColor" />
              <circle cx="238" cy="180" r="3" fill="currentColor" />
              <text x="28" y="22" fontSize="10" fill="currentColor" opacity="0.65" fontFamily="monospace">
                PATTERN BLOCK · HALF-CANVAS 245 GSM
              </text>
            </svg>
          )}

          {activeId === 'selvedge' && (
            <svg
              viewBox="0 0 420 260"
              className="w-full max-w-[400px] h-auto text-[var(--text-primary)]"
              role="img"
              aria-label="Japanese shuttle-loom twill weave structure schematic"
            >
              <g stroke="currentColor" strokeWidth="1.5" opacity="0.75">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <line key={`v-${i}`} x1={90 + i * 40} y1="40" x2={90 + i * 40} y2="220" />
                ))}
                {[0, 1, 2, 3, 4].map((j) => (
                  <line key={`h-${j}`} x1="70" y1={60 + j * 36} x2="350" y2={60 + j * 36} opacity="0.45" />
                ))}
              </g>
              {/* Red-Line Selvedge Edge Accent */}
              <line x1="358" y1="40" x2="358" y2="220" stroke="var(--accent)" strokeWidth="2.5" />
              <line x1="364" y1="40" x2="364" y2="220" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              <text x="28" y="22" fontSize="10" fill="currentColor" opacity="0.65" fontFamily="monospace">
                3×1 RIGHT-HAND TWILL · SELVEDGE EDGE
              </text>
            </svg>
          )}

          {activeId === 'calfskin' && (
            <svg
              viewBox="0 0 420 260"
              className="w-full max-w-[400px] h-auto text-[var(--text-primary)]"
              role="img"
              aria-label="Goodyear welted footwear sole cross-section schematic"
            >
              {/* Upper Silhouette */}
              <path
                d="M70 155 C95 105, 165 75, 225 95 C270 110, 325 130, 355 155 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              {/* Goodyear Welt & Cork Layer */}
              <rect x="65" y="160" width="295" height="12" rx="2" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
              <rect x="70" y="176" width="285" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
              {/* Stacked Heel */}
              <rect x="72" y="190" width="76" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <text x="28" y="22" fontSize="10" fill="currentColor" opacity="0.65" fontFamily="monospace">
                360° GOODYEAR WELT · CORK FOOTBED
              </text>
            </svg>
          )}
        </div>
      </div>
    </section>
  );
}
