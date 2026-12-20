/**
 * Future integration contracts (intentionally not wired today).
 *
 * Planned extensions:
 * - AI voice agent callbacks with separate explicit customer consent (`voiceCallbackConsent`)
 * - Admin dashboard powered by authenticated admin claims / Edge Functions
 * - Automated WhatsApp Business API notifications
 * - Live class scheduling and calendar availability sync
 * - Payment gateway checkout for confirmed program packages
 */

export interface VoiceCallbackPreferences {
  enabled: boolean;
  explicitVoiceConsent: boolean;
  preferredLanguage?: string;
  preferredWindow?: string;
}

export interface FutureBookingRecord {
  enquiryId: string;
  programId: string;
  scheduledAtIso?: string;
  paymentStatus: 'not_applicable' | 'pending' | 'paid' | 'refunded';
  notificationChannel: 'manual_whatsapp' | 'whatsapp_api' | 'email' | 'voice_agent';
}
