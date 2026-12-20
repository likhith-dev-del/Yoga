import type { EnquiryPayload } from '../types/studio';

function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

/**
 * Formats a pre-filled WhatsApp click-to-chat URL containing enquiry details.
 * Returns null if a verified WhatsApp number has not been configured yet.
 */
export function buildWhatsAppEnquiryUrl(
  whatsappNumber: string,
  enquiry: EnquiryPayload,
  trainerName: string
): string | null {
  const digits = normalizePhoneDigits(whatsappNumber);
  if (!digits) {
    return null;
  }

  const lines = [
    `Hello ${trainerName}, I just submitted a yoga enquiry through your website.`,
    '',
    `Name: ${enquiry.fullName.trim()}`,
    `Program: ${enquiry.program.trim()}`,
    `Email: ${enquiry.email.trim()}`,
    `Phone / WhatsApp: ${enquiry.phone.trim()}`,
  ];

  if (enquiry.preferredSchedule.trim()) {
    lines.push(`Preferred Date: ${enquiry.preferredSchedule.trim()}`);
  }

  if (enquiry.message.trim()) {
    lines.push(`Message: ${enquiry.message.trim()}`);
  }

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${digits}?text=${encodedText}`;
}

export function buildGeneralWhatsAppUrl(
  whatsappNumber: string,
  trainerName: string
): string | null {
  const digits = normalizePhoneDigits(whatsappNumber);
  if (!digits) {
    return null;
  }

  const text = encodeURIComponent(
    `Hello ${trainerName}, I would like to enquire about your yoga sessions.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}
