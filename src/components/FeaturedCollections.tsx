import { ArrowLeft } from 'lucide-react';
import { COLLECTIONS } from '../data/ramisData';
import { CategoryId } from '../types/boutique';
import { toPersianDigits } from '../utils/format';

interface FeaturedCollectionsProps {
  onSelectCollection: (category: CategoryId) => void;
}

export function FeaturedCollections({ onSelectCollection }: FeaturedCollectionsProps) {
  const [primary, second, third, fourth, fifth] = COLLECTIONS;

  const handleClick = (category: CategoryId) => {
    onSelectCollection(category);
  };

  return (
    <section
      id="collections"
      className="surface-champagne-stone py-22 lg:py-30 px-5 sm:px-8 lg:px-12 border-b border-[#B58A72]/30"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 h-px bg-[#713B50]" aria-hidden="true" />
              <p className="font-display-en text-xs tracking-[0.26em] text-[#713B50] uppercase">
                Curated Collections
              </p>
            </div>
            <h2 className="text-[clamp(1.75rem,3.1vw,2.6rem)] font-semibold text-[#321D2B] leading-tight">
              کلکسیون‌های منتخب رامیس
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#321D2B]/78 max-w-md leading-relaxed">
            پنج دنیای متمایز از شکوه زنانه؛ از مخمل‌های سنگ‌دوزی‌شده شبانه تا گلدوزی‌های برجسته و گیپورهای فاخر.
          </p>
        </div>

        {/* Asymmetric luxury fashion magazine grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7">
          {/* Large lead feature (Evening Gowns) */}
          <button
            type="button"
            onClick={() => handleClick(primary.id)}
            className="group relative md:col-span-7 aspect-[4/5] md:aspect-auto md:min-h-[580px] overflow-hidden text-right border border-[#B58A72]/45 bg-[#24141F] editorial-card-shadow editorial-card-shadow-hover"
          >
            <img
              src={primary.image}
              alt={primary.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-[50%_14%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-3 border border-[#E8D8C8]/25 pointer-events-none transition-colors duration-500 group-hover:border-[#B58A72]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F111A]/94 via-[#24141F]/28 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 lg:p-11 text-[#F7F0E8]">
              <p className="font-display-en text-xs tracking-[0.24em] text-[#E8D8C8]/88 mb-2">
                {primary.englishTitle} · {toPersianDigits(primary.count)} طرح
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-2">{primary.title}</h3>
              <p className="text-sm text-[#E8D8C8]/85 max-w-md mb-4 leading-relaxed">
                {primary.subtitle}
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#E8D8C8] border-b border-[#B58A72] pb-1 group-hover:gap-3 transition-all">
                <span>مشاهده این دسته</span>
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} />
              </span>
            </div>
          </button>

          {/* Right stacked pair (Engagement + Signature Embroidered) */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6 lg:gap-7">
            {[second, third].map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => handleClick(col.id)}
                className="group relative aspect-[4/3] md:aspect-auto md:min-h-[276px] overflow-hidden text-right border border-[#B58A72]/45 bg-[#24141F] editorial-card-shadow editorial-card-shadow-hover"
              >
                <img
                  src={col.image}
                  alt={col.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover ${
                    col.id === 'engagement' ? 'object-[50%_18%] scale-[1.06]' : 'object-[50%_20%]'
                  } transition-transform duration-700 ease-out group-hover:scale-[1.1]`}
                />
                <div className="absolute inset-2.5 border border-[#E8D8C8]/22 pointer-events-none transition-colors duration-500 group-hover:border-[#B58A72]/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F111A]/92 via-[#24141F]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-[#F7F0E8]">
                  <p className="font-display-en text-[11px] tracking-[0.22em] text-[#E8D8C8]/88 mb-1">
                    {col.englishTitle} · {toPersianDigits(col.count)} طرح
                  </p>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{col.title}</h3>
                      <p className="text-xs text-[#E8D8C8]/82 leading-relaxed line-clamp-1">
                        {col.subtitle}
                      </p>
                    </div>
                    <ArrowLeft
                      className="w-4 h-4 shrink-0 text-[#B58A72] transition-transform group-hover:-translate-x-1"
                      strokeWidth={1.7}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom balanced editorial pair (Formal + Party) */}
          {[fourth, fifth].map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => handleClick(col.id)}
              className="group relative md:col-span-6 aspect-[16/10] sm:aspect-[16/9] overflow-hidden text-right border border-[#B58A72]/45 bg-[#24141F] editorial-card-shadow editorial-card-shadow-hover"
            >
              <img
                src={col.image}
                alt={col.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[50%_15%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-2.5 border border-[#E8D8C8]/22 pointer-events-none transition-colors duration-500 group-hover:border-[#B58A72]/60" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F111A]/92 via-[#24141F]/28 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F7F0E8]">
                <p className="font-display-en text-[11px] tracking-[0.22em] text-[#E8D8C8]/88 mb-1">
                  {col.englishTitle} · {toPersianDigits(col.count)} طرح
                </p>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold mb-1">{col.title}</h3>
                    <p className="text-xs sm:text-sm text-[#E8D8C8]/85 leading-relaxed">
                      {col.subtitle}
                    </p>
                  </div>
                  <ArrowLeft
                    className="w-4 h-4 shrink-0 text-[#B58A72] transition-transform group-hover:-translate-x-1"
                    strokeWidth={1.7}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
