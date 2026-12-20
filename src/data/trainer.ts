import type {
  AchievementItem,
  JourneyPhotoItem,
  TrainerProfile,
  YogaProgram,
} from '../types/studio';

/**
 * Central configuration file for the yoga trainer website.
 *
 * Update verified trainer details, contact links, and real image paths here.
 * Any unconfirmed fields are intentionally marked as configurable placeholders —
 * do NOT publish fictional credentials, awards, student counts, or contact info.
 */
export const TRAINER_PROFILE: TrainerProfile = {
  name: 'Master J',
  brandLabel: 'Master J Yoga',
  tagline: 'Rooted in Tradition. Connected to the World.',
  title: 'International Yoga Trainer · India & China',

  hero: {
    eyebrow: 'Teaching Across India & China',
    headline: 'Grounded Practice, Guided with Clarity',
    intro:
      'Discover balance, strength and inner peace through authentic yoga. Personalized guidance for every level.',
    // Verified outdoor sunset handstand hero photograph stored in public/images/hero/.
    imageSrc: '/images/hero/hero-sunset-handstand.jpg',
    imageAlt:
      'Silhouette of the yoga trainer holding a full handstand on a mat by the lake at sunset',
    isTemporaryImage: false,
    objectPosition: '62% center',
    highlights: [
      { label: 'Regions Taught', value: 'India & China' },
      { label: 'Formats', value: '1:1 · Group · Online' },
      { label: 'Core Focus', value: 'Asana · Breath · Stillness' },
    ],
    styleTags: ['Personal Training', 'Group Sessions', 'Online Practice', 'Pranayama & Meditation'],
  },

  about: {
    eyebrow: 'Meet Your Trainer',
    heading: 'Bridging Classical Roots and Modern Practice',
    // Verified trainer portrait stored in public/images/trainer/ (903x910, ~1:1 square).
    photoSrc: '/images/trainer/trainer-portrait.jpg',
    photoAlt: 'Portrait of the yoga trainer with hands clasped in calm focus',
    aspectClass: 'aspect-square',
    objectPosition: 'center center',
    photoHint: 'public/images/trainer/trainer-portrait.jpg',
    biography: [
      'With over 15 years of experience, Master J is a passionate international yoga trainer who has guided students across India, China, and beyond through personalized training and online sessions.',
      'Combining traditional yoga with modern teaching techniques, he helps individuals improve flexibility, strength, fitness, and mental well-being. His approach makes yoga accessible to everyone, from beginners to experienced practitioners.',
    ],
    philosophyQuote:
      '“Steady breath before deep posture — yoga meets you where you are today and grows quietly with consistency.”',
    teachingExperience: [
      {
        region: 'India',
        summary:
          'Verified studio, workshop, or retreat teaching details in India can be added here.',
        isPlaceholder: true,
      },
      {
        region: 'China',
        summary:
          'Verified city, studio collaboration, or student community details in China can be added here.',
        isPlaceholder: true,
      },
    ],
    qualifications: [],
  },

  contact: {
    phoneDisplay: 'Add verified phone number',
    phoneHref: '',
    // Digits only including country code (+91 for India).
    whatsappNumber: '919505433227',
    email: 'Add verified email address',
    emailConfigured: false,
    locationLabel: 'India · China · Online Sessions',
    sessionLanguages: 'Configure spoken teaching languages',
    availabilityNote: 'Enquiries are typically responded to personally after class hours.',
    socials: [
      {
        id: 'instagram',
        label: 'Instagram',
        handle: 'Add verified handle',
        url: '',
        platform: 'instagram',
        configured: false,
      },
      {
        id: 'youtube',
        label: 'YouTube',
        handle: 'Optional channel link',
        url: '',
        platform: 'youtube',
        configured: false,
      },
    ],
  },

  copyrightOwner: 'Master J Yoga',
};

/**
 * International Yoga Journey gallery ("A Journey Beyond Borders").
 * Drop real photos into public/images/journey/india/ and public/images/journey/china/
 * then set each item's `imageSrc`, `title`, `location`, and `caption`.
 */
