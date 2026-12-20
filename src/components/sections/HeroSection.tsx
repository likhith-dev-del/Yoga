import { TRAINER_PROFILE } from '../../data/trainer';
import { Header } from '../layout/Header';
import { ArrowDownIcon, ArrowOutwardIcon, GlobeIcon } from '../ui/Icons';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const { hero } = TRAINER_PROFILE;

  return (
    <section id="home" className="p-sm sm:p-md lg:p-lg bg-canvas">
      <div className="relative max-w-7xl mx-auto rounded-2xl overflow-hidden bg-[#1D1815] min-h-[600px] sm:min-h-[660px] lg:min-h-[700px] xl:min-h-[740px] flex flex-col shadow-md">
        {/* Ambient blurred sunset layer so wide screens blend seamlessly on the left */}
        {hero.imageSrc && (
          <img
            src={hero.imageSrc}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover object-left scale-110 blur-2xl opacity-55 pointer-events-none select-none"
          />
        )}

        {/* Real trainer outdoor sunset handstand photo — tuned per breakpoint */}
        {hero.imageSrc && (
          <>
            {/* Mobile & Tablet (< lg): full-bleed cover keeping trainer framed cleanly on the right */}
            <img
              src={hero.imageSrc}
              alt={hero.imageAlt}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className="lg:hidden absolute inset-0 w-full h-full object-cover object-[64%_50%] sm:object-[60%_50%] pointer-events-none select-none"
            />

            {/* Desktop (>= lg): full natural height anchored right so toes-to-hands pose is 100% uncropped */}
            <img
              src={hero.imageSrc}
              alt={hero.imageAlt}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
                maskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              }}
              className="hidden lg:block absolute top-0 right-0 h-full w-auto max-w-none object-contain pointer-events-none select-none"
            />
          </>
        )}

        {/* Subtle left-side dark gradient for crisp text readability without muting sunset colors */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#16120F]/85 via-[#16120F]/48 lg:via-[#16120F]/32 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#16120F]/35 via-transparent to-[#16120F]/30 pointer-events-none"
        />

        {/* Preserved Floating Navigation Bar */}
        <Header onBookClick={onBookClick} />

        {/* Vertically Centered Minimal Hero Content */}
        <div className="relative z-20 flex-1 flex items-center px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <div className="max-w-lg lg:max-w-[540px] flex flex-col gap-xl animate-fade-in">
            <div className="flex flex-col gap-lg">
              <div className="inline-flex w-fit items-center gap-xs px-md py-xs rounded-full bg-[#16120F]/45 border border-ink-on-dark/25 backdrop-blur-sm">
                <GlobeIcon className="w-3.5 h-3.5 text-ink-on-dark-muted" />
                <span className="font-label text-label-sm text-ink-on-dark-muted tracking-wide">
                  {hero.eyebrow}
                </span>
              </div>

              <div className="flex flex-col gap-md">
                <p className="font-label text-label-lg text-ink-on-dark-muted tracking-wide drop-shadow-sm">
                  Master J — International Yoga Trainer
                </p>

                <h1 className="font-display text-display-lg-mobile sm:text-[48px] sm:leading-[52px] lg:text-display-lg text-ink-on-dark text-balance drop-shadow-sm">
                  {hero.headline}
                </h1>
              </div>

              <p className="font-body text-body-md sm:text-body-lg text-ink-on-dark-muted text-pretty max-w-md drop-shadow-sm leading-relaxed">
                {hero.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-md pt-xs">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-md pl-lg pr-sm py-sm rounded-full bg-ink-primary text-ink-on-dark font-label text-label-sm hover:bg-accent-sage transition-colors focus-visible:outline-canvas shadow-sm"
              >
                <span>Book a Session</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-canvas text-ink-primary">
                  <ArrowOutwardIcon className="w-4 h-4" />
                </span>
              </button>

              <a
                href="#about"
                className="inline-flex items-center gap-sm px-lg py-[13px] rounded-full border border-ink-on-dark/45 bg-[#16120F]/40 backdrop-blur-sm text-ink-on-dark font-label text-label-sm hover:bg-[#16120F]/65 transition-colors focus-visible:outline-canvas"
              >
                <span>Meet Your Trainer</span>
                <ArrowDownIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
