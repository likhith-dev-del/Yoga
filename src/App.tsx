import { useState } from 'react';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { Footer } from './components/layout/Footer';
import { AboutTrainerSection } from './components/sections/AboutTrainerSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { EnquirySection } from './components/sections/EnquirySection';
import { HeroSection } from './components/sections/HeroSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProgramsSection } from './components/sections/ProgramsSection';
import { PrivacyModal } from './components/ui/PrivacyModal';
import { TRAINER_PROFILE } from './data/trainer';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [selectionToken, setSelectionToken] = useState(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToEnquiry = (programName?: string) => {
    if (programName) {
      setSelectedProgram(programName);
      setSelectionToken((prev) => prev + 1);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name');
      nameInput?.focus({ preventScroll: true });
    }, 550);
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink-primary">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-md focus:py-sm focus:rounded-full focus:bg-ink-primary focus:text-ink-on-dark focus:font-label focus:text-label-sm"
      >
        Skip to main content
      </a>

      <HeroSection onBookClick={() => scrollToEnquiry()} />

      <main id="main-content" className="flex-1">
        <AboutTrainerSection />
        <JourneySection />
        <AchievementsSection />
        <ProgramsSection onSelectProgram={(name) => scrollToEnquiry(name)} />
        <EnquirySection
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
          selectionToken={selectionToken}
        />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <FloatingWhatsApp onFallbackClick={() => scrollToEnquiry()} />

      <PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        ownerName={TRAINER_PROFILE.copyrightOwner}
      />
    </div>
  );
}
