import { useEffect, useMemo, useState } from 'react';
import { AtelierToolbar } from './components/AtelierToolbar';
import { BagDrawer } from './components/BagDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import { TextileArchiveSection } from './components/TextileArchiveSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CATALOG_PRODUCTS } from './data/catalog';
import type { BagItem, Product, ProductCategory, SortOption, ThemeId } from './types/store';

const STORAGE_KEYS = {
  theme: 'myntra-atelier-theme',
  bag: 'myntra-atelier-bag',
  wishlist: 'myntra-atelier-wishlist',
};

const DEFAULT_BAG: BagItem[] = [
  {
    key: 'kurabo-selvedge-overshirt::M::Charcoal Slate',
    productId: 'kurabo-selvedge-overshirt',
    size: 'M',
    colorName: 'Charcoal Slate',
    colorHex: '#282C30',
    quantity: 1,
  },
];

function loadInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'midnight' || saved === 'stone' || saved === 'sage') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'midnight';
}

function loadInitialBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bag);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage access issues
  }
  return DEFAULT_BAG;
}

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.wishlist);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage access issues
  }
  return ['sage-blockprint-cotton-kurta', 'offwhite-court-sneakers'];
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(loadInitialTheme);
  const [bagItems, setBagItems] = useState<BagItem[]>(loadInitialBag);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadInitialWishlist);

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showBanner, setShowBanner] = useState(true);

  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    colorName?: string;
  } | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync theme attribute & Tailwind .dark class
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'midnight') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bagItems));
    } catch {
      // ignore
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CATALOG_PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.subCategory.toLowerCase().includes(query) ||
        item.specs.composition.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (
    product: Product,
    size: string,
    colorName: string,
    colorHex: string,
  ) => {
    const key = `${product.id}::${size}::${colorName}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          size,
          colorName,
          colorHex,
          quantity: 1,
        },
      ];
    });
    setToastMessage(`Added ${product.name} (${size}) to your bag`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onSelectCategory={setActiveCategory}
        showBanner={showBanner}
        onDismissBanner={() => setShowBanner(false)}
      />

      <main className="flex-1">
        <HeroSection
          featuredProduct={CATALOG_PRODUCTS[0]}
          onExploreCollection={scrollToCollection}
          onQuickViewProduct={(product) => setSelectedProduct({ product })}
        />

        <section
          id="collection"
          className="max-w-[1320px] mx-auto px-6 lg:px-10 py-10 lg:py-14"
        >
          <AtelierToolbar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            wishlistCount={wishlistIds.length}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            activeTheme={theme}
            onThemeChange={setTheme}
            resultCount={filteredProducts.length}
          />

          <ProductGrid
            products={filteredProducts}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={(product, colorName) =>
              setSelectedProduct({ product, colorName })
            }
            onQuickAdd={handleAddToBag}
            onResetFilters={() => {
              setActiveCategory('All');
              setSearchQuery('');
              setSortBy('featured');
            }}
          />
        </section>

        <TextileArchiveSection />
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onOpenBag={() => setIsBagOpen(true)}
      />

      {/* Quick-View / PDP Modal */}
      <ProductDetailModal
        product={selectedProduct?.product ?? null}
        initialColorName={selectedProduct?.colorName}
        isWishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.product.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Slide-Over Shopping Bag & Checkout */}
      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        products={CATALOG_PRODUCTS}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      {/* Slide-Over Wishlist */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlistIds}
        products={CATALOG_PRODUCTS}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToBag={handleAddToBag}
      />

      {/* Subtle Bottom-Right Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-4 px-4 py-3 rounded-lg bg-[var(--text-primary)] text-[var(--bg-surface)] shadow-xl text-xs font-medium"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="underline underline-offset-4 font-semibold cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
