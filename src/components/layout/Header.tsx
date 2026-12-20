import { useEffect, useState } from 'react';
import { NAV_ITEMS, TRAINER_PROFILE } from '../../data/trainer';
import { BrandLogo } from '../ui/BrandLogo';
import { ArrowOutwardIcon, CloseIcon, MenuIcon } from '../ui/Icons';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileMenuOpen]);

  const handleBookFromDrawer = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="relative z-30 px-md sm:px-lg lg:px-xl pt-md sm:pt-lg">
      <div className="pb-md border-b border-ink-on-dark/20 flex items-center justify-between gap-sm lg:gap-md min-w-0">
        <a
          href="#home"
          className="inline-flex items-center shrink-0 text-ink-on-dark hover:opacity-90 transition-opacity focus-visible:outline-canvas"
          aria-label={`${TRAINER_PROFILE.brandLabel} — Home`}
        >
          <BrandLogo
            name={TRAINER_PROFILE.brandLabel}
            tagline={TRAINER_PROFILE.tagline}
            variant="light"
            size="md"
          />
        </a>

        <div className="flex items-center gap-sm shrink-0">
          {/* Desktop & Tablet Floating Pill Navigation matching Stitch design */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center md:gap-md lg:gap-lg md:px-md lg:px-lg py-sm rounded-full bg-canvas/95 backdrop-blur-sm text-ink-primary shadow-sm"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-label text-label-sm hover:text-accent-clay transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden lg:inline-flex items-center gap-sm px-md py-sm rounded-full bg-canvas text-ink-primary font-label text-label-sm hover:bg-surface-warm transition-colors shadow-sm whitespace-nowrap"
          >
            <span>Book a Session</span>
            <ArrowOutwardIcon className="w-4 h-4" />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-canvas text-ink-primary hover:bg-surface-warm transition-colors shadow-sm"
          >
            <MenuIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden flex justify-end bg-ink-primary/65 backdrop-blur-sm animate-fade-only"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-full max-w-xs h-full bg-canvas text-ink-primary p-lg flex flex-col justify-between shadow-2xl">
            <div className="flex flex-col gap-xl">
              <div className="flex items-center justify-between gap-sm pb-md border-b border-border-subtle">
                <BrandLogo
                  name={TRAINER_PROFILE.brandLabel}
                  tagline={TRAINER_PROFILE.tagline}
                  variant="dark"
                  size="sm"
                  showTagline
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-warm text-ink-primary hover:bg-surface-stone transition-colors"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="flex flex-col gap-xs">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-md py-md rounded-lg font-headline text-headline-md text-ink-primary hover:bg-surface-warm transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-md pt-lg border-t border-border-subtle">
              <button
                type="button"
                onClick={handleBookFromDrawer}
                className="w-full inline-flex items-center justify-between pl-lg pr-sm py-sm rounded-full bg-ink-primary text-ink-on-dark font-label text-label-sm hover:opacity-90 transition-opacity"
              >
                <span>Book a Session</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-canvas text-ink-primary">
                  <ArrowOutwardIcon className="w-4 h-4" />
                </span>
              </button>
              <p className="font-body text-body-sm text-ink-muted text-center">
                {TRAINER_PROFILE.contact.locationLabel}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
