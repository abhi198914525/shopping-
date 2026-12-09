import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { Product } from '../types/store';

interface HeroSectionProps {
  featuredProduct: Product;
  onExploreCollection: () => void;
  onQuickViewProduct: (product: Product) => void;
}

export function HeroSection({
  featuredProduct,
  onExploreCollection,
  onQuickViewProduct,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="max-w-[1320px] mx-auto px-6 lg:px-10 pt-8 pb-12 lg:pt-12 lg:pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
          <div className="space-y-6">
            <p className="text-xs font-medium tracking-wider text-[var(--text-muted)]">
              Autumn / Winter ’26 Capsule · Curated by Myntra
            </p>

            <h1
              className="font-display font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08]"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Tailored Silhouettes for Modern Wardrobes
            </h1>

            <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-md">
              Architectural flax tailoring, 22-momme mulberry silk, and Japanese shuttle-loomed
              cotton—edited for enduring form and everyday ease.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onQuickViewProduct(featuredProduct)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Shop Campaign Look
              </button>
            </div>
          </div>

          {/* Quiet Key Highlights Row (Unboxed Typographic Discipline) */}
          <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-[var(--border-hairline)]">
            <div>
              <p className="font-mono-tabular text-sm font-medium text-[var(--text-primary)]">
                24h Dispatch
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Across 19,000+ pincodes</p>
            </div>
            <div>
              <p className="font-mono-tabular text-sm font-medium text-[var(--text-primary)]">
                100% Authentic
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Mill-verified provenance</p>
            </div>
            <div>
              <p className="font-mono-tabular text-sm font-medium text-[var(--text-primary)]">
                14-Day Exchange
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Doorstep pickup & COD</p>
            </div>
          </div>
        </div>

        {/* Campaign Visual Column */}
        <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-hairline)] min-h-[340px] lg:min-h-[520px]">
          <ResilientImage
            src={featuredProduct.image}
            alt={featuredProduct.imageAlt}
            className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
          />

          {/* Measured contrast scrim for campaign look button */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute bottom-0 inset-x-0 p-6 flex flex-wrap items-end justify-between gap-4">
            <div className="text-white">
              <p className="text-xs text-white/80 tracking-wide">
                Featured Ensemble · {featuredProduct.brand}
              </p>
              <p className="text-base font-semibold mt-0.5">{featuredProduct.name}</p>
            </div>
            <button
              type="button"
              onClick={() => onQuickViewProduct(featuredProduct)}
              className="px-4 py-2 text-xs font-semibold bg-white text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              View Piece · ₹{featuredProduct.price.toLocaleString('en-IN')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
