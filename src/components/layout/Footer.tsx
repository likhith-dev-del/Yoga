import { NAV_ITEMS, TRAINER_PROFILE } from '../../data/trainer';
import { BrandLogo } from '../ui/BrandLogo';
import {
  GlobeIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../ui/Icons';
import { buildGeneralWhatsAppUrl } from '../../lib/whatsapp';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const { contact, copyrightOwner, name, brandLabel } = TRAINER_PROFILE;
  const whatsappUrl = buildGeneralWhatsAppUrl(contact.whatsappNumber, name);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-warm border-t border-border-subtle py-2xl">
      <div className="max-w-7xl mx-auto px-lg lg:px-xl flex flex-col gap-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-xl">
          {/* Brand summary */}
          <div className="md:col-span-5 flex flex-col gap-sm">
            <a href="#home" className="w-fit" aria-label={`${brandLabel} — Home`}>
              <BrandLogo
                name={brandLabel}
                tagline={TRAINER_PROFILE.tagline}
                variant="dark"
                size="lg"
                showTagline
              />
            </a>
            <p className="font-body text-body-sm text-ink-muted max-w-sm text-pretty pt-xs">
              Personal yoga instruction, group practice, online sessions, meditation, and pranayama
              with teaching experience across India and China.
            </p>
            <p className="font-label text-label-sm text-accent-sage">
              {contact.locationLabel}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 flex flex-col gap-sm">
            <h2 className="font-label text-label-sm uppercase tracking-wider text-ink-muted">
              Explore
            </h2>
            <nav aria-label="Footer" className="flex flex-col gap-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-body text-body-sm text-ink-primary hover:text-accent-clay transition-colors w-fit py-0.5"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4 flex flex-col gap-sm">
            <h2 className="font-label text-label-sm uppercase tracking-wider text-ink-muted">
              Direct Contact
            </h2>
            <div className="flex flex-col gap-sm">
              {contact.phoneHref ? (
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="inline-flex items-center gap-sm font-body text-body-sm text-ink-primary hover:text-accent-clay transition-colors w-fit"
                >
                  <PhoneIcon className="w-4 h-4 text-accent-sage shrink-0" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-sm font-body text-body-sm text-ink-muted">
                  <PhoneIcon className="w-4 h-4 text-surface-taupe shrink-0" />
                  <span>{contact.phoneDisplay}</span>
                </span>
              )}

              {contact.emailConfigured ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-sm font-body text-body-sm text-ink-primary hover:text-accent-clay transition-colors w-fit"
                >
                  <MailIcon className="w-4 h-4 text-accent-sage shrink-0" />
                  <span>{contact.email}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-sm font-body text-body-sm text-ink-muted">
                  <MailIcon className="w-4 h-4 text-surface-taupe shrink-0" />
                  <span>{contact.email}</span>
                </span>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-sm font-body text-body-sm text-accent-sage hover:text-ink-primary transition-colors w-fit"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Message on WhatsApp</span>
                </a>
              )}

              {/* Social links */}
              <div className="flex flex-wrap items-center gap-sm pt-xs">
                {contact.socials.map((social) => {
                  const Icon = social.platform === 'instagram' ? InstagramIcon : GlobeIcon;
                  if (social.configured && social.url) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-canvas border border-border-subtle text-ink-primary hover:bg-surface-stone transition-colors font-label text-label-sm"
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{social.label}</span>
                      </a>
                    );
                  }
                  return (
                    <span
                      key={social.id}
                      className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-canvas/60 border border-border-subtle text-ink-muted font-label text-label-sm"
                      title={`Configure ${social.label} URL in src/data/trainer.ts`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{social.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-lg border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-sm">
          <p className="font-body text-body-sm text-ink-muted">
            © {year} {copyrightOwner}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-lg">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-body text-body-sm text-ink-muted hover:text-ink-primary underline underline-offset-4 transition-colors"
            >
              Privacy Notice
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
