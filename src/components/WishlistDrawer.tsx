import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../types/boutique';
import { formatToman, toPersianDigits } from '../utils/format';
import { AtelierCardMedia } from './AtelierCardMedia';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  wishlistIds: string[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  wishlistIds,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onQuickView,
}: WishlistDrawerProps) {
  if (!open) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="فهرست علاقه‌مندی‌ها"
      className="fixed inset-0 z-50 flex justify-end bg-[#24141F]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[420px] h-full bg-[#F7F0E8] border-r border-[#B58A72]/35 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#321D2B]/12 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#321D2B]">علاقه‌مندی‌های شما</h2>
            <p className="text-xs text-[#713B50] mt-0.5 tabular-nums-fa">
              {savedProducts.length > 0
                ? `${toPersianDigits(savedProducts.length)} مدل ذخیره‌شده`
                : 'هنوز مدلی ذخیره نکرده‌اید'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن علاقه‌مندی‌ها"
            className="w-9 h-9 flex items-center justify-center text-[#321D2B] hover:text-[#713B50] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto ramis-scroll px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-10 h-10 text-[#B58A72] mb-4" strokeWidth={1.3} />
              <h3 className="text-base font-semibold text-[#321D2B] mb-2">
                لیست علاقه‌مندی‌ها خالی است
              </h3>
              <p className="text-sm text-[#321D2B]/65 mb-6 max-w-xs leading-relaxed">
                مدل‌های محبوب خود را با آیکون قلب ذخیره کنید تا دسترسی سریع‌تری داشته باشید.
              </p>
              <a
                href="#catalog"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#321D2B] text-[#F7F0E8] text-xs font-medium hover:bg-[#713B50] transition-colors"
              >
                مرور مجموعه
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#321D2B]/12">
              {savedProducts.map((product) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="w-20 aspect-[3/4] shrink-0 overflow-hidden border border-[#321D2B]/15 bg-[#2B1925]"
                  >
                    <AtelierCardMedia product={product} />
                  </button>
                  <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onQuickView(product);
                        }}
                        className="text-sm font-medium text-[#321D2B] hover:text-[#713B50] text-right leading-snug truncate"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`حذف ${product.name}`}
                        className="p-1 text-[#321D2B]/50 hover:text-[#713B50] shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#713B50] mb-1.5">{product.categoryLabel}</p>
                    <p className="text-xs font-semibold text-[#321D2B] tabular-nums-fa mb-3">
                      {formatToman(product.price)}
                    </p>
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => onMoveToCart(product)}
                      className="mt-auto w-full py-2 px-3 bg-[#713B50] hover:bg-[#5B2E40] disabled:bg-[#321D2B]/35 disabled:cursor-not-allowed text-[#F7F0E8] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>{product.inStock ? 'افزودن به سبد خرید' : 'ناموجود'}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
