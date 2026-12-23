import { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { ColorOption, Product } from '../types/boutique';
import { calcDiscountPercent, formatToman, toPersianDigits } from '../utils/format';
import { AtelierCardMedia } from './AtelierCardMedia';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption, qty: number) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? '۳۸');
      setSelectedColor(product.colors[0] ?? null);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const discount = calcDiscountPercent(product.price, product.originalPrice);

  const handleAdd = () => {
    if (!product.inStock || !selectedColor) return;
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#24141F]/72 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[920px] max-h-[92vh] overflow-y-auto ramis-scroll bg-[#F7F0E8] border border-[#B58A72]/40 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره محصول"
          className="absolute top-3.5 left-3.5 z-20 w-9 h-9 bg-[#F7F0E8]/92 text-[#321D2B] hover:bg-[#321D2B] hover:text-[#F7F0E8] flex items-center justify-center border border-[#321D2B]/15 transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={1.7} />
        </button>

        {/* Product visual */}
        <div className="md:col-span-5 relative aspect-[3/4] md:aspect-auto md:min-h-[540px] bg-[#24141F] overflow-hidden">
          <AtelierCardMedia product={product} />
          {!product.image && (
            <span className="sr-only">{product.name}</span>
          )}
        </div>

        {/* Contiguous purchase module */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
          <div className="flex items-center gap-2 text-xs text-[#713B50] mb-2">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-display-en tracking-[0.14em]">{product.code}</span>
            <span aria-hidden="true">·</span>
            <span>
              {product.inStock
                ? `موجود (${toPersianDigits(product.stockCount)} عدد)`
                : 'ناموجود'}
            </span>
          </div>

          <h2
            id="quick-view-title"
            className="text-2xl font-semibold text-[#321D2B] mb-1 leading-snug"
          >
            {product.name}
          </h2>
          <p className="font-display-en italic text-sm text-[#713B50]/80 mb-4">
            {product.englishName}
          </p>

          <div className="flex items-baseline gap-3 mb-5 pb-5 border-b border-[#321D2B]/12 tabular-nums-fa">
            <span className="text-xl font-semibold text-[#321D2B]">
              {formatToman(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#321D2B]/45 line-through">
                {formatToman(product.originalPrice)}
              </span>
            )}
            {discount !== null && (
              <span className="text-xs font-medium text-[#713B50]">
                {toPersianDigits(discount)}٪ تخفیف
              </span>
            )}
          </div>

          <p className="text-sm leading-[1.9] text-[#321D2B]/80 mb-6">
            {product.description}
          </p>

          {/* Color selection */}
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-medium text-[#321D2B]">انتخاب رنگ</span>
              <span className="text-[#713B50]">{selectedColor?.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colors.map((color) => {
                const active = selectedColor?.id === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-xs border transition-colors ${
                      active
                        ? 'border-[#321D2B] bg-[#EFE5DA] text-[#321D2B] font-medium'
                        : 'border-[#321D2B]/18 text-[#321D2B]/80 hover:border-[#713B50]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#321D2B]/25 shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: color.hex }}
                    >
                      {active && (
                        <Check className="w-2.5 h-2.5 text-white drop-shadow" strokeWidth={2.5} />
                      )}
                    </span>
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size selection */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-medium text-[#321D2B]">انتخاب سایز</span>
              <span className="text-[#321D2B]/60">استاندارد بین‌المللی</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[46px] h-10 px-3 text-sm border transition-colors tabular-nums-fa ${
                      active
                        ? 'bg-[#321D2B] text-[#F7F0E8] border-[#321D2B]'
                        : 'bg-transparent text-[#321D2B] border-[#321D2B]/20 hover:border-[#713B50]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + actions */}
          <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-3 mt-auto">
            <div className="flex items-center border border-[#321D2B]/20 bg-[#FBF7F2] h-12">
              <button
                type="button"
                aria-label="کاهش تعداد"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-full flex items-center justify-center text-[#321D2B] hover:bg-[#E8D8C8]/60 transition-colors"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
              <span className="w-9 text-center text-sm font-medium tabular-nums-fa">
                {toPersianDigits(quantity)}
              </span>
              <button
                type="button"
                aria-label="افزایش تعداد"
                onClick={() => setQuantity((q) => Math.min(product.stockCount || 5, q + 1))}
                className="w-10 h-full flex items-center justify-center text-[#321D2B] hover:bg-[#E8D8C8]/60 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.7} />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex-1 h-12 px-6 bg-[#713B50] hover:bg-[#5B2E40] disabled:bg-[#321D2B]/40 disabled:cursor-not-allowed text-[#F7F0E8] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
              <span>{product.inStock ? 'افزودن به سبد خرید' : 'ناموجود'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              className={`w-12 h-12 border flex items-center justify-center shrink-0 transition-colors ${
                isWishlisted
                  ? 'bg-[#713B50] border-[#713B50] text-[#F7F0E8]'
                  : 'border-[#321D2B]/20 text-[#321D2B] hover:border-[#713B50] hover:text-[#713B50]'
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={1.6} />
            </button>
          </div>

          {/* Fabric & care footer */}
          <div className="mt-6 pt-4 border-t border-[#321D2B]/12 space-y-1.5 text-xs text-[#321D2B]/72">
            <p>
              <span className="font-medium text-[#321D2B]">جنس پارچه:</span> {product.fabric}
            </p>
            <p>
              <span className="font-medium text-[#321D2B]">نگهداری:</span> {product.careNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
