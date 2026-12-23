import { ArrowLeft } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/ramisData';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[620px] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#1F111A]"
    >
      {/* Full-bleed contemporary haute couture campaign photograph */}
      <img
        src={HERO_CAMPAIGN_IMAGE}
        alt="کمپین رسمی خانه مد رامیس؛ پیراهن شب ابریشمی و مخمل شرابی با گلدوزی برجسته رزگلد و شنل بلند در تالار مرمر"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[30%_16%] sm:object-[26%_14%] lg:object-[center_18%] scale-[1.01]"
      />

      {/* Rich layered plum & burgundy velvet scrim on the right for dramatic RTL editorial contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(270deg, rgba(28, 14, 23, 0.94) 0%, rgba(50, 29, 43, 0.78) 38%, rgba(50, 29, 43, 0.22) 66%, rgba(28, 14, 23, 0.14) 100%)',
        }}
      />
      {/* Warm rose-gold ambient reflection bloom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 28% 35%, rgba(181, 138, 114, 0.16), transparent 70%), radial-gradient(ellipse 60% 42% at 88% 85%, rgba(113, 59, 80, 0.32), transparent 68%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F111A] via-[#1F111A]/55 to-transparent"
      />

      {/* Subtle architectural double hairline frame */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-5 border border-[#B58A72]/30 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-7 border border-[#E8D8C8]/12 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-5 sm:px-8 lg:px-14 py-22 lg:py-28">
        <div className="max-w-[540px] text-[#F7F0E8]">
          <div className="animate-ramis-fade flex items-center gap-3 mb-6 text-[#E8D8C8]/90 text-xs sm:text-[13px]">
            <span className="w-10 h-px bg-[#B58A72]" aria-hidden="true" />
            <span className="font-display-en tracking-[0.26em] text-[13px] text-[#E8D8C8]">
              RAMIS HAUTE COUTURE
            </span>
            <span aria-hidden="true">·</span>
            <span>کمپین جدید</span>
          </div>

          <h1 className="animate-ramis-fade-delay text-[clamp(2.25rem,4.7vw,3.85rem)] font-semibold leading-[1.22] text-[#F7F0E8] mb-6 drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)]">
            برای لحظه‌هایی که فراموش نمی‌شوند
          </h1>

          <p className="animate-ramis-fade-delay text-[15px] sm:text-[17px] leading-[1.9] text-[#E8D8C8]/92 mb-10 max-w-[46ch] font-light">
            مجموعه‌ای منتخب از لباس‌های شب و مجلسی با گلدوزی دستی، سنگ‌دوزی ظریف و
            طراحی متمایز؛ رامیس، شکوهی که ماندگار می‌شود.
          </p>

          <div className="animate-ramis-fade-delay-2 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#713B50] hover:bg-[#5B2E40] text-[#F7F0E8] text-sm font-medium border border-[#B58A72]/60 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.65)] transition-all duration-200 whitespace-nowrap"
            >
              <span>مشاهده کلکسیون</span>
              <ArrowLeft className="w-4 h-4" strokeWidth={1.7} />
            </a>
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-[#E8D8C8] hover:text-[#F7F0E8] text-sm font-normal border-b border-[#B58A72]/70 hover:border-[#F7F0E8] transition-colors whitespace-nowrap"
            >
              <span>مرور فروشگاه</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom editorial campaign index line */}
      <div className="hidden sm:flex absolute bottom-7 left-10 right-10 max-w-[1380px] mx-auto items-center justify-between text-[11px] text-[#E8D8C8]/80 pointer-events-none z-10">
        <span className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rotate-45 border border-[#B58A72] inline-block" aria-hidden="true" />
          <span>رامیس؛ شکوهی که ماندگار می‌شود</span>
        </span>
        <span className="font-display-en tracking-[0.24em]">Evening &amp; Occasion Couture</span>
      </div>
    </section>
  );
}
