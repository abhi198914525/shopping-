import { X } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onSelectCategory: (cat: ProductCategory) => void;
  showBanner: boolean;
  onDismissBanner: () => void;
}

export function Header({
  bagCount,
  onOpenBag,
  onSelectCategory,
  showBanner,
  onDismissBanner,
}: HeaderProps) {
  const handleNavCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {showBanner && (
        <div className="w-full h-9 px-4 flex items-center justify-between text-xs bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-b border-[var(--border-hairline)]">
          <div className="w-6 shrink-0" aria-hidden="true" />
          <p className="truncate text-center tracking-wide">
            Complimentary express shipping above ₹999 · Use code{' '}
            <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
              ATELIER15
            </span>{' '}
            for 15% off
          </p>
          <button
            type="button"
            onClick={onDismissBanner}
            aria-label="Dismiss announcement"
            className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 w-full bg-[var(--bg-canvas)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            Myntra Atelier
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-muted)]"
          >
            <button
              type="button"
              onClick={() => handleNavCategory('All')}
              className="hover:text-[var(--text-primary)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('Women')}
              className="hover:text-[var(--text-primary)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('Men')}
              className="hover:text-[var(--text-primary)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('Footwear')}
              className="hover:text-[var(--text-primary)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              Footwear
            </button>
            <a
              href="#atelier-archive"
              className="hover:text-[var(--text-primary)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Craftsmanship
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={onOpenBag}
            className="px-4 py-2 text-xs font-semibold tracking-wide bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Bag ({bagCount})
          </button>
        </div>
      </header>
    </>
  );
}
