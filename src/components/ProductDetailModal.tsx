import { useEffect, useState } from 'react';
import { Check, Heart, Ruler, Star, Truck, X } from 'lucide-react';
import { SIZE_CHARTS } from '../data/catalog';
import type { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  initialColorName?: string;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, size: string, colorName: string, colorHex: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  initialColorName,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedColorName, setSelectedColorName] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);
  const [pincodeError, setPincodeError] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    const defaultColor =
      product.colors.find((c) => c.name === initialColorName) ?? product.colors[0];
    setSelectedColorName(defaultColor.name);
    setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0]);
    setShowSizeGuide(false);
    setAddedFeedback(false);
    setPincodeError(null);
  }, [product, initialColorName]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor =
    product.colors.find((c) => c.name === selectedColorName) ?? product.colors[0];
  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const currentStock = product.stockBySize[selectedSize] ?? 5;

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPincodeError('Enter a valid 6-digit Indian pincode (e.g. 560001).');
      setPincodeResult(null);
      return;
    }
    setPincodeError(null);
    const metroPrefixes = ['11', '40', '56', '60', '50', '70', '41'];
    const isMetro = metroPrefixes.some((p) => cleaned.startsWith(p));
    setPincodeResult(
      isMetro
        ? `Express delivery by Tomorrow for ${cleaned} · COD & Try-at-Home eligible`
        : `Standard insured delivery in 2–3 days for ${cleaned} · COD eligible`,
    );
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize, activeColor.name, activeColor.hex);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto bg-[var(--bg-surface)] text-[var(--text-primary)] sm:rounded-xl border border-[var(--border-hairline)] shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-4 float-right mr-4 mt-4 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10">
          {/* Left Column: Imagery + Specifications + Optional Size Guide */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Fabric & Construction Spec List */}
            <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Material & Construction
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[var(--text-muted)]">Composition</dt>
                  <dd className="font-medium text-[var(--text-primary)] mt-0.5">
                    {product.specs.composition}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-muted)]">Weight / Build</dt>
                  <dd className="font-medium text-[var(--text-primary)] mt-0.5">
                    {product.specs.weight}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-muted)]">Fit Profile</dt>
                  <dd className="font-medium text-[var(--text-primary)] mt-0.5">
                    {product.specs.fit}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-muted)]">Garment Care</dt>
                  <dd className="font-medium text-[var(--text-primary)] mt-0.5">
                    {product.specs.care}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive Size Chart Table */}
            {showSizeGuide && product.sizeChartType !== 'onesize' && (
              <div className="p-4 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                    Garment Measurements
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(false)}
                    className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Hide
                  </button>
                </div>
                <div className="overflow-x-auto">
                  {product.sizeChartType === 'apparel' ? (
                    <table className="w-full text-xs text-left font-mono-tabular">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                          <th className="py-2 pr-3 font-medium">Size</th>
                          <th className="py-2 pr-3 font-medium">Chest</th>
                          <th className="py-2 pr-3 font-medium">Waist</th>
                          <th className="py-2 pr-3 font-medium">Shoulder</th>
                          <th className="py-2 font-medium">Length</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_CHARTS.apparel.map((row) => (
                          <tr
                            key={row.size}
                            className="border-b border-[var(--border-hairline)] last:border-0"
                          >
                            <td className="py-2 pr-3 font-semibold">{row.size}</td>
                            <td className="py-2 pr-3">{row.chest}</td>
                            <td className="py-2 pr-3">{row.waist}</td>
                            <td className="py-2 pr-3">{row.shoulder}</td>
                            <td className="py-2">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full text-xs text-left font-mono-tabular">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                          <th className="py-2 pr-3 font-medium">UK</th>
                          <th className="py-2 pr-3 font-medium">EU</th>
                          <th className="py-2 pr-3 font-medium">US</th>
                          <th className="py-2 font-medium">Foot Length</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_CHARTS.footwear.map((row) => (
                          <tr
                            key={row.size}
                            className="border-b border-[var(--border-hairline)] last:border-0"
                          >
                            <td className="py-2 pr-3 font-semibold">{row.size}</td>
                            <td className="py-2 pr-3">{row.eu}</td>
                            <td className="py-2 pr-3">{row.us}</td>
                            <td className="py-2">{row.footCm}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Metadata & Rating */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                    {product.brand}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{product.sku}</span>
                </div>

                <h2
                  id="pdp-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] leading-tight"
                >
                  {product.name}
                </h2>

                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] tabular-nums pt-1">
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
                    <Star
                      className="w-3.5 h-3.5 fill-[var(--text-primary)] text-[var(--text-primary)]"
                      strokeWidth={1.5}
                    />
                    {product.rating}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.reviewCount} verified reviews</span>
                </div>
              </div>

              {/* Price Block */}
              <div className="py-4 border-y border-[var(--border-hairline)] space-y-1">
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="text-2xl font-semibold text-[var(--text-primary)]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-[var(--text-muted)] line-through">
                    MRP ₹{product.mrp.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm font-semibold text-[var(--accent)]">
                    ({discountPct}% off)
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)]">Inclusive of all taxes</p>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-muted)]">Color</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {activeColor.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {product.colors.map((color) => {
                    const active = color.name === activeColor.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColorName(color.name)}
                        aria-label={`Select color ${color.name}`}
                        aria-pressed={active}
                        className={`w-8 h-8 rounded-full transition-transform cursor-pointer ${
                          active
                            ? 'ring-2 ring-offset-2 ring-[var(--text-primary)] ring-offset-[var(--bg-surface)] scale-105'
                            : 'border border-black/20 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[var(--text-muted)]">Select Size</span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="font-medium text-[var(--text-secondary)] tabular-nums">
                      {currentStock <= 3
                        ? `Only ${currentStock} left in ${selectedSize}`
                        : `In Stock (${selectedSize})`}
                    </span>
                  </div>

                  {product.sizeChartType !== 'onesize' && (
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide((v) => !v)}
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`min-w-[52px] px-3.5 py-2.5 text-xs font-mono-tabular font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)]'
                            : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Pincode Checker */}
              <form
                onSubmit={handleCheckPincode}
                className="pt-2 space-y-2"
              >
                <label
                  htmlFor="pdp-pincode"
                  className="text-xs font-medium text-[var(--text-muted)] flex items-center gap-1.5"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Check Delivery & Cash on Delivery</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="pdp-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit pincode (e.g. 560001)"
                    className="flex-1 px-3 py-2 text-sm font-mono-tabular rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--text-primary)] placeholder:font-sans placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Check
                  </button>
                </div>
                {pincodeError && (
                  <p className="text-xs text-[var(--accent)] font-medium">{pincodeError}</p>
                )}
                {pincodeResult && (
                  <p className="text-xs text-[var(--text-secondary)] font-medium">
                    {pincodeResult}
                  </p>
                )}
              </form>
            </div>

            {/* Primary Action Row */}
            <div className="sticky bottom-0 sm:static bg-[var(--bg-surface)] pt-4 pb-2 sm:pb-0 border-t border-[var(--border-hairline)] flex items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag · ₹{product.price.toLocaleString('en-IN')}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from saved items' : 'Save item'}
                className="px-4 py-3.5 rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <Heart
                  className="w-4 h-4"
                  fill={isWishlisted ? 'var(--accent)' : 'none'}
                  color={isWishlisted ? 'var(--accent)' : 'currentColor'}
                />
                <span>{isWishlisted ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
