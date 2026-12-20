import type { SVGProps } from 'react';

interface LotusMarkProps extends SVGProps<SVGSVGElement> {
  variant?: 'light' | 'dark';
}

/**
 * Minimal, symmetrical lotus-inspired emblem built from the site's
 * sage green (#46553C), warm cream (#F5F3F0), and earthy clay (#875137 / #D8B39A) palette.
 */
export function LotusMark({
  variant = 'dark',
  className = 'w-8 h-8',
  ...props
}: LotusMarkProps) {
  const isLight = variant === 'light';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="10"
        fill={isLight ? 'rgba(245, 243, 240, 0.14)' : '#46553C'}
        stroke={isLight ? 'rgba(245, 243, 240, 0.34)' : 'rgba(70, 85, 60, 0.2)'}
        strokeWidth="1"
      />
      {/* Center petal */}
      <path
        d="M18 8.2C15.55 12.35 15.55 17.35 18 21.5C20.45 17.35 20.45 12.35 18 8.2Z"
        fill={isLight ? '#FFFFFF' : '#F5F3F0'}
      />
      {/* Inner left & right petals */}
      <path
        d="M16.95 21.25C13.45 19.6 11.15 16.45 10.65 12.45C13.65 13.4 15.95 15.85 17.25 19.25"
        fill={isLight ? '#EAE5DF' : '#E3DDD4'}
        fillOpacity="0.92"
      />
      <path
        d="M19.05 21.25C22.55 19.6 24.85 16.45 25.35 12.45C22.35 13.4 20.05 15.85 18.75 19.25"
        fill={isLight ? '#EAE5DF' : '#E3DDD4'}
        fillOpacity="0.92"
      />
      {/* Delicate outer petals in earthy clay tone */}
      <path
        d="M7.6 19.95C10.2 18.55 13.05 18.95 15.45 21.1"
        stroke={isLight ? '#D8B39A' : '#D5A98C'}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M28.4 19.95C25.8 18.55 22.95 18.95 20.55 21.1"
        stroke={isLight ? '#D8B39A' : '#D5A98C'}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Grounding horizon arc & center dot */}
      <path
        d="M10.2 24.6C12.85 25.65 15.45 26.2 18 26.2C20.55 26.2 23.15 25.65 25.8 24.6"
        stroke={isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(245, 243, 240, 0.8)'}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="18" cy="23.5" r="1.25" fill={isLight ? '#D8B39A' : '#D5A98C'} />
    </svg>
  );
}

interface BrandLogoProps {
  name: string;
  tagline?: string;
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  name,
  tagline,
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const isLight = variant === 'light';

  const iconSize =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8 sm:w-9 sm:h-9';
  const wordmarkSize =
    size === 'sm'
      ? 'text-[20px] leading-[22px]'
      : size === 'lg'
        ? 'text-[28px] leading-[30px]'
        : 'text-[22px] sm:text-[25px] leading-[24px]';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <LotusMark variant={variant} className={`${iconSize} shrink-0`} />
      <span className="flex flex-col">
        <span
          className={`font-headline font-medium tracking-[-0.01em] whitespace-nowrap ${wordmarkSize} ${
            isLight ? 'text-ink-on-dark' : 'text-ink-primary'
          }`}
        >
          {name}
        </span>
        {showTagline && tagline && (
          <span
            className={`font-label text-[10px] sm:text-[11px] tracking-[0.04em] leading-[14px] mt-0.5 ${
              isLight ? 'text-ink-on-dark-muted/90' : 'text-accent-sage'
            }`}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
