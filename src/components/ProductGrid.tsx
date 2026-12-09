import { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { Product } from '../types/store';

interface ProductGridProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product, selectedColorName?: string) => void;
  onQuickAdd: (product: Product, size: string, colorName: string, colorHex: string) => void;
  onResetFilters: () => void;
}

export function ProductGrid({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onResetFilters,
}: ProductGridProps) {
  const [selectedColorByProduct, setSelectedColorByProduct] = useState<Record<string, number>>({});

  if (products.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="font-display text-xl text-[var(--text-primary)]">
          No garments matched your filter criteria
        </p>
        <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
          Try clearing your search query or exploring another category in the Autumn / Winter ’26
          capsule.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="px-5 py-2.5 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] rounded-md transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-8">
      {products.map((product) => {
        const isWishlisted = wishlistIds.includes(product.id);
        const colorIdx = selectedColorByProduct[product.id] ?? 0;
        const activeColor = product.colors[colorIdx] ?? product.colors[0];
        const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);

        return (
          <article
            key={product.id}
            className="group flex flex-col rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] overflow-hidden transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
          >
            {/* Image Container (Uniform 4:3 Ratio) */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
              <button
                type="button"
                onClick={() => onSelectProduct(product, activeColor.name)}
                className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]"
                aria-label={`Inspect ${product.name}`}
              >
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </button>

              {/* Wishlist Action */}
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? `Remove ${product.name} from saved` : `Save ${product.name}`}
                aria-pressed={isWishlisted}
                className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)]/90 backdrop-blur-sm border border-[var(--border-hairline)] text-[var(--text-primary)] hover:scale-105 transition-transform cursor-pointer"
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.75}
                  fill={isWishlisted ? 'var(--accent)' : 'none'}
                  color={isWishlisted ? 'var(--accent)' : 'currentColor'}
                />
              </button>

              {/* Quick-Add Size Bar on Hover / Focus-Within */}
              <div className="absolute inset-x-3 bottom-3 p-2.5 rounded-lg bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-hairline)] opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[var(--text-muted)] whitespace-nowrap">
                    Quick Add
                  </span>
                  <div className="flex items-center gap-1 overflow-x-auto">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() =>
                          onQuickAdd(product, size, activeColor.name, activeColor.hex)
                        }
                        className="px-2 py-1 text-[11px] font-mono-tabular font-medium rounded bg-[var(--bg-elevated)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card Body: Strict Uniform Field Order */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                {/* Quiet Unboxed Metadata Line (Zero Pill Badges) */}
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="uppercase tracking-wider font-medium truncate">
                    {product.brand} · {product.subCategory}
                  </span>
                  {product.editorialNote && (
                    <span className="text-[var(--text-secondary)] font-medium whitespace-nowrap shrink-0">
                      {product.editorialNote}
                    </span>
                  )}
                </div>

                {/* Product Name */}
                <h3 className="text-base font-semibold text-[var(--text-primary)] leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product, activeColor.name)}
                    className="text-left hover:underline underline-offset-4 cursor-pointer"
                  >
                    {product.name}
                  </button>
                </h3>
              </div>

              {/* Price + Rating + Interactive Swatches */}
              <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] line-through">
                      ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-medium text-[var(--accent)]">
                      {discountPct}% off
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                    <Star
                      className="w-3.5 h-3.5 text-[var(--text-primary)] fill-[var(--text-primary)]"
                      strokeWidth={1.5}
                    />
                    <span className="font-medium text-[var(--text-primary)]">{product.rating}</span>
                    <span>({product.reviewCount})</span>
                  </div>
                </div>

                {/* Color Swatch Picker */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2" role="group" aria-label={`Color options for ${product.name}`}>
                    {product.colors.map((color, idx) => {
                      const active = idx === colorIdx;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          title={color.name}
                          aria-label={`Select ${color.name}`}
                          aria-pressed={active}
                          onClick={() =>
                            setSelectedColorByProduct((prev) => ({ ...prev, [product.id]: idx }))
                          }
                          className={`w-5 h-5 rounded-full transition-transform cursor-pointer ${
                            active
                              ? 'ring-2 ring-offset-2 ring-[var(--text-primary)] ring-offset-[var(--bg-surface)] scale-105'
                              : 'border border-black/20 hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      );
                    })}
                  </div>
                  <span className="text-xs text-[var(--text-muted)] truncate">
                    {activeColor.name}
                  </span>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
