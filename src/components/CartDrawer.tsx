import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Product } from '../types/boutique';
import { formatToman, toPersianDigits } from '../utils/format';
import { AtelierCardMedia } from './AtelierCardMedia';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product, lineTotal: product.price * item.quantity };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce((sum, entry) => sum + entry.lineTotal, 0);
  const totalCount = detailedItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleClose = () => {
    setDemoSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید رامیس"
      className="fixed inset-0 z-50 flex justify-end bg-[#24141F]/65 backdrop-blur-xs"
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-[440px] h-full bg-[#F7F0E8] border-r border-[#B58A72]/35 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#321D2B]/12 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#321D2B]">سبد خرید شما</h2>
            <p className="text-xs text-[#713B50] mt-0.5 tabular-nums-fa">
              {totalCount > 0 ? `${toPersianDigits(totalCount)} قلم انتخاب‌شده` : 'در حال حاضر خالی است'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 flex items-center justify-center text-[#321D2B] hover:text-[#713B50] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto ramis-scroll px-6 py-5">
          {demoSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 px-2">
              <CheckCircle2 className="w-12 h-12 text-[#713B50] mb-5" strokeWidth={1.4} />
              <h3 className="text-xl font-semibold text-[#321D2B] mb-3">
                ثبت نمایشی سفارش انجام شد
              </h3>
              <p className="text-sm leading-[1.9] text-[#321D2B]/78 mb-6 max-w-xs">
                این وب‌سایت یک نسخه نمایشی پورتفولیو است. هیچ پرداخت واقعی انجام نشده و
                اطلاعات سفارشی به سرور ارسال نگردیده است.
              </p>
              <div className="w-full border border-[#321D2B]/14 bg-[#EFE5DA]/60 p-4 text-xs text-[#321D2B]/80 mb-6 flex items-center justify-between tabular-nums-fa">
                <span>جمع نمایشی سبد</span>
                <span className="font-semibold text-[#321D2B]">{formatToman(subtotal)}</span>
              </div>
              <div className="flex flex-col w-full gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setDemoSubmitted(false);
                    onClose();
                  }}
                  className="w-full py-3 bg-[#321D2B] text-[#F7F0E8] text-sm font-medium hover:bg-[#713B50] transition-colors"
                >
                  تخلیه سبد و بازگشت به فروشگاه
                </button>
                <button
                  type="button"
                  onClick={() => setDemoSubmitted(false)}
                  className="w-full py-2.5 text-xs text-[#713B50] hover:underline"
                >
                  بازگشت به جزئیات سبد خرید
                </button>
              </div>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#B58A72] mb-4" strokeWidth={1.3} />
              <h3 className="text-base font-semibold text-[#321D2B] mb-2">
                سبد خرید شما خالی است
              </h3>
              <p className="text-sm text-[#321D2B]/65 mb-6 max-w-xs leading-relaxed">
                از میان کلکسیون لباس‌های شب و مجلسی رامیس، طراحی دلخواه خود را انتخاب کنید.
              </p>
              <a
                href="#catalog"
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#321D2B] text-[#F7F0E8] text-xs font-medium hover:bg-[#713B50] transition-colors"
              >
                مشاهده فروشگاه
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#321D2B]/12">
              {detailedItems.map((entry) => (
                <li key={entry.key} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 aspect-[3/4] shrink-0 overflow-hidden border border-[#321D2B]/15 bg-[#2B1925]">
                    <AtelierCardMedia product={entry.product} />
                  </div>

                  <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-sm font-medium text-[#321D2B] leading-snug truncate">
                        {entry.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.key)}
                        aria-label={`حذف ${entry.product.name}`}
                        className="p-1 text-[#321D2B]/50 hover:text-[#713B50] transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-[#321D2B]/68 mb-2">
                      <span>سایز {entry.size}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#321D2B]/25 inline-block"
                          style={{ backgroundColor: entry.color.hex }}
                        />
                        {entry.color.name}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#321D2B]/60 mb-3 tabular-nums-fa">
                      قیمت واحد: {formatToman(entry.product.price)}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#321D2B]/20 bg-[#FBF7F2]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, -1)}
                          aria-label="کاهش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-[#321D2B] hover:bg-[#E8D8C8]/60"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.8} />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums-fa">
                          {toPersianDigits(entry.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, 1)}
                          aria-label="افزایش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-[#321D2B] hover:bg-[#E8D8C8]/60"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.8} />
                        </button>
                      </div>

                      <span className="text-xs sm:text-[13px] font-semibold text-[#321D2B] tabular-nums-fa whitespace-nowrap">
                        {formatToman(entry.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer subtotal & demo checkout CTA */}
        {!demoSubmitted && detailedItems.length > 0 && (
          <div className="px-6 py-5 border-t border-[#321D2B]/14 bg-[#EFE5DA]/60 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#321D2B]/80">جمع کل سبد خرید</span>
              <span className="text-lg font-semibold text-[#321D2B] tabular-nums-fa">
                {formatToman(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#321D2B]/65 leading-relaxed">
              توجه: پرداخت واقعی فعال نیست. با فشردن دکمه زیر، پیام نمایشی ثبت سفارش نشان داده می‌شود.
            </p>
            <button
              type="button"
              onClick={() => setDemoSubmitted(true)}
              className="w-full py-3.5 bg-[#713B50] hover:bg-[#5B2E40] text-[#F7F0E8] text-sm font-medium transition-colors"
            >
              ادامه و ثبت نمایشی سفارش
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
