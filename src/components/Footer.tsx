import type { ProductCategory } from '../types/store';

interface FooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenBag: () => void;
}

export function Footer({ onSelectCategory, onOpenBag }: FooterProps) {
  const jumpToCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Myntra Atelier
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Curated Editorial Fashion Storefront · Bengaluru & Mumbai Design Studios
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[var(--text-muted)]">
          <button
            type="button"
            onClick={() => jumpToCategory('Women')}
            className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Women
          </button>
          <button
            type="button"
            onClick={() => jumpToCategory('Men')}
            className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Men
          </button>
          <button
            type="button"
            onClick={() => jumpToCategory('Footwear')}
            className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Footwear
          </button>
          <button
            type="button"
            onClick={() => jumpToCategory('Accessories')}
            className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Accessories
          </button>
          <button
            type="button"
            onClick={onOpenBag}
            className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Shopping Bag
          </button>
        </nav>

        <p className="text-xs text-[var(--text-muted)]">
          © 2026 Myntra Atelier Demo
        </p>
      </div>
    </footer>
  );
}
