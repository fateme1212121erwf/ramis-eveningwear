import { useState } from 'react';
import { Product } from '../types/boutique';

interface AtelierCardMediaProps {
  product: Product;
  className?: string;
  objectPosition?: string;
}

export function AtelierCardMedia({
  product,
  className = '',
  objectPosition,
}: AtelierCardMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);

  // Careful per-dress art-direction framing so embroidery and silhouettes sit perfectly
  const computedPosition =
    objectPosition ??
    (product.id === 'ramis-champagne-satin'
      ? 'object-[50%_16%] scale-[1.08]'
      : product.id === 'ramis-rosegold-artisan'
        ? 'object-[50%_20%]'
        : product.id === 'ramis-noir-cape'
          ? 'object-[50%_14%]'
          : 'object-[50%_12%]');

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={product.imageAlt || product.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${computedPosition} transition-transform duration-700 ease-out group-hover:scale-[1.06] ${className}`}
      />
    );
  }

  const visual = product.atelierVisual ?? {
    editionNumber: product.code,
    fabricLabel: product.fabric,
    silhouetteNote: product.categoryLabel,
    texture: 'silk' as const,
    primaryColor: '#5B2C3E',
    secondaryColor: '#321D2B',
    highlightColor: '#C49A83',
    englishSubtitle: 'Ramis Atelier Archive',
  };

  const textureClass =
    visual.texture === 'lace'
      ? 'weave-texture-lace'
      : visual.texture === 'pleat'
        ? 'weave-texture-pleat'
        : 'weave-texture-silk';

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-between p-5 text-[#F7F0E8] select-none transition-transform duration-700 ease-out group-hover:scale-[1.03] ${className}`}
      style={{
        backgroundImage: `radial-gradient(ellipse 90% 62% at 22% 18%, ${visual.highlightColor}52, transparent 58%), radial-gradient(ellipse 75% 75% at 85% 85%, rgba(20, 10, 17, 0.72), transparent 62%), linear-gradient(155deg, ${visual.primaryColor} 0%, ${visual.secondaryColor} 100%)`,
      }}
    >
      {/* Rich textile weave & metallic thread sheen */}
      <div className={`absolute inset-0 pointer-events-none ${textureClass}`} />
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: `linear-gradient(125deg, transparent 22%, ${visual.highlightColor}36 46%, transparent 66%)`,
        }}
      />

      {/* Double architectural hairline frame with subtle corner diamonds */}
      <div className="absolute inset-3 border border-[#E8D8C8]/30 pointer-events-none" />
      <div className="absolute inset-4.5 border border-[#B58A72]/28 pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#E8D8C8]/85 px-1">
        <span className="font-display-en tracking-[0.2em]">{visual.editionNumber}</span>
        <span>آرشیو آتلیه</span>
      </div>

      <div className="relative z-10 text-center px-3 my-auto">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-6 h-px bg-[#B58A72]/80" />
          <span className="w-1.5 h-1.5 rotate-45 border border-[#E8D8C8]/80" />
          <span className="w-6 h-px bg-[#B58A72]/80" />
        </div>
        <p className="font-display-en italic text-[18px] tracking-[0.06em] text-[#E8D8C8] mb-1.5">
          {visual.englishSubtitle}
        </p>
        <p className="text-[15px] font-medium text-[#F7F0E8] leading-relaxed">
          {visual.fabricLabel}
        </p>
        <p className="text-[11px] text-[#E8D8C8]/80 mt-1.5">
          {visual.silhouetteNote}
        </p>
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="w-6 h-px bg-[#B58A72]/80" />
          <span className="w-1.5 h-1.5 rotate-45 border border-[#E8D8C8]/80" />
          <span className="w-6 h-px bg-[#B58A72]/80" />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#E8D8C8]/85 px-1">
        <span>کد {product.code}</span>
        <span className="flex items-center gap-1.5">
          {product.colors.slice(0, 3).map((color) => (
            <span
              key={color.id}
              className="w-2.5 h-2.5 rounded-full border border-[#F7F0E8]/60 inline-block shadow-sm"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
