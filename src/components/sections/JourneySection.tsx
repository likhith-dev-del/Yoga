import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { JOURNEY_PHOTOS } from '../../data/trainer';
import type { JourneyRegion } from '../../types/studio';
import { Badge } from '../ui/Badge';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  MapPinIcon,
  PauseIcon,
  PlayIcon,
} from '../ui/Icons';
import { Lightbox, type LightboxItem } from '../ui/Lightbox';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../ui/Reveal';

type GalleryFilter = 'all' | JourneyRegion;

const FILTER_OPTIONS: { value: GalleryFilter; label: string }[] = [
  { value: 'all', label: 'All Moments' },
  { value: 'india', label: 'India' },
  { value: 'china', label: 'China' },
];

const SCROLL_SPEED_PX_PER_SEC = 44;

export function JourneySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const scrollPosRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  const visiblePhotos = useMemo(
    () =>
      filter === 'all'
        ? JOURNEY_PHOTOS
        : JOURNEY_PHOTOS.filter((item) => item.region === filter),
    [filter]
  );

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      visiblePhotos.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.location,
        caption: item.caption,
        badge: item.region === 'india' ? 'India' : 'China',
        badgeVariant: item.region === 'india' ? 'clay' : 'sage',
        imageSrc: item.imageSrc,
        imageAlt: item.imageAlt,
        objectPosition: item.objectPosition,
        placeholderHint: item.placeholderHint,
      })),
    [visiblePhotos]
  );

  // Reset loop position cleanly whenever the country filter changes
  useEffect(() => {
    scrollPosRef.current = 0;
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
    setLightboxIndex(null);
  }, [filter]);

  // Cleanup temporary interaction pause timer
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const pauseBrieflyForManualAction = useCallback((durationMs = 900) => {
    setIsPausedByInteraction(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPausedByInteraction(false);
    }, durationMs);
  }, []);

  // Seamless continuous infinite-loop auto-scroll driven by requestAnimationFrame
  useEffect(() => {
    if (!isAutoPlaying || isPausedByInteraction || lightboxIndex !== null) return;

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (timestamp: number) => {
      const track = trackRef.current;
      const firstSet = firstSetRef.current;

      if (track && firstSet) {
        const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
        lastTimestamp = timestamp;

        const loopWidth = firstSet.offsetWidth;
        if (loopWidth > 0) {
          let nextPos = scrollPosRef.current + SCROLL_SPEED_PX_PER_SEC * dt;
          if (nextPos >= loopWidth) {
            nextPos -= loopWidth;
          } else if (nextPos < 0) {
            nextPos += loopWidth;
          }
          scrollPosRef.current = nextPos;
          track.scrollLeft = nextPos;
        }
      } else {
        lastTimestamp = timestamp;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isAutoPlaying, isPausedByInteraction, lightboxIndex, filter]);

  // Keep internal accumulator synchronized when users swipe or scroll manually
  const handleManualScroll = () => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    const loopWidth = firstSet.offsetWidth;
    if (loopWidth <= 0) return;

    let current = track.scrollLeft;
    if (current >= loopWidth) {
      current -= loopWidth;
      track.scrollLeft = current;
    }
    scrollPosRef.current = current;
  };

  const scrollTrack = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    const loopWidth = firstSet.offsetWidth;
    if (loopWidth <= 0) return;

    pauseBrieflyForManualAction(1000);

    const step = Math.min(390, Math.max(280, track.clientWidth * 0.75));
    let target = track.scrollLeft + (direction === 'next' ? step : -step);

    if (direction === 'prev' && target < 0) {
      // Jump seamlessly into the duplicate half before scrolling backwards
      const shifted = track.scrollLeft + loopWidth;
      track.scrollLeft = shifted;
      scrollPosRef.current = shifted;
      target = shifted - step;
    } else if (direction === 'next' && target >= loopWidth) {
      target = track.scrollLeft + step;
    }

    track.scrollTo({ left: target, behavior: 'smooth' });
  };

  const renderCard = (
    photo: (typeof visiblePhotos)[number],
    index: number,
    isClone: boolean
  ) => (
    <button
      key={`${isClone ? 'clone' : 'orig'}-${photo.id}`}
      type="button"
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone ? true : undefined}
      onClick={() => setLightboxIndex(index)}
      className="group shrink-0 w-[82vw] sm:w-[340px] lg:w-[380px] text-left rounded-2xl bg-canvas border border-border-subtle overflow-hidden hover:border-surface-taupe transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col"
    >
      <div className="relative w-full overflow-hidden">
        <MediaFrame
          src={photo.imageSrc}
          alt={isClone ? '' : photo.imageAlt}
          aspectClass="aspect-[4/3]"
          objectPosition={photo.objectPosition ?? '50% 25%'}
          fit={photo.fit ?? 'cover'}
          placeholderTitle={photo.title}
          placeholderHint={photo.placeholderHint}
          tone={photo.region === 'india' ? 'clay' : 'sage'}
          imgClassName="group-hover:scale-[1.03]"
        />
        <div className="absolute top-md left-md">
          <Badge variant={photo.region === 'india' ? 'clay' : 'sage'}>
            {photo.region === 'india' ? 'India' : 'China'}
          </Badge>
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-md right-md inline-flex items-center justify-center w-9 h-9 rounded-full bg-canvas/90 border border-border-subtle text-ink-primary opacity-90 group-hover:opacity-100 group-hover:bg-ink-primary group-hover:text-ink-on-dark transition-colors"
        >
          <ExpandIcon className="w-4 h-4" />
        </span>
      </div>

      <div className="p-lg flex flex-col gap-xs flex-1">
        <span className="inline-flex items-center gap-xs font-label text-label-sm text-accent-clay">
          <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{photo.location}</span>
        </span>
        <h3 className="font-headline text-headline-md text-ink-primary">{photo.title}</h3>
        <p className="font-body text-body-sm text-ink-muted text-pretty">{photo.caption}</p>
        {photo.tags && photo.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-xs pt-sm mt-auto">
            {photo.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-surface-warm border border-border-subtle font-label text-[11px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );

  return (
    <section
      id="journey"
      className="py-2xl lg:py-3xl bg-surface-warm border-y border-border-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-lg lg:px-xl flex flex-col gap-xl">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-lg">
            <div className="flex flex-col gap-sm max-w-2xl">
              <Badge variant="canvas">International Experience</Badge>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-ink-primary text-balance">
                A Journey Beyond Borders
              </h2>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Moments from guiding Indian and Chinese students through attentive movement,
                breathwork, and stillness. Filter by region, watch the continuous gallery loop, or
                select any photo for fullscreen view.
              </p>
            </div>

            {/* Category Filters + Playback & Arrow Controls */}
            <div className="flex flex-wrap items-center gap-sm">
              <div
                role="group"
                aria-label="Filter journey photographs by country"
                className="flex items-center gap-xs p-1 rounded-full bg-canvas border border-border-subtle"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = filter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(option.value)}
                      className={`px-md py-xs rounded-full font-label text-label-sm transition-colors ${
                        active
                          ? 'bg-ink-primary text-ink-on-dark'
                          : 'text-ink-muted hover:text-ink-primary hover:bg-surface-warm'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-xs">
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-pressed={!isAutoPlaying}
                  aria-label={isAutoPlaying ? 'Pause automatic scrolling' : 'Resume automatic scrolling'}
                  className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-canvas border border-border-subtle text-ink-primary hover:bg-surface-stone transition-colors font-label text-label-sm"
                >
                  {isAutoPlaying ? (
                    <>
                      <PauseIcon className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <PlayIcon className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => scrollTrack('prev')}
                  aria-label="Scroll gallery left"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-canvas border border-border-subtle text-ink-primary hover:bg-surface-stone transition-colors"
                >
                  <ChevronLeftIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('next')}
                  aria-label="Scroll gallery right"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-canvas border border-border-subtle text-ink-primary hover:bg-surface-stone transition-colors"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Seamless Infinite-Loop Horizontal Gallery Track */}
        <div
          ref={trackRef}
          onScroll={handleManualScroll}
          onMouseEnter={() => setIsPausedByInteraction(true)}
          onMouseLeave={() => setIsPausedByInteraction(false)}
          onTouchStart={() => pauseBrieflyForManualAction(1600)}
          onFocus={() => setIsPausedByInteraction(true)}
          onBlur={() => setIsPausedByInteraction(false)}
          aria-label="International yoga journey infinite auto-scrolling photo gallery"
          className="flex overflow-x-auto pb-sm no-scrollbar select-none"
        >
          {/* Primary set (measured for exact seamless loop seam) */}
          <div ref={firstSetRef} className="flex gap-lg pr-lg shrink-0 items-stretch">
            {visiblePhotos.map((photo, index) => renderCard(photo, index, false))}
          </div>

          {/* Seamless duplicate set for continuous infinite looping */}
          <div aria-hidden="true" className="flex gap-lg pr-lg shrink-0 items-stretch">
            {visiblePhotos.map((photo, index) => renderCard(photo, index, true))}
          </div>
        </div>

        <p className="font-body text-body-sm text-ink-muted flex flex-wrap items-center justify-between gap-sm">
          <span>
            {visiblePhotos.length} unique{' '}
            {visiblePhotos.length === 1 ? 'photograph' : 'photographs'} in continuous loop · Pauses
            on hover, focus, or fullscreen view.
          </span>
          <span className="text-ink-muted">Click any card to inspect in fullscreen</span>
        </p>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
