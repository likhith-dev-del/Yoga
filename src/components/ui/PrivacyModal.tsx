import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
  ownerName: string;
}

export function PrivacyModal({ open, onClose, ownerName }: PrivacyModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-md bg-ink-primary/70 backdrop-blur-sm animate-fade-only"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl bg-canvas border border-border-subtle shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-lg py-md bg-surface-warm border-b border-border-subtle">
          <h2 id="privacy-modal-title" className="font-headline text-headline-md text-ink-primary">
            Privacy Notice
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close privacy notice"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-canvas border border-border-subtle text-ink-primary hover:bg-surface-stone transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="p-lg flex flex-col gap-md font-body text-body-md text-ink-muted max-h-[70vh] overflow-y-auto">
          <p>
            Information submitted through the enquiry form (name, email address, phone or WhatsApp
            number, program interest, preferred schedule, and message) is collected strictly to
            respond to your session request for <strong className="text-ink-primary font-medium">{ownerName}</strong>.
          </p>
          <p>
            Enquiries submitted when Supabase storage is active are protected with Row Level
            Security: public visitors cannot view, edit, or delete other people’s submissions.
          </p>
          <p>
            Clicking <strong className="text-ink-primary font-medium">Continue on WhatsApp</strong>{' '}
            opens WhatsApp with a pre-filled draft message for you to review and send directly. No
            WhatsApp messages are sent automatically without your action.
          </p>
          <p>
            Optional future services such as automated notifications or voice-agent callbacks will
            only be enabled with separate, explicit consent.
          </p>
        </div>

        <div className="px-lg py-md bg-surface-warm border-t border-border-subtle flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-lg py-sm rounded-full bg-ink-primary text-ink-on-dark font-label text-label-sm hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
