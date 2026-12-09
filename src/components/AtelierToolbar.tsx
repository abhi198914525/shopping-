import { useEffect, useRef } from 'react';
import { Heart, Search, X } from 'lucide-react';
import { THEME_OPTIONS } from '../data/catalog';
import type { ProductCategory, SortOption, ThemeId } from '../types/store';

interface AtelierToolbarProps {
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  activeTheme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  resultCount: number;
}

const CATEGORIES: ProductCategory[] = ['All', 'Women', 'Men', 'Footwear', 'Accessories'];

export function AtelierToolbar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  wishlistCount,
  onOpenWishlist,
  activeTheme,
  onThemeChange,
  resultCount,
}: AtelierToolbarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="space-y-4 pb-8 border-b border-[var(--border-hairline)]">
      {/* Row 1: Section Title + Theme Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
            01. Curated Edition
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1 tabular-nums">
            Showing {resultCount} {resultCount === 1 ? 'silhouette' : 'silhouettes'} · Ready for dispatch
          </p>
        </div>

        {/* Premium Theme Switcher + Wishlist Trigger */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Select storefront theme"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)]"
          >
            {THEME_OPTIONS.map((t) => {
              const selected = activeTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onThemeChange(t.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: t.accent }}
                    aria-hidden="true"
                  />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenWishlist}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <Heart
              className="w-3.5 h-3.5"
              strokeWidth={1.75}
              fill={wishlistCount > 0 ? 'var(--accent)' : 'none'}
              color={wishlistCount > 0 ? 'var(--accent)' : 'currentColor'}
            />
            <span>Saved ({wishlistCount})</span>
          </button>
        </div>
      </div>

      {/* Row 2: Category Segmented Tabs + Search + Sort */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
        <div
          role="tablist"
          aria-label="Filter by category"
          className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-elevated)] overflow-x-auto"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-64">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search fabrics, brands… (/)"
              aria-label="Search products"
              className="w-full pl-9 pr-8 py-2 text-sm rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Select */}
          <label className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] shrink-0">
            <span className="whitespace-nowrap">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="px-3 py-2 text-xs font-medium rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
