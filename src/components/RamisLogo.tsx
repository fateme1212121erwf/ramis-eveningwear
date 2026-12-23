interface RamisLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function RamisLogo({ tone = 'dark', size = 'md' }: RamisLogoProps) {
  const textColor = tone === 'light' ? 'text-[#F7F0E8]' : 'text-[#321D2B]';
  const subColor = tone === 'light' ? 'text-[#E8D8C8]/80' : 'text-[#713B50]';
  const strokeColor = tone === 'light' ? '#B58A72' : '#713B50';
  const iconSize = size === 'sm' ? 22 : size === 'lg' ? 32 : 26;
  const wordClass =
    size === 'sm'
      ? 'text-[19px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[30px] tracking-[0.26em]'
        : 'text-[22px] tracking-[0.24em]';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 select-none ${textColor}`}>
      {/* Minimal feminine architectural arch & draped silk diamond emblem */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 3C11.5 9.5 8 15.8 8 22.2C8 27.6 12.5 32 18 32C23.5 32 28 27.6 28 22.2C28 15.8 24.5 9.5 18 3Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M18 8.5L22.5 18L18 27.5L13.5 18L18 8.5Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill="none"
        />
        <circle cx="18" cy="18" r="1.4" fill="#B58A72" />
      </svg>

      <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
        <span className={`font-display-en font-semibold leading-none ${wordClass}`}>
          RAMIS
        </span>
        <span className={`text-xs font-medium leading-none ${subColor}`}>رامیس</span>
      </span>
    </span>
  );
}
