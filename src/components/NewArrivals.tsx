import { ArrowLeft } from 'lucide-react';
import { Product } from '../types/boutique';
import { ProductCard } from './ProductCard';

interface NewArrivalsProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function NewArrivals({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: NewArrivalsProps) {
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <section
      id="new-arrivals"
      className="surface-ivory-silk py-22 lg:py-30 px-5 sm:px-8 lg:px-12 border-b border-[#B58A72]/30"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 h-px bg-[#B58A72]" aria-hidden="true" />
              <p className="font-display-en text-xs tracking-[0.26em] text-[#713B50] uppercase">
                New Arrivals
              </p>
            </div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#321D2B]">
              تازه‌های فصل رامیس
            </h2>
          </div>

          <a
            href="#catalog"
            className="inline-flex items-center gap-2 text-sm text-[#713B50] hover:text-[#321D2B] border-b border-[#B58A72] pb-1 transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span>مشاهده همه مدل‌ها</span>
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {newProducts.map((product) => (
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
      </div>
    </section>
  );
}
