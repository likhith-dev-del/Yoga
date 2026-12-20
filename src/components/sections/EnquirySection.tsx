import { useEffect, useRef, useState, type FormEvent } from 'react';
import { TRAINER_PROFILE, YOGA_PROGRAMS } from '../../data/trainer';
import { isSupabaseConfigured, submitEnquiry } from '../../lib/supabase';
import { buildGeneralWhatsAppUrl, buildWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import type { EnquiryPayload } from '../../types/studio';
import { Badge } from '../ui/Badge';
import { BrandLogo } from '../ui/BrandLogo';
import {
  AlertCircleIcon,
  ArrowOutwardIcon,
  CheckCircleIcon,
  GlobeIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../ui/Icons';
import { Reveal } from '../ui/Reveal';

interface EnquirySectionProps {
  selectedProgram: string;
  onProgramChange: (program: string) => void;
  selectionToken: number;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
  contactConsent?: string;
}

const PROGRAM_OPTIONS = YOGA_PROGRAMS.map((p) => p.name);

export function EnquirySection({
  selectedProgram,
  onProgramChange,
  selectionToken,
}: EnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredSchedule, setPreferredSchedule] = useState('');
  const [message, setMessage] = useState('');
  const [contactConsent, setContactConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [highlightPulse, setHighlightPulse] = useState(false);
  const [submitState, setSubmitState] = useState<
    | { kind: 'idle' }
    | { kind: 'saved'; payload: EnquiryPayload }
    | { kind: 'demo'; payload: EnquiryPayload; reason: string }
    | { kind: 'error'; message: string }
  >({ kind: 'idle' });

  const { contact, name: trainerName } = TRAINER_PROFILE;
  const generalWhatsAppUrl = buildGeneralWhatsAppUrl(contact.whatsappNumber, trainerName);

  // Brief subtle ring highlight when redirected from a program CTA
  useEffect(() => {
    if (selectionToken === 0) return;
    setHighlightPulse(true);
    const timeout = window.setTimeout(() => setHighlightPulse(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [selectionToken]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number with country code.';
    }
    if (!selectedProgram) {
      next.program = 'Please select the program you are interested in.';
    }
    if (!contactConsent) {
      next.contactConsent = 'Please confirm your consent to be contacted regarding this enquiry.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Synchronous guard prevents duplicate inserts from rapid clicks or Enter presses
    if (submittingRef.current) {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload: EnquiryPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      program: selectedProgram,
      preferredSchedule: preferredSchedule.trim(),
      message: message.trim(),
      contactConsent,
    };

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitState({ kind: 'idle' });

    try {
      const result = await submitEnquiry(payload);

      if (result.status === 'saved') {
        setSubmitState({ kind: 'saved', payload });
      } else if (result.status === 'demo') {
        setSubmitState({ kind: 'demo', payload, reason: result.reason });
      } else {
        setSubmitState({ kind: 'error', message: result.message });
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredSchedule('');
    setMessage('');
    setContactConsent(false);
    setErrors({});
    setSubmitState({ kind: 'idle' });
  };

  const submittedWhatsAppUrl =
    submitState.kind === 'saved' || submitState.kind === 'demo'
      ? buildWhatsAppEnquiryUrl(contact.whatsappNumber, submitState.payload, trainerName)
      : null;

  return (
    <section id="contact" className="py-2xl lg:py-3xl bg-canvas">
      <div className="max-w-7xl mx-auto px-lg lg:px-xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            {/* Left Direct Contact Info Card (dark charcoal matching Stitch featured card) */}
            <div className="lg:col-span-5 p-xl rounded-2xl bg-ink-primary text-ink-on-dark flex flex-col gap-xl shadow-sm">
              <div className="flex flex-col gap-md">
                <BrandLogo
                  name={TRAINER_PROFILE.brandLabel}
                  tagline={TRAINER_PROFILE.tagline}
                  variant="light"
                  size="sm"
                  showTagline
                />
                <div className="flex flex-col gap-sm pt-xs">
                  <Badge variant="on-dark">Get in Touch</Badge>
                  <h2 className="font-display text-display-md-mobile lg:text-display-md text-ink-on-dark text-balance">
                    Begin Your Practice
                  </h2>
                </div>
                <p className="font-body text-body-md text-ink-on-dark-muted text-pretty">
                  Share your goals, preferred program, and time zone. {TRAINER_PROFILE.brandLabel}{' '}
                  will respond personally to confirm availability and next steps.
                </p>
              </div>

              <div className="flex flex-col gap-md border-t border-ink-on-dark/15 pt-lg">
                <div className="flex items-start gap-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-ink-on-dark/10 text-ink-on-dark shrink-0">
                    <PhoneIcon className="w-4 h-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-ink-on-dark-muted">
                      Phone (Click to Call)
                    </span>
                    {contact.phoneHref ? (
                      <a
                        href={`tel:${contact.phoneHref}`}
                        className="font-body text-body-md text-ink-on-dark hover:underline"
                      >
                        {contact.phoneDisplay}
                      </a>
                    ) : (
                      <span className="font-body text-body-sm text-ink-on-dark-muted/85">
                        {contact.phoneDisplay}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-ink-on-dark/10 text-ink-on-dark shrink-0">
                    <MailIcon className="w-4 h-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-ink-on-dark-muted">Email</span>
                    {contact.emailConfigured ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-body text-body-md text-ink-on-dark hover:underline break-all"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <span className="font-body text-body-sm text-ink-on-dark-muted/85">
                        {contact.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-ink-on-dark/10 text-ink-on-dark shrink-0">
                    <MapPinIcon className="w-4 h-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-ink-on-dark-muted">
                      Teaching Regions
                    </span>
                    <span className="font-body text-body-md text-ink-on-dark">
                      {contact.locationLabel}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-md">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-ink-on-dark/10 text-ink-on-dark shrink-0">
                    <GlobeIcon className="w-4 h-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-ink-on-dark-muted">
                      Languages
                    </span>
                    <span className="font-body text-body-sm text-ink-on-dark-muted/85">
                      {contact.sessionLanguages}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-sm pt-md border-t border-ink-on-dark/15">
                {generalWhatsAppUrl && (
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between pl-lg pr-sm py-sm rounded-full bg-canvas text-ink-primary font-label text-label-sm hover:bg-surface-warm transition-colors"
                  >
                    <span className="inline-flex items-center gap-sm">
                      <WhatsAppIcon className="w-4 h-4 text-accent-sage" />
                      <span>Chat on WhatsApp</span>
                    </span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-ink-primary text-ink-on-dark">
                      <ArrowOutwardIcon className="w-4 h-4" />
                    </span>
                  </a>
                )}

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
                          className="inline-flex items-center gap-xs px-md py-xs rounded-full border border-ink-on-dark/25 text-ink-on-dark font-label text-label-sm hover:bg-ink-on-dark/10 transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{social.label}</span>
                        </a>
                      );
                    }
                    return (
                      <span
                        key={social.id}
                        className="inline-flex items-center gap-xs px-md py-xs rounded-full border border-ink-on-dark/15 text-ink-on-dark-muted/75 font-label text-label-sm"
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{social.label} (pending)</span>
                      </span>
                    );
                  })}
                </div>

                <p className="font-body text-body-sm text-ink-on-dark-muted/80 pt-xs">
                  {contact.availabilityNote}
                </p>
              </div>
            </div>

            {/* Right Booking & Enquiry Form */}
            <div
              className={`lg:col-span-7 p-lg sm:p-xl rounded-2xl bg-surface-warm border transition-all duration-500 ${
                highlightPulse
                  ? 'border-accent-sage ring-4 ring-accent-sage/15'
                  : 'border-border-subtle'
              }`}
            >
              <div className="flex flex-col gap-md mb-lg">
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-accent-sage">
                      {TRAINER_PROFILE.brandLabel} · Booking Enquiry
                    </span>
                    <h3 className="font-headline text-headline-lg text-ink-primary">
                      Session Enquiry Form
                    </h3>
                  </div>
                  {!isSupabaseConfigured && (
                    <Badge variant="clay">Demo Mode · No DB Connected</Badge>
                  )}
                </div>

                {!isSupabaseConfigured && (
                  <div className="p-md rounded-lg bg-accent-clay-soft border border-accent-clay/25 flex items-start gap-sm text-ink-primary">
                    <AlertCircleIcon className="w-5 h-5 text-accent-clay shrink-0 mt-0.5" />
                    <p className="font-body text-body-sm text-pretty">
                      <strong>Demonstration mode:</strong> Supabase environment variables (
                      <code className="font-mono text-[12px]">VITE_SUPABASE_URL</code> and{' '}
                      <code className="font-mono text-[12px]">VITE_SUPABASE_PUBLISHABLE_KEY</code>)
                      are not configured yet. Submitting will preview the confirmation experience
                      without storing data in a database.
                    </p>
                  </div>
                )}
              </div>

              {/* Post-Submission Confirmation Panel */}
              {submitState.kind === 'saved' || submitState.kind === 'demo' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-lg rounded-xl bg-canvas border border-border-subtle flex flex-col gap-lg animate-fade-in"
                >
                  <div className="flex items-start gap-md">
                    {submitState.kind === 'saved' ? (
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-sage-soft text-accent-sage shrink-0">
                        <CheckCircleIcon className="w-5 h-5" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-clay-soft text-accent-clay shrink-0">
                        <AlertCircleIcon className="w-5 h-5" />
                      </span>
                    )}
                    <div className="flex flex-col gap-xs">
                      <h4 className="font-headline text-headline-md text-ink-primary">
                        {submitState.kind === 'saved'
                          ? 'Enquiry received & saved'
                          : 'Preview complete (Demonstration Mode)'}
                      </h4>
                      <p className="font-body text-body-md text-ink-muted text-pretty">
                        {submitState.kind === 'saved'
                          ? `Thank you, ${submitState.payload.fullName}. Your enquiry for ${submitState.payload.program} has been stored securely.`
                          : `${submitState.reason} You can still test the WhatsApp continuation flow below.`}
                      </p>
                    </div>
                  </div>

                  {/* Submitted summary */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-md p-md rounded-lg bg-surface-warm border border-border-subtle font-body text-body-sm">
                    <div>
                      <dt className="text-ink-muted font-label text-label-sm">Program</dt>
                      <dd className="text-ink-primary font-medium">{submitState.payload.program}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted font-label text-label-sm">Email</dt>
                      <dd className="text-ink-primary break-all">{submitState.payload.email}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted font-label text-label-sm">Phone / WhatsApp</dt>
                      <dd className="text-ink-primary">{submitState.payload.phone}</dd>
                    </div>
                    {submitState.payload.preferredSchedule && (
                      <div>
                        <dt className="text-ink-muted font-label text-label-sm">
                          Preferred Schedule
                        </dt>
                        <dd className="text-ink-primary">
                          {submitState.payload.preferredSchedule}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* WhatsApp Continuation Action */}
                  <div className="flex flex-col gap-sm">
                    {submittedWhatsAppUrl ? (
                      <a
                        href={submittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-fit inline-flex items-center justify-center gap-sm px-lg py-md rounded-full bg-accent-sage text-ink-on-dark font-label text-label-sm hover:bg-ink-primary transition-colors"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        <span>Continue on WhatsApp</span>
                      </a>
                    ) : (
                      <div className="p-md rounded-lg bg-surface-warm border border-border-subtle flex flex-col gap-xs">
                        <span className="inline-flex items-center gap-sm font-label text-label-sm text-ink-primary">
                          <WhatsAppIcon className="w-4 h-4 text-accent-sage" />
                          <span>Continue on WhatsApp (number pending configuration)</span>
                        </span>
                        <p className="font-body text-body-sm text-ink-muted">
                          Once the trainer’s verified WhatsApp number is added in{' '}
                          <code className="font-mono text-[12px]">src/data/trainer.ts</code>, this
                          button will open WhatsApp with your enquiry details pre-filled.
                        </p>
                      </div>
                    )}

                    <p className="font-body text-body-sm text-ink-muted">
                      Note: No WhatsApp message has been sent automatically. Clicking “Continue on
                      WhatsApp” opens a pre-filled draft for you to review and send yourself.
                    </p>
                  </div>

                  <div className="pt-sm border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="font-label text-label-sm text-ink-primary underline underline-offset-4 hover:text-accent-clay transition-colors"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-md">
                  {submitState.kind === 'error' && (
                    <div
                      role="alert"
                      className="p-md rounded-lg bg-accent-clay-soft border border-accent-clay/40 flex items-start gap-sm text-ink-primary"
                    >
                      <AlertCircleIcon className="w-5 h-5 text-accent-clay shrink-0 mt-0.5" />
                      <p className="font-body text-body-sm">{submitState.message}</p>
                    </div>
                  )}

                  <fieldset disabled={isSubmitting} className="flex flex-col gap-md min-w-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    <div className="flex flex-col gap-xs">
                      <label htmlFor="enquiry-name" className="font-label text-label-sm text-ink-primary">
                        Full Name <span className="text-accent-clay">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-name' : undefined}
                        placeholder="Your full name"
                        className="w-full px-md py-3 rounded-lg bg-canvas border border-border-subtle text-ink-primary font-body text-body-md placeholder:text-ink-muted/60 focus:border-accent-sage focus:outline-none focus:ring-2 focus:ring-accent-sage/20"
                      />
                      {errors.fullName && (
                        <p id="error-name" className="font-body text-body-sm text-accent-clay">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-xs">
                      <label htmlFor="enquiry-email" className="font-label text-label-sm text-ink-primary">
                        Email Address <span className="text-accent-clay">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="you@example.com"
                        className="w-full px-md py-3 rounded-lg bg-canvas border border-border-subtle text-ink-primary font-body text-body-md placeholder:text-ink-muted/60 focus:border-accent-sage focus:outline-none focus:ring-2 focus:ring-accent-sage/20"
                      />
                      {errors.email && (
                        <p id="error-email" className="font-body text-body-sm text-accent-clay">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    <div className="flex flex-col gap-xs">
                      <label htmlFor="enquiry-phone" className="font-label text-label-sm text-ink-primary">
                        Phone / WhatsApp Number <span className="text-accent-clay">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="+91 ... or +86 ..."
                        className="w-full px-md py-3 rounded-lg bg-canvas border border-border-subtle text-ink-primary font-body text-body-md placeholder:text-ink-muted/60 focus:border-accent-sage focus:outline-none focus:ring-2 focus:ring-accent-sage/20"
                      />
                      {errors.phone && (
                        <p id="error-phone" className="font-body text-body-sm text-accent-clay">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-xs">
                      <label htmlFor="enquiry-program" className="font-label text-label-sm text-ink-primary">
                        Interested Program <span className="text-accent-clay">*</span>
                      </label>
                      <select
                        id="enquiry-program"
                        required
                        value={selectedProgram}
                        onChange={(e) => {
                          onProgramChange(e.target.value);
                          if (errors.program) setErrors((prev) => ({ ...prev, program: undefined }));
                        }}
                        aria-invalid={Boolean(errors.program)}
                        aria-describedby={errors.program ? 'error-program' : undefined}
                        className="w-full px-md py-3 rounded-lg bg-canvas border border-border-subtle text-ink-primary font-body text-body-md focus:border-accent-sage focus:outline-none focus:ring-2 focus:ring-accent-sage/20"
                      >
                        <option value="">Select a program…</option>
                        {PROGRAM_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.program && (
                        <p id="error-program" className="font-body text-body-sm text-accent-clay">
                          {errors.program}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-xs">
                    <label htmlFor="enquiry-schedule" className="font-label text-label-sm text-ink-primary">
                      Preferred Session Date{' '}
                      <span className="text-ink-muted font-normal">(Optional)</span>
                    </label>
                    <input
                      id="enquiry-schedule"
                      type="date"
                      value={preferredSchedule}
                      disabled={isSubmitting}
                      onChange={(e) => setPreferredSchedule(e.target.value)}
                      className="w-full px-md py-3 rounded-lg bg-canvas border border-border-subtle text-ink-primary font-body text-body-md focus:border-accent-sage focus:outline-none focus:ring-2 focus:ring-accent-sage/20 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-xs">
                    <label htmlFor="enquiry-message" className="font-label text-label-sm text-ink-primary">
                      Additional Message{' '}
                      <span className="text-ink-muted font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={message}
                      disabled={isSubmitting}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred time, time zone, experience level, wellness goals, or any questions…"
                      className="w-full px-md py-3 rounded-lg bg-canvas border border-border-subtle text-ink-primary font-body text-body-md placeholder:text-ink-muted/60 focus:border-accent-sage focus:outline-none focus:ring-2 focus:ring-accent-sage/20 resize-y disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-xs pt-xs">
                    <label className="flex items-start gap-sm cursor-pointer">
                      <input
                        id="enquiry-consent"
                        type="checkbox"
                        checked={contactConsent}
                        onChange={(e) => {
                          setContactConsent(e.target.checked);
                          if (errors.contactConsent) {
                            setErrors((prev) => ({ ...prev, contactConsent: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.contactConsent)}
                        aria-describedby={errors.contactConsent ? 'error-consent' : undefined}
                        className="mt-1 h-4 w-4 rounded border-border-subtle text-accent-sage focus:ring-accent-sage"
                      />
                      <span className="font-body text-body-sm text-ink-muted">
                        I consent to be contacted regarding this enquiry via email, phone, or
                        WhatsApp. <span className="text-accent-clay">*</span>
                      </span>
                    </label>
                    {errors.contactConsent && (
                      <p id="error-consent" className="font-body text-body-sm text-accent-clay pl-6">
                        {errors.contactConsent}
                      </p>
                    )}
                  </div>

                  <div className="pt-sm flex flex-wrap items-center gap-md">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-between gap-md pl-lg pr-sm py-sm rounded-full bg-ink-primary text-ink-on-dark font-label text-label-sm hover:bg-accent-sage transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-w-[200px]"
                    >
                      <span>{isSubmitting ? 'Submitting enquiry…' : 'Submit Enquiry'}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-canvas text-ink-primary">
                        {isSubmitting ? (
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-ink-primary/25 border-t-ink-primary animate-spin" />
                        ) : (
                          <ArrowOutwardIcon className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    <p className="font-body text-body-sm text-ink-muted">
                      Protected with Supabase Row Level Security.
                    </p>
                  </div>
                  </fieldset>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