export const JOURNEY_PHOTOS: JourneyPhotoItem[] = [
  {
    id: 'india-1',
    region: 'india',
    title: 'Beachside Group Practice',
    location: 'India · Coastal Session',
    caption:
      'Outdoor group session practicing Tree Pose (Vrikshasana) under a thatched pavilion by the sea.',
    imageSrc: '/images/journey/india/india-beach-group.jpg',
    imageAlt: 'Group yoga students practicing Tree Pose under a coastal thatched pavilion in India',
    objectPosition: '52% 55%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/india/india-beach-group.jpg',
  },
  {
    id: 'china-1',
    region: 'china',
    title: 'Pavilion Hands-On Alignment',
    location: 'China · Pavilion Class',
    caption:
      'Guiding a student’s reach and spinal alignment during a low-lunge sequence under the traditional pavilion.',
    tags: ['Hands-on Alignment', 'Crescent Lunge', 'Pavilion'],
    imageSrc: '/images/journey/china/china-pavilion-alignment.jpg',
    imageAlt: 'Yoga trainer offering hands-on alignment guidance to students in a low lunge under a pavilion in China',
    objectPosition: '50% 40%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-pavilion-alignment.jpg',
  },
  {
    id: 'india-2',
    region: 'india',
    title: 'Rooftop Backbend Practice',
    location: 'India · Outdoor Practice',
    caption:
      'Open-air kneeling backbend focusing on thoracic opening, breath steadiness, and spine mobility.',
    imageSrc: '/images/journey/india/india-rooftop-backbend.jpg',
    imageAlt: 'Yoga trainer demonstrating an open-air kneeling backbend on a blue mat on a rooftop in India',
    objectPosition: '52% 68%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/india/india-rooftop-backbend.jpg',
  },
  {
    id: 'china-2',
    region: 'china',
    title: 'Extended Side Angle in Sync',
    location: 'China · Pavilion Flow',
    caption:
      'Leading a unified side-angle posture session focusing on grounded feet, open chests, and steady breath.',
    tags: ['Side Angle', 'Group Flow', 'Alignment'],
    imageSrc: '/images/journey/china/china-pavilion-side-angle.jpg',
    imageAlt: 'Yoga trainer and students practicing extended side angle in unison inside a red-pillared pavilion in China',
    objectPosition: '48% 45%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-pavilion-side-angle.jpg',
  },
  {
    id: 'india-3',
    region: 'india',
    title: 'Supported Handstand Practice',
    location: 'India · Pavilion Session',
    caption:
      'Full-body handstand balance and alignment practice under the coastal thatched pavilion.',
    imageSrc: '/images/journey/india/india-handstand-practice.jpg',
    imageAlt: 'Yoga trainer performing a supported handstand on a blue mat under a thatched pavilion in India',
    objectPosition: 'center center',
    fit: 'contain',
    placeholderHint: 'public/images/journey/india/india-handstand-practice.jpg',
  },
  {
    id: 'china-3',
    region: 'china',
    title: 'Community Group Portrait',
    location: 'China · Student Community',
    caption:
      'Gathered on the pavilion steps with students after a shared outdoor yoga practice in China.',
    tags: ['Community', 'Group Portrait', 'Outdoor Yoga'],
    imageSrc: '/images/journey/china/china-group-portrait.jpg',
    imageAlt: 'Large group portrait of yoga students and trainer seated and standing on pavilion steps in China',
    objectPosition: '50% 45%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-group-portrait.jpg',
  },
  {
    id: 'india-4',
    region: 'india',
    title: 'Outdoor Youth Flexibility Session',
    location: 'India · Open Ground Practice',
    caption:
      'Guiding a large group of students through seated wide-legged stretches on an open sandy ground outdoors.',
    tags: ['Group Session', 'Flexibility', 'Outdoor Yoga'],
    imageSrc: '/images/journey/india/india-outdoor-ground-stretch.jpg',
    imageAlt: 'Yoga trainer supervising a large outdoor group of students practicing seated wide-legged stretches on sandy ground in India',
    objectPosition: '50% 58%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/india/india-outdoor-ground-stretch.jpg',
  },
  {
    id: 'china-4',
    region: 'china',
    title: 'Partner Balance & Trust',
    location: 'China · Outdoor Session',
    caption:
      'Coaching students through a collaborative three-person balancing formation beside the pavilion.',
    tags: ['Partner Yoga', 'Balance', 'Teamwork'],
    imageSrc: '/images/journey/china/china-partner-balance.jpg',
    imageAlt: 'Trainer guiding three students holding a collaborative pyramid balance pose outdoors in China',
    objectPosition: '50% 45%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-partner-balance.jpg',
  },
  {
    id: 'china-5',
    region: 'china',
    title: 'Guided Seated Forward Fold',
    location: 'China · Lakeside Pavilion',
    caption:
      'Seated instruction overlooking the water as students release tension in a synchronized forward fold.',
    tags: ['Forward Fold', 'Mobility', 'Lakeside'],
    imageSrc: '/images/journey/china/china-forward-fold-class.jpg',
    imageAlt: 'Yoga trainer seated at the front guiding a lakeside group forward fold class in China',
    objectPosition: '50% 55%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-forward-fold-class.jpg',
  },
  {
    id: 'china-6',
    region: 'china',
    title: 'Lakeside Lunge & Twist',
    location: 'China · Open-Air Class',
    caption:
      'A large outdoor session practicing deep twisting lunges along the waterfront promenade.',
    tags: ['Twisting Lunge', 'Large Group', 'Waterfront'],
    imageSrc: '/images/journey/china/china-lakeside-twist-flow.jpg',
    imageAlt: 'Large outdoor yoga class practicing twisting lunges by a lake in China with the trainer supervising',
    objectPosition: '50% 55%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-lakeside-twist-flow.jpg',
  },
  {
    id: 'china-7',
    region: 'china',
    title: 'Goddess Squat on the Steps',
    location: 'China · Strength & Stability',
    caption:
      'Students building lower-body strength and focus together in a wide squat variation with prayer hands.',
    tags: ['Lower Body', 'Goddess Pose', 'Group Practice'],
    imageSrc: '/images/journey/china/china-goddess-squat-steps.jpg',
    imageAlt: 'Group of students holding wide squat yoga postures with prayer hands on stone pavilion steps in China',
    objectPosition: '50% 55%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-goddess-squat-steps.jpg',
  },
  {
    id: 'china-8',
    region: 'china',
    title: 'Morning Waterfront Flow',
    location: 'China · Lakeside Session',
    caption:
      'Observing alignment and posture while students reach overhead during an open-air morning sequence.',
    tags: ['Morning Flow', 'Standing Series', 'Lakeside'],
    imageSrc: '/images/journey/china/china-waterfront-morning-class.jpg',
    imageAlt: 'Trainer observing students practicing an arms-raised standing yoga sequence along the waterfront in China',
    objectPosition: '50% 30%',
    fit: 'cover',
    placeholderHint: 'public/images/journey/china/china-waterfront-morning-class.jpg',
  },
  {
    id: 'china-9',
    region: 'china',
    title: 'Youth Flexibility Showcase',
    location: 'China · Bridge Practice',
    caption:
      'Sharing a playful standing-split moment with young students on a stone bridge outdoors.',
    tags: ['Flexibility', 'Standing Split', 'Youth Practice'],
    imageSrc: '/images/journey/china/china-bridge-flexibility.jpg',
    imageAlt: 'Trainer posing with four students demonstrating standing leg splits on an outdoor stone bridge in China',
    objectPosition: 'center center',
    fit: 'contain',
    placeholderHint: 'public/images/journey/china/china-bridge-flexibility.jpg',
  },
];

