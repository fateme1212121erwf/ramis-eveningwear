import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { RamisLogo } from './RamisLogo';
import { toPersianDigits } from '../utils/format';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const NAV_LINKS = [
  { href: '#collections', label: 'کلکسیون‌ها' },
  { href: '#new-arrivals', label: 'تازه‌ها' },
  { href: '#catalog', label: 'فروشگاه' },
  { href: '#story', label: 'داستان ما' },
  { href: '#contact', label: 'تماس' },
];

export function Header({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
  onOpenWishlist,
}: HeaderProps) {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setSearchOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim announcement strip */}
      {showAnnouncement && (
        <div className="bg-[#321D2B] text-[#E8D8C8] h-8 px-4 flex items-center justify-center relative text-[11px] sm:text-xs border-b border-[#B58A72]/25">
          <p className="truncate px-6 font-normal tracking-wide">
            مجموعه جدید رامیس؛ جلوه‌ای تازه از شکوه زنانه
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="بستن اعلان"
            className="absolute left-3 p-1 text-[#E8D8C8]/70 hover:text-[#F7F0E8] transition-colors"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {/* Main 3-zone luxury header */}
      <header className="bg-[#F7F0E8]/94 backdrop-blur-md border-b border-[#B58A72]/35 shadow-[0_6px_24px_-18px_rgba(31,17,26,0.45)]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 -mr-2 text-[#321D2B] hover:text-[#713B50] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              )}
            </button>
            <a href="#top" className="shrink-0 whitespace-nowrap" aria-label="صفحه اصلی رامیس">
              <RamisLogo tone="dark" size="sm" />
            </a>
          </div>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="منوی اصلی"
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#321D2B]/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#713B50] transition-colors after:absolute after:bottom-0 after:right-0 after:h-px after:w-0 after:bg-[#B58A72] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Essential commerce icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="جستجو در محصولات"
              aria-expanded={searchOpen}
              className="w-10 h-10 flex items-center justify-center text-[#321D2B] hover:text-[#713B50] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`علاقه‌مندی‌ها (${toPersianDigits(wishlistCount)})`}
              className="relative w-10 h-10 flex items-center justify-center text-[#321D2B] hover:text-[#713B50] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 left-1 min-w-[16px] h-4 px-1 bg-[#B58A72] text-[#F7F0E8] text-[10px] font-medium flex items-center justify-center leading-none tabular-nums-fa">
                  {toPersianDigits(wishlistCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`سبد خرید (${toPersianDigits(cartCount)})`}
              className="relative h-10 px-2.5 inline-flex items-center gap-1.5 text-[#321D2B] hover:text-[#713B50] transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="text-[12px] font-medium tabular-nums-fa">
                ({toPersianDigits(cartCount)})
              </span>
            </button>
          </div>
        </div>

        {/* Sleek expandable search bar */}
        {searchOpen && (
          <div className="border-t border-[#321D2B]/10 bg-[#FBF7F2]">
            <form
              onSubmit={handleSubmit}
              className="max-w-[760px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-[#713B50] shrink-0" strokeWidth={1.6} />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجو بر اساس نام مدل، پارچه یا دسته‌بندی (مثلاً مخمل، ساتن، نامزدی)..."
                className="flex-1 bg-transparent text-sm text-[#321D2B] placeholder:text-[#321D2B]/45 focus:outline-none py-1.5"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs text-[#713B50] hover:underline whitespace-nowrap"
                >
                  پاک‌کردن
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#321D2B] text-[#F7F0E8] text-xs font-medium hover:bg-[#713B50] transition-colors whitespace-nowrap"
              >
                جستجو
              </button>
            </form>
          </div>
        )}

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="منوی موبایل"
            className="md:hidden border-t border-[#321D2B]/10 bg-[#F7F0E8] px-5 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#321D2B]/10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-sm font-medium text-[#321D2B] hover:text-[#713B50] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </div>
  );
}
