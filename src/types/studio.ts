export type JourneyRegion = 'india' | 'china';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  platform: 'instagram' | 'youtube' | 'linkedin' | 'wechat' | 'website';
  configured: boolean;
}

export interface TrainerQualification {
  title: string;
  detail: string;
  isPlaceholder?: boolean;
}

export interface TrainerProfile {
  /** Replace with the trainer's verified full name */
  name: string;
  /** Short brand/monogram mark displayed in navigation */
  brandLabel: string;
  /** Brand tagline */
  tagline: string;
  /** Professional role subtitle */
  title: string;
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    imageSrc: string;
    imageAlt: string;
    isTemporaryImage: boolean;
    objectPosition?: string;
    highlights: { label: string; value: string }[];
    styleTags: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    photoSrc: string;
    photoAlt: string;
    aspectClass?: string;
    objectPosition?: string;
    photoHint: string;
    biography: string[];
    philosophyQuote: string;
    teachingExperience: {
      region: string;
      summary: string;
      isPlaceholder?: boolean;
    }[];
    qualifications: TrainerQualification[];
  };
  contact: {
    phoneDisplay: string;
    /** E.164 digits or full phone with country code for tel: links (empty string until confirmed) */
    phoneHref: string;
    /** Digits only with country code for wa.me links (e.g. 919876543210). Leave empty until confirmed. */
    whatsappNumber: string;
    email: string;
    emailConfigured: boolean;
    locationLabel: string;
    sessionLanguages: string;
    availabilityNote: string;
    socials: SocialLink[];
  };
  copyrightOwner: string;
}

export interface JourneyPhotoItem {
  id: string;
  region: JourneyRegion;
  title: string;
  location: string;
  caption: string;
  tags?: string[];
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  placeholderHint: string;
}

export interface AchievementItem {
  id: string;
  category: 'Certificate' | 'Workshop' | 'International' | 'Milestone';
  title: string;
  issuerOrContext: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  placeholderHint: string;
  isPlaceholder?: boolean;
}

export interface YogaProgram {
  id: string;
  name: string;
  formatTag: string;
  shortDescription: string;
  idealFor: string;
  delivery: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  placeholderHint: string;
}

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  preferredSchedule: string;
  message: string;
  contactConsent: boolean;
}

export type EnquirySubmissionResult =
  | {
      status: 'saved';
      id?: string;
    }
  | {
      status: 'demo';
      reason: string;
    }
  | {
      status: 'error';
      message: string;
    };
