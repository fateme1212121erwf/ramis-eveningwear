import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types/boutique';
import { calcDiscountPercent, formatToman, toPersianDigits } from '../utils/format';
import { AtelierCardMedia } from './AtelierCardMedia';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  theme?: 'light' | 'dark';
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
  theme = 'light',
}: ProductCardProps) {
  const discount = calcDiscountPercent(product.price, product.originalPrice);
  const isDark = theme === 'dark';

  const titleClass = isDark ? 'text-[#F7F0E8]' : 'text-[#321D2B]';
  const metaClass = isDark ? 'text-[#E8D8C8]/75' : 'text-[#713B50]/85';
  const priceClass = isDark ? 'text-[#E8D8C8]' : 'text-[#321D2B]';
  const strikeClass = isDark ? 'text-[#E8D8C8]/45' : 'text-[#321D2B]/45';
  const frameClass = isDark
    ? 'bg-[#261420]/80 border-[#B58A72]/35'
    : 'bg-[#FBF7F2]/85 border-[#B58A72]/35';

  return (
    <article
      className={`group flex flex-col h-full border ${frameClass} editorial-card-shadow editorial-card-shadow-hover p-2.5`}
    >
      {/* Prominent tall 3:4 couture visual container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1F111A] border border-[#321D2B]/15">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="block w-full h-full text-start focus-visible:outline-offset-[-2px]"
          aria-label={`مشاهده سریع ${product.name}`}
        >
          <AtelierCardMedia product={product} />
        </button>

        {/* Subtle couture inset rim */}
        <div
          aria-hidden="true"
          className="absolute inset-2 border border-[#F7F0E8]/15 pointer-events-none transition-opacity duration-500 group-hover:border-[#B58A72]/45"
        />

        {/* Subtle single text label */}
        {(discount !== null || !product.inStock) && (
          <span
            className={`absolute top-3 right-3 px-2.5 py-1 text-[11px] font-medium tracking-wide pointer-events-none backdrop-blur-xs ${
              !product.inStock
                ? 'bg-[#1F111A]/90 text-[#E8D8C8] border border-[#B58A72]/30'
                : 'bg-[#713B50]/92 text-[#F7F0E8] border border-[#E8D8C8]/25'
            }`}
          >
            {!product.inStock
              ? 'ناموجود'
              : `${toPersianDigits(discount ?? 0)}٪ تخفیف`}
          </span>
        )}

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `حذف ${product.name} از علاقه‌مندی‌ها`
              : `افزودن ${product.name} به علاقه‌مندی‌ها`
          }
          aria-pressed={isWishlisted}
          className={`absolute top-3 left-3 w-9 h-9 flex items-center justify-center transition-colors duration-200 border ${
            isWishlisted
              ? 'bg-[#713B50] border-[#B58A72]/50 text-[#F7F0E8]'
              : 'bg-[#F7F0E8]/92 border-[#321D2B]/15 text-[#321D2B] hover:bg-[#321D2B] hover:text-[#F7F0E8]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={1.6} />
        </button>

        {/* Action bar at bottom of photo */}
        <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#1F111A]/92 via-[#1F111A]/60 to-transparent flex items-center gap-2 opacity-95 md:opacity-0 md:translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex-1 py-2 px-3 bg-[#F7F0E8] text-[#321D2B] hover:bg-[#E8D8C8] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
            <span>مشاهده سریع</span>
          </button>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => onQuickAdd(product)}
            className="flex-1 py-2 px-3 bg-[#713B50] text-[#F7F0E8] hover:bg-[#562A3B] disabled:bg-[#321D2B]/70 disabled:text-[#E8D8C8]/60 disabled:cursor-not-allowed text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
            <span>{product.inStock ? 'افزودن به سبد' : 'ناموجود'}</span>
          </button>
        </div>
      </div>

      {/* Editorial framed metadata */}
      <div className="px-1.5 pt-3.5 pb-1.5 flex flex-col flex-1">
        <div className={`flex items-center gap-2 text-[11px] mb-1 ${metaClass}`}>
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{product.inStock ? 'موجود در آتلیه' : 'اتمام موجودی'}</span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className={`text-right text-[15px] font-medium leading-snug hover:text-[#713B50] transition-colors mb-2.5 ${titleClass} ${isDark ? 'hover:text-[#B58A72]' : ''}`}
        >
          {product.name}
        </button>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-2.5 border-t border-[#B58A72]/25">
          <div className="flex items-baseline gap-2 flex-wrap tabular-nums-fa">
            <span className={`text-[14px] font-semibold ${priceClass}`}>
              {formatToman(product.price)}
            </span>
            {product.originalPrice && (
              <span className={`text-[12px] line-through ${strikeClass}`}>
                {formatToman(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0" aria-label="رنگ‌های موجود">
            {product.colors.slice(0, 3).map((color) => (
              <span
                key={color.id}
                className="w-2.5 h-2.5 rounded-full border border-[#321D2B]/30"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
