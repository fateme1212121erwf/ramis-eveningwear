import { ArrowLeft } from 'lucide-react';
import { Product } from '../types/boutique';
import { formatToman } from '../utils/format';

interface SignatureCollectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function SignatureCollection({
  products,
  onQuickView,
  onQuickAdd,
}: SignatureCollectionProps) {
  const lead = products.find((p) => p.id === 'ramis-rosegold-artisan') ?? products[0];
  const companion = products.find((p) => p.id === 'ramis-velvet-royal') ?? products[1];

  return (
    <section
      id="signature"
      className="surface-marble-plum text-[#F7F0E8] py-24 lg:py-34 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-[#B58A72]/25"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-5 border border-[#B58A72]/18 pointer-events-none"
      />
      <div className="relative z-10 max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial copy column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-5 text-xs text-[#E8D8C8]/85">
              <span className="w-10 h-px bg-[#B58A72]" aria-hidden="true" />
              <span className="font-display-en tracking-[0.26em] text-[#E8D8C8]">
                SIGNATURE ATELIER
              </span>
            </div>

            <h2 className="text-[clamp(1.9rem,3.4vw,2.95rem)] font-semibold leading-[1.3] text-[#F7F0E8] mb-5">
              امضای رامیس؛ تلاقی دوخت کلاسیک و ظرافت دست‌ساز
            </h2>

            <p className="text-[15px] leading-[1.95] text-[#E8D8C8]/88 mb-8 font-light max-w-[48ch]">
              در مجموعه امضا، هر پیراهن حاصل ده‌ها ساعت طراحی الگو، انتخاب پارچه‌های
              طبیعی ابریشمی و ملیله‌دوزی و کریستال‌دوزی دستی است. هدف ما آفریدن حضوری
              آرام، متین و ماندگار در خاطره شب‌های خاص شماست.
            </p>

            {/* Featured spotlight piece details */}
            <div className="border-t border-b border-[#B58A72]/40 py-5 mb-8 bg-[#1F111A]/35 px-4">
              <div className="flex items-baseline justify-between gap-4 mb-1.5">
                <h3 className="text-lg font-medium text-[#F7F0E8]">{lead.name}</h3>
                <span className="text-sm font-semibold text-[#E8D8C8] tabular-nums-fa whitespace-nowrap">
                  {formatToman(lead.price)}
                </span>
              </div>
              <p className="text-xs text-[#E8D8C8]/75 leading-relaxed">
                {lead.fabric} · کد اثر {lead.code}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onQuickAdd(lead)}
                className="px-7 py-3.5 bg-[#713B50] hover:bg-[#562A3B] text-[#F7F0E8] text-sm font-medium border border-[#B58A72]/55 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.7)] transition-colors whitespace-nowrap"
              >
                افزودن به سبد خرید
              </button>
              <button
                type="button"
                onClick={() => onQuickView(lead)}
                className="inline-flex items-center gap-2 px-4 py-3.5 text-[#E8D8C8] hover:text-[#F7F0E8] text-sm border-b border-[#B58A72]/60 hover:border-[#F7F0E8] transition-colors whitespace-nowrap"
              >
                <span>بررسی جزئیات</span>
                <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Asymmetric overlapping editorial imagery */}
          <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-12 gap-5 sm:gap-7 items-end">
            <div className="col-span-7 relative">
              <button
                type="button"
                onClick={() => onQuickView(lead)}
                className="group relative block w-full aspect-[3/4] overflow-hidden border border-[#B58A72]/45 bg-[#1F111A] p-2 shadow-[0_28px_56px_-22px_rgba(0,0,0,0.75)]"
                aria-label={`مشاهده ${lead.name}`}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={lead.image}
                    alt={lead.imageAlt || lead.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-2 border border-[#F7F0E8]/18 pointer-events-none" />
                </div>
              </button>
              <p className="mt-3 text-xs text-[#E8D8C8]/80 flex items-center justify-between px-1">
                <span>{lead.name}</span>
                <span className="font-display-en tracking-[0.16em] text-[#B58A72]">{lead.code}</span>
              </p>
            </div>

            <div className="col-span-5 relative lg:mb-12">
              <button
                type="button"
                onClick={() => onQuickView(companion)}
                className="group relative block w-full aspect-[3/4] overflow-hidden border border-[#B58A72]/45 bg-[#1F111A] p-2 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.72)]"
                aria-label={`مشاهده ${companion.name}`}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={companion.image}
                    alt={companion.imageAlt || companion.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_14%] transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-2 border border-[#F7F0E8]/18 pointer-events-none" />
                </div>
              </button>
              <p className="mt-3 text-xs text-[#E8D8C8]/80 flex items-center justify-between gap-2 px-1">
                <span className="truncate">{companion.name}</span>
                <span className="font-display-en tracking-[0.16em] text-[#B58A72] shrink-0">{companion.code}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