/**
 * Achievements & Recognition cards.
 * Only populate with verified certificates, workshops, and milestones provided by the trainer.
 */
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cert-primary',
    category: 'Certificate',
    title: 'Yoga Teacher Certification',
    issuerOrContext: '',
    description:
      'Foundational yoga teacher training and formal certification documentation will be displayed here once confirmed.',
    imageSrc: '/images/achievements/certificate-preview.webp',
    imageAlt: 'Generic rolled parchment document on a warm wooden desk in soft natural morning light (illustrative image)',
    placeholderHint: '',
    isPlaceholder: true,
  },
  {
    id: 'intl-teaching',
    category: 'International',
    title: 'Cross-Border Teaching · India & China',
    issuerOrContext: '',
    description:
      'Dedicated record of international instruction guiding diverse student communities across India and China.',
    imageSrc: '/images/achievements/international-preview.webp',
    imageAlt: 'Illustrative photograph of an instructor guiding a diverse international group of yoga students in Warrior II',
    placeholderHint: '',
    isPlaceholder: true,
  },
  {
    id: 'workshop-recognition',
    category: 'Workshop',
    title: 'Workshops & Guided Intensives',
    issuerOrContext: '',
    description:
      'Specialised workshop facilitation, alignment intensives, and community learning sessions.',
    imageSrc: '/images/achievements/workshop-preview.webp',
    imageAlt: 'Illustrative photograph of a yoga workshop with an instructor guiding seated participants in a warm sunlit studio',
    placeholderHint: '',
    isPlaceholder: true,
  },
  {
    id: 'milestone-note',
    category: 'Milestone',
    title: 'Dedicated Practice & Growth',
    issuerOrContext: '',
    description:
      'Reserved for verified teaching milestones, invitations, and recognised contributions to yoga practice.',
    imageSrc: '/images/achievements/milestone-preview.webp',
    imageAlt: 'Natural jute and sage yoga mat with linen bolster, brass singing bowl, and blank journal in warm morning light (illustrative image)',
    placeholderHint: '',
    isPlaceholder: true,
  },
];

