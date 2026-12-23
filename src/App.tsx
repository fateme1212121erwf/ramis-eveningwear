import { useEffect, useMemo, useRef, useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { CartDrawer } from './components/CartDrawer';
import { FeaturedCollections } from './components/FeaturedCollections';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewArrivals } from './components/NewArrivals';
import { ProductCatalog } from './components/ProductCatalog';
import { PromoBanner } from './components/PromoBanner';
import { QuickViewModal } from './components/QuickViewModal';
import { SignatureCollection } from './components/SignatureCollection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { Toast } from './components/Toast';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/ramisData';
import { CartItem, CategoryId, ColorOption, Product, SortOption } from './types/boutique';

const PRICE_CEILING = 36000000;
const CART_STORAGE_KEY = 'ramis_boutique_cart_v1';
const WISHLIST_STORAGE_KEY = 'ramis_boutique_wishlist_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(PRICE_CEILING);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues in restricted preview environments
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota issues in restricted preview environments
    }
  }, [wishlistIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
        setCartOpen(false);
        setWishlistOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCollection = (category: CategoryId) => {
    setSelectedCategory(category);
    scrollToCatalog();
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`«${product.name}» از علاقه‌مندی‌ها حذف شد.`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`«${product.name}» به علاقه‌مندی‌ها اضافه شد.`);
      return [...prev, productId];
    });
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    color: ColorOption,
    qty = 1
  ) => {
    if (!product.inStock) {
      showToast('این مدل در حال حاضر ناموجود است.');
      return;
    }

    const key = `${product.id}__${size}__${color.id}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(product.stockCount || 10, item.quantity + qty) }
            : item
        );
      }
      return [...prev, { key, productId: product.id, size, color, quantity: qty }];
    });
    showToast(`«${product.name}» (سایز ${size}) به سبد خرید اضافه شد.`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.sizes[0] ?? '۳۸', product.colors[0], 1);
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          const product = PRODUCTS.find((p) => p.id === item.productId);
          const maxStock = product?.stockCount || 10;
          return { ...item, quantity: Math.min(maxStock, item.quantity + delta) };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
    showToast('آیتم از سبد خرید حذف شد.');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMaxPrice(PRICE_CEILING);
    setInStockOnly(false);
    setSortBy('newest');
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (product.price > maxPrice) return false;
      if (inStockOnly && !product.inStock) return false;
      if (query) {
        const haystack =
          `${product.name} ${product.englishName} ${product.categoryLabel} ${product.fabric} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'popular') return [...list].sort((a, b) => b.popularity - a.popularity);
    return list;
  }, [selectedCategory, searchQuery, maxPrice, inStockOnly, sortBy]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F0E8] text-[#321D2B]">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToCatalog}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />

        <FeaturedCollections onSelectCollection={handleSelectCollection} />

        <NewArrivals
          products={PRODUCTS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onQuickAdd={handleQuickAdd}
        />

        <SignatureCollection
          products={PRODUCTS}
          onQuickView={setQuickViewProduct}
          onQuickAdd={handleQuickAdd}
        />

        <ProductCatalog
          products={filteredProducts}
          allCount={PRODUCTS.length}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          maxPrice={maxPrice}
          priceCeiling={PRICE_CEILING}
          onMaxPriceChange={setMaxPrice}
          inStockOnly={inStockOnly}
          onInStockOnlyChange={setInStockOnly}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onQuickAdd={handleQuickAdd}
        />

        <BrandStory />

        <PromoBanner onExploreSignature={handleSelectCollection} />

        <TestimonialsAndFaq />
      </main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        products={PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={handleQuickAdd}
        onQuickView={setQuickViewProduct}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
