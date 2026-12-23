import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { DEMO_CONTACT } from '../data/ramisData';
import { RamisLogo } from './RamisLogo';

export function Footer() {
  return (
    <footer
      id="contact"
      className="surface-plum-editorial text-[#E8D8C8] pt-20 pb-10 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#B58A72]/25">
          {/* Brand column */}
          <div className="md:col-span-4">
            <RamisLogo tone="light" size="md" />
            <p className="mt-5 text-sm leading-[1.95] text-[#E8D8C8]/78 max-w-sm">
              رامیس؛ شکوهی که ماندگار می‌شود. بوتیک لباس شب، مجلسی و نامزدی با تمرکز بر
              دوخت اصیل، پارچه‌های فاخر و طراحی متمایز زنانه.
            </p>
            <p className="mt-4 text-[11px] text-[#B58A72]">
              این وب‌سایت نسخه نمایشی فرانت‌اند است و اطلاعات تماس درج‌شده فرضی و قابل ویرایش هستند.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#F7F0E8] mb-4">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-[#E8D8C8]/78">
              <li>
                <a href="#collections" className="hover:text-[#F7F0E8] transition-colors">
                  کلکسیون‌ها
                </a>
              </li>
              <li>
                <a href="#new-arrivals" className="hover:text-[#F7F0E8] transition-colors">
                  تازه‌های فصل
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-[#F7F0E8] transition-colors">
                  فروشگاه کامل
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F7F0E8] transition-colors">
                  داستان رامیس
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F7F0E8] transition-colors">
                  پرسش‌های متداول
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#F7F0E8] mb-4">راهنمای خرید</h3>
            <ul className="space-y-2.5 text-sm text-[#E8D8C8]/78">
              <li>
                <a href="#faq" className="hover:text-[#F7F0E8] transition-colors">
                  شرایط ثبت سفارش
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F7F0E8] transition-colors">
                  راهنمای سایزبندی
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F7F0E8] transition-colors">
                  ارسال و بسته‌بندی
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F7F0E8] transition-colors">
                  تعویض و بازگشت
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details (clearly fictional demo) */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#F7F0E8] mb-4">
              ارتباط با آتلیه (اطلاعات نمایشی)
            </h3>
            <ul className="space-y-3 text-sm text-[#E8D8C8]/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B58A72] shrink-0 mt-1" strokeWidth={1.6} />
                <span className="leading-relaxed">{DEMO_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B58A72] shrink-0" strokeWidth={1.6} />
                <span className="tabular-nums-fa" dir="ltr">
                  {DEMO_CONTACT.phone}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B58A72] shrink-0" strokeWidth={1.6} />
                <span dir="ltr">{DEMO_CONTACT.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#B58A72] shrink-0" strokeWidth={1.6} />
                <span>{DEMO_CONTACT.hours}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-4 text-xs text-[#E8D8C8]/75">
              <a
                href="#contact"
                className="border-b border-[#B58A72]/50 pb-0.5 hover:text-[#F7F0E8] transition-colors"
                dir="ltr"
              >
                Instagram · {DEMO_CONTACT.instagram}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E8D8C8]/65">
          <p>© ۱۴۰۵ خانه مد رامیس (RAMIS) — تمامی حقوق محفوظ است.</p>
          <p>نسخه نمایشی پورتفولیو · بدون تراکنش واقعی</p>
        </div>
      </div>
    </footer>
  );
}
