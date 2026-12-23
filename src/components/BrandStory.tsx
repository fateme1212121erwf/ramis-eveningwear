import { HERO_CAMPAIGN_IMAGE } from '../data/ramisData';

const PILLARS = [
  {
    index: '۰۱',
    title: 'انتخاب پارچه‌های اصیل',
    text: 'مخمل ابریشمی، ساتن دوشس، کرپ سنگین و گیپور فرانسوی با لمس لطیف و ایستایی ماندگار.',
  },
  {
    index: '۰۲',
    title: 'الگوسازی دقیق و زنانه',
    text: 'برش‌هایی که با شناخت خطوط طبیعی اندام طراحی می‌شوند تا وقار و راحتی هم‌زمان احساس شود.',
  },
  {
    index: '۰۳',
    title: 'تیراژ محدود و دوخت تمیز',
    text: 'هر طرح رامیس با کنترل کیفی مرحله‌به‌مرحله در آتلیه و جزئیات دست‌دوز ارائه می‌گردد.',
  },
];

export function BrandStory() {
  return (
    <section
      id="story"
      className="surface-champagne-stone py-22 lg:py-30 px-5 sm:px-8 lg:px-12 border-b border-[#B58A72]/30"
    >
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Framed editorial image */}
        <div className="lg:col-span-6 relative min-h-[360px]">
          <div className="relative w-full h-full min-h-[360px] lg:min-h-[500px] overflow-hidden border border-[#B58A72]/45 p-2 bg-[#FBF7F2]/60 editorial-card-shadow">
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={HERO_CAMPAIGN_IMAGE}
                alt="فضای هنری و معماری خانه مد رامیس"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-[36%_16%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24141F]/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-3 border border-[#E8D8C8]/25 pointer-events-none" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-3 -left-3 w-2/3 h-2/3 border border-[#713B50]/35 pointer-events-none"
          />
        </div>

        {/* Narrative column */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="font-display-en text-xs tracking-[0.26em] text-[#713B50] uppercase mb-3">
            The House of Ramis
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#321D2B] leading-[1.32] mb-5">
            رامیس؛ شکوهی که از سادگی اصیل جان می‌گیرد
          </h2>
          <p className="text-[15px] leading-[1.95] text-[#321D2B]/80 mb-8 max-w-[54ch]">
            خانه مد رامیس با باور به اینکه زیبایی واقعی در تعادل میان ظرافت، تناسب و
            کیفیت نهفته است شکل گرفت. ما لباس‌هایی را خلق می‌کنیم که تابع هیاهوی زودگذر
            مد نیستند و برای شب‌هایی طراحی می‌شوند که خاطره آن‌ها سال‌ها همراه شما می‌ماند.
          </p>

          <div className="divide-y divide-[#321D2B]/14 border-t border-b border-[#321D2B]/14">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-4 flex items-start gap-5">
                <span className="font-display-en text-base text-[#713B50] font-semibold shrink-0 pt-0.5 tabular-nums-fa">
                  {pillar.index}
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#321D2B] mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#321D2B]/75 leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
