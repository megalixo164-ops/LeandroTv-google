import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'symbol' | 'mono' | 'badge' | 'inverted';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom';
  customSize?: number;
  className?: string;
  showBadge?: boolean;
}

export default function BrandLogo({
  variant = 'full',
  size = 'md',
  customSize,
  className = '',
  showBadge = true,
}: BrandLogoProps) {
  // Dimension mappings in px
  const dimensions = {
    sm: { symbol: 24, font: 'text-sm', sub: 'text-[9px]' },
    md: { symbol: 36, font: 'text-lg', sub: 'text-[10px]' },
    lg: { symbol: 48, font: 'text-2xl', sub: 'text-xs' },
    xl: { symbol: 64, font: 'text-3xl', sub: 'text-sm' },
    '2xl': { symbol: 80, font: 'text-4xl', sub: 'text-base' },
    custom: { symbol: customSize || 40, font: 'text-lg', sub: 'text-[10px]' }
  }[size];

  const symbolSize = customSize || dimensions.symbol;

  // Pure SVG Emblem with the exact required Gradient System:
  // Circle: Top Orange (#FF6B00) -> Crimson Red (#FF1E56) -> Violet Purple (#8B5CF6) -> Royal Electric Blue (#2563EB)
  // Play Triangle: Slightly shifted to the right for optical centering, with horizontal gradient from Orange (#FF6B00) to Red (#FF1E56)
  const renderSymbol = () => {
    if (variant === 'mono') {
      return (
        <svg
          width={symbolSize}
          height={symbolSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        >
          {/* Monochromatic Solid Circle */}
          <circle cx="50" cy="50" r="48" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="3" />
          {/* Monochromatic Play button shifted +4px right (cx 54 instead of 50) */}
          <path
            d="M44 32.5C44 30.8 45.9 29.8 47.3 30.7L71.8 48.2C73.1 49.1 73.1 50.9 71.8 51.8L47.3 69.3C45.9 70.2 44 69.2 44 67.5V32.5Z"
            fill="currentColor"
          />
        </svg>
      );
    }

    const uniqueId = React.useId().replace(/:/g, '');
    const circleGradId = `ltv-circle-grad-${uniqueId}`;
    const playGradId = `ltv-play-grad-${uniqueId}`;
    const innerShadowId = `ltv-shadow-${uniqueId}`;
    const glowFilterId = `ltv-glow-${uniqueId}`;

    return (
      <div className="relative inline-flex items-center justify-center group shrink-0">
        <svg
          width={symbolSize}
          height={symbolSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 drop-shadow-[0_4px_16px_rgba(255,107,0,0.25)] transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_6px_22px_rgba(255,30,86,0.4)]"
        >
          <defs>
            {/* 1. Circle Gradient: Vertical flowing Orange -> Crimson -> Purple -> Royal Blue */}
            <linearGradient id={circleGradId} x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF6B00" />
              <stop offset="34%" stopColor="#FF1E56" />
              <stop offset="68%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>

            {/* 2. Play Triangle Gradient: Horizontal Left-to-Right Orange -> Crimson Red */}
            <linearGradient id={playGradId} x1="42" y1="50" x2="74" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="15%" stopColor="#FFF2EB" />
              <stop offset="60%" stopColor="#FFE0E6" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>

            {/* Subtle specular rim lighting */}
            <linearGradient id={`${circleGradId}-rim`} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
            </linearGradient>

            {/* Inner play shadow for dimensional pop */}
            <filter id={innerShadowId} x="0" y="0" width="100" height="100" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Outer Fluid Gradient Circle */}
          <circle cx="50" cy="50" r="48" fill={`url(#${circleGradId})`} />

          {/* Specular Edge Ring */}
          <circle cx="50" cy="50" r="47" stroke={`url(#${circleGradId}-rim)`} strokeWidth="2" fill="none" />

          {/* Dynamic Play Button: Shifted slightly to the right (x=44 to 73, optical center = 56) with rounded smooth vertices */}
          <path
            d="M44 32.2C44 30.5 45.9 29.4 47.4 30.3L72.2 48.1C73.6 49.0 73.6 51.0 72.2 51.9L47.4 69.7C45.9 70.6 44 69.5 44 67.8V32.2Z"
            fill="#FFFFFF"
            filter={`url(#${innerShadowId})`}
          />

          {/* Inner Play Accent: subtle gradient shimmer */}
          <path
            d="M46 35.5C46 34.4 47.2 33.7 48.2 34.3L68.8 49.0C69.7 49.6 69.7 50.4 68.8 51.0L48.2 65.7C47.2 66.3 46 65.6 46 64.5V35.5Z"
            fill={`url(#${playGradId})`}
            fillOpacity="0.95"
          />
        </svg>
      </div>
    );
  };

  if (variant === 'symbol' || variant === 'mono') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{renderSymbol()}</div>;
  }

  // Pure Logo on White/Light pill container for maximum contrast in key contact points
  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center gap-2.5 bg-white text-slate-900 px-3.5 py-1.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.12)] border border-slate-100 ${className}`}>
        {renderSymbol()}
        <div className="flex items-center tracking-tight font-display font-extrabold text-sm text-slate-900">
          <span>LEANDRO</span>
          <span className="text-[#FF1E56] ml-0.5">TV</span>
        </div>
      </div>
    );
  }

  // Default Expanded Brandmark (Symbol + Typography)
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Symbol with generous safe zone */}
      <div className="p-0.5">{renderSymbol()}</div>

      {/* Brand Typographic Lockup */}
      <div className="flex flex-col justify-center select-none">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-tight text-white font-display ${dimensions.font}`}>
            LEANDRO
          </span>
          <span className="bg-gradient-to-r from-[#FF6B00] via-[#FF1E56] to-[#8B5CF6] text-transparent bg-clip-text font-black tracking-tight font-display">
            TV
          </span>
          {showBadge && (
            <span className="ml-1 bg-gradient-to-r from-[#FF6B00]/15 via-[#FF1E56]/15 to-[#8B5CF6]/15 text-[#FF6B00] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-[#FF6B00]/30 tracking-wider">
              4K P2P
            </span>
          )}
        </div>
        <span className={`font-mono text-slate-400 tracking-wider uppercase font-medium mt-0.5 ${dimensions.sub}`}>
          Streaming & Live Ultra HD
        </span>
      </div>
    </div>
  );
}