/**
 * Available Yoga Programs (no unconfirmed pricing or fictional memberships).
 * Clicking any program CTA scrolls to the enquiry form and pre-selects that program.
 */
export const YOGA_PROGRAMS: YogaProgram[] = [
  {
    id: 'personal-training',
    name: 'Personal Training (1-on-1)',
    formatTag: 'Private · Custom Paced',
    shortDescription:
      'Individualised sessions shaped around your posture, mobility, energy levels, and personal goals.',
    idealFor: 'Beginners seeking attentive guidance or practitioners refining alignment.',
    delivery: 'In-person or live online',
    highlights: [
      'Tailored sequencing and safe posture cues',
      'Flexible pacing adapted to your daily schedule',
      'Focused breathwork and recovery balance',
    ],
    imageSrc: '/images/programs/personal-training.webp',
    imageAlt: 'Yoga instructor providing gentle one-on-one posture and shoulder alignment coaching in a sunlit studio',
    objectPosition: '50% 28%',
    placeholderHint: '',
  },
  {
    id: 'group-sessions',
    name: 'Group Sessions',
    formatTag: 'Small & Studio Groups',
    shortDescription:
      'Calm, structured group classes designed to build consistency, community rhythm, and mindful movement.',
    idealFor: 'Students, workplace teams, or friend circles practicing together.',
    delivery: 'In-studio or private venue',
    highlights: [
      'Balanced warm-up, steady flow, and guided rest',
      'Clear modifications offered for varied levels',
      'Supportive, unhurried studio atmosphere',
    ],
    imageSrc: '/images/programs/group-sessions.webp',
    imageAlt: 'Peaceful group yoga class practicing seated postures together in a sunlit wood and plaster studio',
    objectPosition: '50% 42%',
    placeholderHint: '',
  },
  {
    id: 'online-sessions',
    name: 'Online Live Sessions',
    formatTag: 'Global · Flexible Time Zones',
    shortDescription:
      'Live interactive guidance connecting students across India, China, and international time zones from home.',
    idealFor: 'Travelling professionals and remote learners seeking steady routine.',
    delivery: 'Live video session',
    highlights: [
      'Real-time visual feedback and posture adjustments',
      'Minimal equipment required for home practice',
      'Scheduling coordinated across time zones',
    ],
    imageSrc: '/images/programs/online-sessions.webp',
    imageAlt: 'Practitioner following a live yoga instructor via laptop video session in a calm sunlit home',
    objectPosition: '50% 35%',
    placeholderHint: '',
  },
  {
    id: 'meditation-pranayama',
    name: 'Meditation & Pranayama',
    formatTag: 'Breath · Stillness',
    shortDescription:
      'Gentle breath regulation and guided stillness practices aimed at nervous-system calm and mental clarity.',
    idealFor: 'Anyone managing stress, busy routines, or seeking deeper focus.',
    delivery: 'In-person or live online',
    highlights: [
      'Foundational breathing techniques taught progressively',
      'Accessible seated and restorative meditation formats',
      'Simple take-home practices for daily calm',
    ],
    imageSrc: '/images/programs/meditation-pranayama.webp',
    imageAlt: 'Person seated peacefully in cross-legged meditation practicing pranayama breathwork beside green foliage',
    objectPosition: '50% 25%',
    placeholderHint: '',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Programs', href: '#programs' },
  { label: 'Contact', href: '#contact' },
] as const;
