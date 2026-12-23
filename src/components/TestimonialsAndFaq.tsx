import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/ramisData';

export function TestimonialsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="surface-ivory-silk py-20 lg:py-28 px-5 sm:px-8 lg:px-12 border-b border-[#321D2B]/10"
    >
      <div className="max-w-[1380px] mx-auto space-y-20 lg:space-y-24">
        {/* Testimonials — clearly labeled fictional demo entries */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-display-en text-xs tracking-[0.26em] text-[#713B50] uppercase mb-2.5">
                Client Impressions
              </p>
              <h2 className="text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold text-[#321D2B]">
                نگاه همراهان رامیس
              </h2>
            </div>
            <p className="text-xs text-[#321D2B]/55">
              دیدگاه‌های زیر نمونه‌های نمایشی فرضی برای معرفی فضای برند هستند.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-[#FBF7F2]/90 border border-[#B58A72]/35 editorial-card-shadow p-7 flex flex-col justify-between h-full"
              >
                <blockquote className="text-[14px] leading-[1.95] text-[#321D2B]/86 mb-6">
                  «{item.quote}»
                </blockquote>
                <figcaption className="pt-4 border-t border-[#B58A72]/28 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#321D2B]">{item.author}</span>
                  <span className="text-[#713B50]">
                    {item.occasion} · {item.city}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Expandable Persian FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-[#321D2B]/12">
          <div className="lg:col-span-4">
            <p className="font-display-en text-xs tracking-[0.26em] text-[#713B50] uppercase mb-2.5">
              Frequently Asked
            </p>
            <h2 className="text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold text-[#321D2B] mb-4">
              پرسش‌های متداول
            </h2>
            <p className="text-sm text-[#321D2B]/72 leading-[1.9] max-w-sm">
              پاسخ پرسش‌های رایج درباره ثبت سفارش نمایشی، انتخاب سایز، زمان ارسال و شرایط
              تعویض را در این بخش مرور کنید. تمامی موارد قابل ویرایش هستند.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#321D2B]/14 border-t border-b border-[#321D2B]/14">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-right text-[15px] font-medium text-[#321D2B] hover:text-[#713B50] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#B58A72] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.8}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pl-6 text-sm leading-[1.95] text-[#321D2B]/78">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
