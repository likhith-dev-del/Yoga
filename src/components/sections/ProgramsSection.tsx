import { YOGA_PROGRAMS } from '../../data/trainer';
import { Badge } from '../ui/Badge';
import { ArrowOutwardIcon, CheckIcon } from '../ui/Icons';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../ui/Reveal';

interface ProgramsSectionProps {
  onSelectProgram: (programName: string) => void;
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="py-2xl lg:py-3xl bg-surface-warm border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-lg lg:px-xl flex flex-col gap-xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
            <div className="flex flex-col gap-sm max-w-2xl">
              <Badge variant="sage">Programs &amp; Offerings</Badge>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-ink-primary text-balance">
                Thoughtful Practice for Every Rhythm
              </h2>
            </div>
            <p className="font-body text-body-md text-ink-muted max-w-md text-pretty">
              Select the format that suits your routine. Session schedules and fees are shared
              personally after your enquiry so everything matches your goals and time zone.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          {YOGA_PROGRAMS.map((program, index) => (
            <Reveal key={program.id} delayMs={index * 60}>
              <article className="group h-full flex flex-col rounded-2xl bg-canvas border border-border-subtle overflow-hidden hover:border-surface-taupe hover:shadow-md transition-all duration-300 shadow-sm">
                <div className="relative overflow-hidden">
                  <MediaFrame
                    src={program.imageSrc}
                    alt={program.imageAlt}
                    aspectClass="aspect-[16/9]"
                    objectPosition={program.objectPosition ?? '50% 30%'}
                    placeholderTitle={program.name}
                    tone={
                      index === 0
                        ? 'warm'
                        : index === 1
                          ? 'sage'
                          : index === 2
                            ? 'stone'
                            : 'clay'
                    }
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-md left-md">
                    <Badge variant="canvas">{program.formatTag}</Badge>
                  </div>
                </div>

                <div className="p-lg flex flex-col justify-between gap-md flex-1">
                  <div className="flex flex-col gap-md">
                    <div className="flex flex-col gap-xs">
                      <h3 className="font-headline text-headline-lg text-ink-primary">
                        {program.name}
                      </h3>
                      <p className="font-label text-label-sm text-accent-clay">
                        {program.delivery}
                      </p>
                    </div>

                    <p className="font-body text-body-md text-ink-muted text-pretty">
                      {program.shortDescription}
                    </p>

                    <p className="font-body text-body-sm text-ink-primary bg-surface-warm px-md py-sm rounded-lg border border-border-subtle">
                      <span className="font-semibold">Ideal for:</span> {program.idealFor}
                    </p>

                    <ul className="flex flex-col gap-sm pt-xs">
                      {program.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-sm font-body text-body-sm text-ink-primary"
                        >
                          <CheckIcon className="w-4 h-4 text-accent-sage shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.name)}
                    className="w-full mt-xs inline-flex items-center justify-between pl-lg pr-sm py-sm rounded-full bg-ink-primary text-ink-on-dark font-label text-label-sm hover:bg-accent-sage transition-colors"
                  >
                    <span>Enquire About {program.name.split(' (')[0]}</span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-canvas text-ink-primary">
                      <ArrowOutwardIcon className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
