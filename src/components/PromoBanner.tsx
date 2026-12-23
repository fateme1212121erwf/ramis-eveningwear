import { ArrowLeft } from 'lucide-react';
import { CategoryId } from '../types/boutique';

interface PromoBannerProps {
  onExploreSignature: (category: CategoryId) => void;
}

export function PromoBanner({ onExploreSignature }: PromoBannerProps) {
  return (
    <section className="surface-burgundy-campaign text-[#F7F0E8] py-16 lg:py-22 px-5 sm:px-8 lg:px-12 relative overflow-hidden">
      {/* Subtle geometric hairline framing */}
      <div
        aria-hidden="true"
        className="absolute inset-4 sm:inset-6 border border-[#B58A72]/30 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto text-center py-4">
        <p className="font-display-en text-xs tracking-[0.28em] text-[#E8D8C8]/85 uppercase mb-3">
          Private Occasion Season
        </p>
        <h2 className="text-[clamp(1.65rem,3.2vw,2.55rem)] font-semibold text-[#F7F0E8] leading-snug mb-4">
          درخشش آرام در مجالس خاص و ضیافت‌های فصل
        </h2>
        <p className="text-sm sm:text-[15px] text-[#E8D8C8]/88 max-w-xl mx-auto leading-[1.9] mb-8 font-light">
          طراحی‌های خاص و کارشده آتلیه رامیس در تیراژ محدود برای مناسبت‌های نامزدی،
          عقد و مهمانی‌های رسمی آماده انتخاب شما هستند.
        </p>
        <button
          type="button"
          onClick={() => onExploreSignature('signature')}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#F7F0E8] text-[#321D2B] hover:bg-[#E8D8C8] text-sm font-medium transition-colors whitespace-nowrap"
        >
          <span>مشاهده لباس‌های خاص و کارشده</span>
          <ArrowLeft className="w-4 h-4" strokeWidth={1.7} />
        </button>
      </div>
    </section>
  );
}
