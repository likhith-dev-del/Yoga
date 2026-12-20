import { TRAINER_PROFILE } from '../../data/trainer';
import { buildGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../ui/Icons';

interface FloatingWhatsAppProps {
  onFallbackClick: () => void;
}

export function FloatingWhatsApp({ onFallbackClick }: FloatingWhatsAppProps) {
  const url = buildGeneralWhatsAppUrl(
    TRAINER_PROFILE.contact.whatsappNumber,
    TRAINER_PROFILE.name
  );

  const sharedClasses =
    'fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-sm p-3.5 sm:pl-md sm:pr-lg sm:py-sm rounded-full bg-accent-sage text-ink-on-dark shadow-lg hover:bg-ink-primary transition-all duration-300 focus-visible:outline-accent-sage';

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open WhatsApp chat with the trainer"
        className={sharedClasses}
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="font-label text-label-sm hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onFallbackClick}
      aria-label="Go to contact enquiry form to connect on WhatsApp"
      title="WhatsApp number can be configured in src/data/trainer.ts"
      className={sharedClasses}
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="font-label text-label-sm hidden sm:inline">WhatsApp</span>
    </button>
  );
}
