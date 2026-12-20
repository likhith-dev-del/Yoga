import { useState } from 'react';
import { CameraIcon, LotusIcon } from './Icons';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  placeholderTitle: string;
  placeholderHint?: string;
  tone?: 'warm' | 'sage' | 'stone' | 'clay';
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

const toneClasses: Record<NonNullable<MediaFrameProps['tone']>, string> = {
  warm: 'bg-gradient-to-br from-surface-warm via-surface-stone to-[#E3DBD2] text-surface-taupe',
  sage: 'bg-gradient-to-br from-accent-sage-soft via-[#E6ECE1] to-[#D8E1D3] text-accent-sage',
  stone: 'bg-gradient-to-br from-surface-stone via-[#E4DDD4] to-[#D6CCC0] text-surface-taupe',
  clay: 'bg-gradient-to-br from-accent-clay-soft via-[#EFE2D9] to-[#E5D3C6] text-accent-clay',
};

/**
 * Displays a real photograph with safe responsive cropping (never distorting proportions)
 * and falls back gracefully to a serene editorial frame when the photo path has not yet
 * been supplied by the trainer.
 */
export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  objectPosition = '50% 25%',
  fit = 'cover',
  placeholderTitle,
  placeholderHint,
  tone = 'warm',
  priority = false,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const isContain = fit === 'contain';

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${isContain ? 'bg-surface-stone' : ''} ${className}`}
    >
      {showImage ? (
        <>
          {isContain && (
            <img
              src={src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 pointer-events-none"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setFailed(true)}
            style={{ objectPosition }}
            className={`relative w-full h-full ${isContain ? 'object-contain' : 'object-cover'} transition-transform duration-500 ease-out ${imgClassName}`}
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`w-full h-full flex flex-col items-center justify-center text-center px-lg py-md relative ${toneClasses[tone]}`}
        >
          {/* Subtle decorative organic rings matching Stitch warm editorial aesthetic */}
          <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full border border-current/15 pointer-events-none" />
          <div className="absolute -bottom-12 -left-10 w-44 h-44 rounded-full border border-current/10 pointer-events-none" />

          <div className="relative flex flex-col items-center gap-sm max-w-[240px]">
            <div className="w-12 h-12 rounded-full bg-canvas/75 border border-current/20 flex items-center justify-center">
              <LotusIcon className="w-6 h-6" />
            </div>
            <p className="font-headline text-[20px] leading-[24px] text-ink-primary font-medium">
              {placeholderTitle}
            </p>
            {placeholderHint && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-canvas/70 border border-border-subtle font-label text-[11px] text-ink-muted">
                <CameraIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[200px]">{placeholderHint}</span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
