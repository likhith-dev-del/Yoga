import { TRAINER_PROFILE } from '../../data/trainer';
import { Badge } from '../ui/Badge';
import { AwardIcon, GlobeIcon, LotusIcon } from '../ui/Icons';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../ui/Reveal';

export function AboutTrainerSection() {
  const { about, name, title } = TRAINER_PROFILE;

  return (
    <section id="about" className="py-2xl lg:py-3xl bg-canvas">
      <div className="max-w-7xl mx-auto px-lg lg:px-xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
            {/* Large Trainer Portrait Frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-8">
              <div className="rounded-2xl overflow-hidden border border-border-subtle bg-surface-warm p-sm shadow-sm">
                <MediaFrame
                  src={about.photoSrc}
                  alt={about.photoAlt}
                  aspectClass={about.aspectClass ?? 'aspect-square'}
                  objectPosition={about.objectPosition ?? 'center center'}
                  placeholderTitle={name}
                  placeholderHint={about.photoHint}
                  tone="warm"
                  className="rounded-xl bg-ink-primary"
                />
                <div className="px-sm pt-md pb-xs flex flex-wrap items-center justify-between gap-sm">
                  <div>
                    <p className="font-headline text-headline-md text-ink-primary">{name}</p>
                    <p className="font-label text-label-sm text-accent-clay">{title}</p>
                  </div>
                  <Badge variant="sage">India &amp; China</Badge>
                </div>
              </div>
            </div>

            {/* Biography, Philosophy, Experience & Qualifications */}
            <div className="lg:col-span-7 flex flex-col gap-xl">
              <div className="flex flex-col gap-md">
                <Badge variant="warm">{about.eyebrow}</Badge>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-ink-primary text-balance">
                  {about.heading}
                </h2>

                <div className="flex flex-col gap-md max-w-2xl">
                  {about.biography.map((paragraph, index) => (
                    <p
                      key={index}
                      className="font-body text-body-lg text-ink-muted text-pretty"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Teaching Philosophy Quote */}
              <blockquote className="p-lg rounded-2xl bg-surface-warm border border-border-subtle flex items-start gap-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-canvas border border-border-subtle text-accent-sage shrink-0 mt-0.5">
                  <LotusIcon className="w-5 h-5" />
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-accent-sage">
                    Teaching Philosophy
                  </span>
                  <p className="font-display text-[24px] leading-[31px] text-ink-primary italic text-pretty">
                    {about.philosophyQuote}
                  </p>
                </div>
              </blockquote>

              {/* Teaching Experience (India & China) */}
              <div className="flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  <GlobeIcon className="w-4 h-4 text-accent-sage" />
                  <h3 className="font-label text-label-lg uppercase tracking-wider text-ink-primary">
                    International Teaching Experience
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  {about.teachingExperience.map((item) => (
                    <div
                      key={item.region}
                      className="p-lg rounded-xl bg-surface-warm border border-border-subtle flex flex-col gap-xs"
                    >
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-headline text-headline-md text-ink-primary">
                          {item.region}
                        </span>
                        {item.isPlaceholder && (
                          <span className="font-label text-[11px] text-ink-muted bg-canvas px-2 py-0.5 rounded-full border border-border-subtle">
                            Update details
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-ink-muted text-pretty">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Qualifications (hidden until verified entries are provided) */}
              {about.qualifications.length > 0 && (
                <div className="flex flex-col gap-md">
                  <div className="flex items-center gap-sm">
                    <AwardIcon className="w-4 h-4 text-accent-clay" />
                    <h3 className="font-label text-label-lg uppercase tracking-wider text-ink-primary">
                      Qualifications &amp; Training
                    </h3>
                  </div>
                  <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                    {about.qualifications.map((qual) => (
                      <li
                        key={qual.title}
                        className="py-md flex flex-col sm:flex-row sm:items-baseline justify-between gap-xs"
                      >
                        <span className="font-title text-title-md text-ink-primary">
                          {qual.title}
                        </span>
                        <span className="font-body text-body-sm text-ink-muted sm:text-right max-w-sm">
                          {qual.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
