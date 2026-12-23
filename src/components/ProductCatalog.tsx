import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/ramisData';
import { CategoryId, Product, SortOption } from '../types/boutique';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  allCount: number;
  selectedCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  maxPrice: number;
  priceCeiling: number;
  onMaxPriceChange: (price: number) => void;
  inStockOnly: boolean;
  onInStockOnlyChange: (checked: boolean) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCatalog({
  products,
  allCount,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  maxPrice,
  priceCeiling,
  onMaxPriceChange,
  inStockOnly,
  onInStockOnlyChange,
  sortBy,
  onSortChange,
  onResetFilters,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: ProductCatalogProps) {
  const hasActiveFilter =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    maxPrice < priceCeiling ||
    inStockOnly ||
    sortBy !== 'newest';

  return (
    <section
      id="catalog"
      className="surface-atelier-parchment py-22 lg:py-30 px-5 sm:px-8 lg:px-12 border-b border-[#B58A72]/30"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 h-px bg-[#713B50]" aria-hidden="true" />
              <p className="font-display-en text-xs tracking-[0.26em] text-[#713B50] uppercase">
                Boutique Catalog
              </p>
            </div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#321D2B]">
              مجموعه کامل لباس‌های رامیس
            </h2>
          </div>
          <p className="text-sm text-[#321D2B]/75 tabular-nums-fa">
            نمایش {toPersianDigits(products.length)} مدل از {toPersianDigits(allCount)} طرح
          </p>
        </div>

        {/* Category segmented navigation */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#B58A72]/30 mb-6">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap border ${
                  active
                    ? 'bg-[#321D2B] text-[#F7F0E8] border-[#321D2B] shadow-sm'
                    : 'bg-[#FBF7F2]/65 text-[#321D2B]/85 border-[#B58A72]/35 hover:border-[#713B50] hover:text-[#713B50]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Filter & Sort toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end mb-12 bg-[#FBF7F2]/80 backdrop-blur-xs border border-[#B58A72]/35 p-4 sm:p-5 editorial-card-shadow">
          {/* Search input */}
          <div className="md:col-span-4">
            <label
              htmlFor="catalog-search"
              className="block text-[11px] font-medium text-[#713B50] mb-1.5"
            >
              جستجو در نام مدل یا پارچه
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#713B50]/75 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="مثال: مخمل، ساتن، نامزدی..."
                className="w-full h-10 pr-9 pl-3 bg-[#FBF7F2] border border-[#321D2B]/15 text-sm text-[#321D2B] placeholder:text-[#321D2B]/40 focus:outline-none focus:border-[#713B50]"
              />
            </div>
          </div>

          {/* Price range slider */}
          <div className="md:col-span-4">
            <div className="flex items-center justify-between text-[11px] font-medium mb-2">
              <label htmlFor="price-range" className="text-[#713B50]">
                حداکثر قیمت
              </label>
              <span className="text-[#321D2B] tabular-nums-fa">
                تا {formatToman(maxPrice)}
              </span>
            </div>
            <input
              id="price-range"
              type="range"
              min={12000000}
              max={priceCeiling}
              step={500000}
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="w-full accent-[#713B50] cursor-pointer"
            />
          </div>

          {/* Sort selector */}
          <div className="md:col-span-2">
            <label
              htmlFor="catalog-sort"
              className="block text-[11px] font-medium text-[#713B50] mb-1.5"
            >
              مرتب‌سازی
            </label>
            <div className="relative">
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full h-10 px-3 bg-[#FBF7F2] border border-[#321D2B]/15 text-xs sm:text-[13px] text-[#321D2B] focus:outline-none focus:border-[#713B50]"
              >
                <option value="newest">جدیدترین</option>
                <option value="popular">محبوب‌ترین</option>
                <option value="price-asc">ارزان‌ترین</option>
                <option value="price-desc">گران‌ترین</option>
              </select>
            </div>
          </div>

          {/* Availability toggle & reset */}
          <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 h-10">
            <label className="inline-flex items-center gap-2 text-xs text-[#321D2B] cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => onInStockOnlyChange(e.target.checked)}
                className="w-4 h-4 accent-[#713B50]"
              />
              <span>فقط موجود</span>
            </label>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                title="پاک‌سازی فیلترها"
                className="p-2 text-[#713B50] hover:bg-[#321D2B] hover:text-[#F7F0E8] border border-[#713B50]/30 transition-colors"
                aria-label="پاک‌سازی فیلترها"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-x-7">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>
            <p className="mt-12 text-xs text-[#321D2B]/60 text-center leading-relaxed">
              توضیح نمایشی: مدل‌های شماره ۶ تا ۱۰ با کارت‌های آرشیو پارچه و دوخت آتلیه نمایش داده شده‌اند؛ تمامی قیمت‌ها، موجودی‌ها و مشخصات نمونه و قابل ویرایش هستند.
            </p>
          </>
        ) : (
          <div className="py-20 px-6 text-center border border-[#321D2B]/15 bg-[#FBF7F2]">
            <SlidersHorizontal
              className="w-7 h-7 text-[#B58A72] mx-auto mb-4"
              strokeWidth={1.4}
            />
            <h3 className="text-lg font-semibold text-[#321D2B] mb-2">
              مدلی با این مشخصات یافت نشد
            </h3>
            <p className="text-sm text-[#321D2B]/70 mb-6 max-w-md mx-auto">
              لطفاً عبارت جستجو یا محدوده قیمت را تغییر دهید تا سایر طراحی‌های مجموعه رامیس را مشاهده کنید.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-6 py-2.5 bg-[#321D2B] text-[#F7F0E8] text-xs font-medium hover:bg-[#713B50] transition-colors"
            >
              بازنشانی همه فیلترها
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
