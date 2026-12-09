import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import type { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemoveWishlist: (productId: string) => void;
  onMoveToBag: (product: Product, size: string, colorName: string, colorHex: string) => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  products,
  onRemoveWishlist,
  onMoveToBag,
}: WishlistDrawerProps) {
  const [sizeChoice, setSizeChoice] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[var(--bg-surface)] text-[var(--text-primary)] border-l border-[var(--border-hairline)] flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold tabular-nums">
            Saved Wardrobe ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {savedProducts.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="font-display text-lg">No saved garments yet</p>
              <p className="text-sm text-[var(--text-muted)]">
                Select the heart icon on any piece to curate your personal edit.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => {
              const selectedSize = sizeChoice[product.id] ?? product.sizes[0];
              const defaultColor = product.colors[0];

              return (
                <div
                  key={product.id}
                  className="flex gap-4 pb-5 border-b border-[var(--border-hairline)] last:border-0"
                >
                  <div className="w-24 h-20 rounded-md overflow-hidden bg-[var(--bg-elevated)] shrink-0">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                          {product.brand}
                        </p>
                        <p className="text-sm font-semibold truncate">{product.name}</p>
                        <p className="text-xs font-semibold tabular-nums mt-0.5">
                          ₹{product.price.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[var(--text-muted)] hover:text-[var(--accent)] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={selectedSize}
                        onChange={(e) =>
                          setSizeChoice((prev) => ({ ...prev, [product.id]: e.target.value }))
                        }
                        aria-label={`Select size for ${product.name}`}
                        className="px-2.5 py-1.5 text-xs font-mono-tabular rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] cursor-pointer"
                      >
                        {product.sizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          onMoveToBag(product, selectedSize, defaultColor.name, defaultColor.hex);
                          onRemoveWishlist(product.id);
                        }}
                        className="flex-1 py-1.5 px-3 text-xs font-semibold rounded bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Move to Bag
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
