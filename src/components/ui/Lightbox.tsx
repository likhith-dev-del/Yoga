import { useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';
import { Badge } from './Badge';
import { MediaFrame } from './MediaFrame';

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  caption?: string;
  badge?: string;
  badgeVariant?: 'warm' | 'sage' | 'clay';
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  placeholderHint?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const total = items.length;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];

  const handlePrev = () => onChangeIndex((activeIndex - 1 + total) % total);
  const handleNext = () => onChangeIndex((activeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-md lg:p-xl bg-ink-primary/85 backdrop-blur-sm animate-fade-only"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-2xl bg-canvas border border-border-subtle overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-md px-lg py-md border-b border-border-subtle bg-surface-warm">
          <div className="flex items-center gap-sm min-w-0">
            {current.badge && (
              <Badge variant={current.badgeVariant ?? 'sage'}>{current.badge}</Badge>
            )}
            <span className="font-mono text-body-sm text-ink-muted tabular-nums">
              {activeIndex + 1} / {total}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-canvas border border-border-subtle text-ink-primary hover:bg-surface-stone transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Image preview */}
        <div className="relative flex-1 min-h-0 bg-surface-stone flex items-center justify-center">
          <MediaFrame
            src={current.imageSrc}
            alt={current.imageAlt}
            aspectClass="aspect-[16/10] max-h-[60vh]"
            objectPosition="center center"
            fit="contain"
            placeholderTitle={current.title}
            placeholderHint={current.placeholderHint}
            tone={current.badgeVariant === 'clay' ? 'clay' : 'sage'}
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-md top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-canvas/95 border border-border-subtle text-ink-primary hover:bg-surface-warm transition-colors shadow-sm"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-md top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-canvas/95 border border-border-subtle text-ink-primary hover:bg-surface-warm transition-colors shadow-sm"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption footer */}
        <div className="px-lg py-md bg-canvas border-t border-border-subtle flex flex-col gap-xs">
          <h3 id="lightbox-title" className="font-headline text-headline-md text-ink-primary">
            {current.title}
          </h3>
          {current.subtitle && (
            <p className="font-label text-label-sm text-accent-clay">{current.subtitle}</p>
          )}
          {current.caption && (
            <p className="font-body text-body-md text-ink-muted text-pretty">{current.caption}</p>
          )}
        </div>
      </div>
    </div>
  );
}
