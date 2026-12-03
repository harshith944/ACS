import React, { useId } from 'react';

interface AcsLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AcsLogo: React.FC<AcsLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const isLight = variant === 'light';

  const primaryFill = isLight ? '#FFFFFF' : '#071D38';
  const accentBarFill = isLight ? '#E2E8F0' : '#071D38';
  const primaryTextClass = isLight ? 'text-white' : 'text-[#071D38]';

  const sizeConfig = {
    sm: {
      svgWidth: 92,
      svgHeight: 35,
      line1: 'text-[11px] sm:text-[13px] tracking-[0.04em]',
      line2: 'text-[9.5px] sm:text-[10.5px] tracking-[0.32em]',
      ruleWidth: 'w-6 sm:w-8',
      gapY: 'gap-0.5',
    },
    md: {
      svgWidth: 118,
      svgHeight: 46,
      line1: 'text-[13px] sm:text-[15px] tracking-[0.04em]',
      line2: 'text-[10.5px] sm:text-[12px] tracking-[0.34em]',
      ruleWidth: 'w-8 sm:w-10',
      gapY: 'gap-1',
    },
    lg: {
      svgWidth: 146,
      svgHeight: 58,
      line1: 'text-[15px] sm:text-[17px] tracking-[0.04em]',
      line2: 'text-[12px] sm:text-[13px] tracking-[0.36em]',
      ruleWidth: 'w-10 sm:w-12',
      gapY: 'gap-1',
    },
  }[size];

  return (
    <span className={`inline-flex flex-col items-center shrink-0 select-none ${sizeConfig.gapY} ${className}`}>
      {/* ACS Mark faithful to the firm's logo: Navy A, Metallic Gold Swoosh C with 3 Ascending Bars, Navy S */}
      <svg
        width={sizeConfig.svgWidth}
        height={sizeConfig.svgHeight}
        viewBox="0 0 220 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={`goldMain-${uid}`} x1="36" y1="74" x2="152" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8C621B" />
            <stop offset="28%" stopColor="#D7B46A" />
            <stop offset="48%" stopColor="#F5E0A3" />
            <stop offset="72%" stopColor="#C6A15B" />
            <stop offset="100%" stopColor="#8A5E14" />
          </linearGradient>
          <linearGradient id={`goldBevel-${uid}`} x1="70" y1="84" x2="148" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7A5210" />
            <stop offset="50%" stopColor="#E6C87E" />
            <stop offset="100%" stopColor="#9A6F22" />
          </linearGradient>
        </defs>

        {/* Letter A (split cleanly where the gold C ribbon sweeps diagonally across) */}
        <path
          d="M39 10H54L69 44C65 48 61 52 57 56L46.5 29.5L26 82H11L39 10Z"
          fill={primaryFill}
        />
        {/* Curved inner crossbar of A */}
        <path
          d="M29 59C39 57.5 47.5 54 55 48.5L56.5 55.5C48 62.5 37.5 66.5 26 67.5L29 59Z"
          fill={primaryFill}
        />
        {/* Lower right foot of A below the gold swoosh */}
        <path
          d="M65.5 61.5L74 53L87 82H72.5L65.5 61.5Z"
          fill={primaryFill}
        />

        {/* Metallic Gold Swoosh C */}
        <path
          d="M36 70.5C50 66.5 61.5 56 71 42C83.5 23 101 8 124 8C136.5 8 147 12.5 153 19.5L148.5 26C141.5 20.5 133 17.5 123 17.5C105.5 17.5 92.5 28 84 44.5C78.5 55.5 79.5 74.5 97.5 78.5C116 82.5 136 76 150 61.5C142.5 77 127 86.5 107.5 86.5C86 86.5 72.5 74.5 69.5 56.5C61 65.5 49.5 71 36 70.5Z"
          fill={`url(#goldMain-${uid})`}
        />
        {/* Inner sculptural ridge on Gold C for metallic depth */}
        <path
          d="M84 44.5C76 59 83.5 80 105 82.5C121.5 84.5 137 77 148 64.5C136.5 75.5 119.5 79.5 104 77C86.5 74 80.5 57.5 88.5 42C97.5 24.5 112 16 127.5 16C136.5 16 144 19 150 23.5L152 20.5C145 14.5 135 11.5 124.5 11.5C106 11.5 91.5 26 84 44.5Z"
          fill={`url(#goldBevel-${uid})`}
          opacity="0.75"
        />

        {/* Three Ascending Financial Bars inside C */}
        <path d="M104 59L111.5 54V72H104V59Z" fill={accentBarFill} />
        <path d="M115 50.5L122.5 45V72H115V50.5Z" fill={accentBarFill} />
        <path d="M126 41L134 34.5V72H126V41Z" fill={accentBarFill} />

        {/* Letter S */}
        <path
          d="M180.5 83.5C169.5 83.5 159.5 80 152.5 74.5L158 63.5C164.5 68.5 172.5 71.5 180.5 71.5C189.5 71.5 194.5 67.5 194.5 61.5C194.5 55.5 189.5 52.5 178.5 49.5C163.5 45.5 154.5 39.5 154.5 27C154.5 14.5 165.5 7.5 181 7.5C191 7.5 199.5 10.5 206 14.5L200.5 25.5C194.5 21.5 187.5 19.5 180.5 19.5C172.5 19.5 168 22.5 168 27C168 32 173 34.5 183.5 37.5C199 41.5 208 48 208 61C208 75 197 83.5 180.5 83.5Z"
          fill={primaryFill}
        />
      </svg>

      {/* Two Names / Lines Below the Logo */}
      <span className={`font-sans font-extrabold uppercase leading-none whitespace-nowrap ${sizeConfig.line1} ${primaryTextClass}`}>
        ANJANEYULU &amp; CHANDRA SEKHAR
      </span>

      <span className="inline-flex items-center justify-center gap-2 leading-none">
        <span className={`h-[1.5px] bg-[#C6A15B] ${sizeConfig.ruleWidth}`} aria-hidden="true" />
        <span className={`font-sans font-bold uppercase whitespace-nowrap ${sizeConfig.line2} ${primaryTextClass}`}>
          ASSOCIATES
        </span>
        <span className={`h-[1.5px] bg-[#C6A15B] ${sizeConfig.ruleWidth}`} aria-hidden="true" />
      </span>
    </span>
  );
};
