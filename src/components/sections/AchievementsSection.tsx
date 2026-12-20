import { useMemo, useState } from 'react';
import { ACHIEVEMENTS } from '../../data/trainer';
import { Badge } from '../ui/Badge';
import { AwardIcon, ExpandIcon } from '../ui/Icons';
import { Lightbox, type LightboxItem } from '../ui/Lightbox';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../ui/Reveal';

export function AchievementsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const hasIllustrativeItems = ACHIEVEMENTS.some((item) => item.isPlaceholder);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      ACHIEVEMENTS.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.isPlaceholder ? 'Illustrative preview image' : item.issuerOrContext,
        caption: item.description,
        badge: item.category,
        badgeVariant: item.category === 'International' ? 'sage' : 'clay',
        imageSrc: item.imageSrc,
        imageAlt: item.imageAlt,
      })),
    []
  );

  return (
    <section id="achievements" className="py-2xl lg:py-3xl bg-canvas">
      <div className="max-w-7xl mx-auto px-lg lg:px-xl flex flex-col gap-xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
            <div className="flex flex-col gap-sm max-w-xl">
              <Badge variant="warm">Credentials &amp; Milestones</Badge>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-ink-primary text-balance">
                Achievements &amp; Recognition
              </h2>
            </div>
            <div className="flex flex-col gap-xs max-w-md">
              <p className="font-body text-body-md text-ink-muted text-pretty">
                An editorial overview of certification, cross-border instruction, workshops, and
                professional growth.
              </p>
              {hasIllustrativeItems && (
                <p className="font-label text-[12px] text-accent-clay">
                  Illustrative imagery shown — verified credentials will be published once provided.
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {ACHIEVEMENTS.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 60}>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group h-full w-full text-left flex flex-col rounded-2xl bg-surface-warm border border-border-subtle overflow-hidden hover:border-surface-taupe hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative w-full overflow-hidden">
                  <MediaFrame
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    aspectClass="aspect-[3/2]"
                    objectPosition="50% 40%"
                    placeholderTitle={item.category}
                    tone={index % 2 === 0 ? 'stone' : 'sage'}
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-sm left-sm right-sm flex items-center justify-between gap-xs">
                    <Badge variant="canvas">{item.category}</Badge>
                    {item.isPlaceholder && (
                      <span className="px-2.5 py-0.5 rounded-full bg-ink-primary/65 backdrop-blur-sm text-ink-on-dark font-label text-[10px] tracking-wide">
                        Illustrative
                      </span>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-sm right-sm inline-flex items-center justify-center w-8 h-8 rounded-full bg-canvas/90 border border-border-subtle text-ink-primary opacity-90 group-hover:opacity-100 group-hover:bg-ink-primary group-hover:text-ink-on-dark transition-colors"
                  >
                    <ExpandIcon className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="p-md sm:p-lg flex flex-col gap-xs flex-1">
                  {!item.isPlaceholder && item.issuerOrContext && (
                    <div className="flex items-start gap-xs text-accent-clay">
                      <AwardIcon className="w-4 h-4 shrink-0 mt-0.5" />
                      <span className="font-label text-label-sm">{item.issuerOrContext}</span>
                    </div>
                  )}
                  <h3 className="font-headline text-[22px] leading-[28px] text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted text-pretty">
                    {item.description}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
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
