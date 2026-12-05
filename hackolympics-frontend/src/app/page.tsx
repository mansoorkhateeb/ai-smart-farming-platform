'use client';

import { Navbar } from '@/components/layout';
import { Hero, Features, HowItWorks, Testimonials, CTA, Footer } from '@/components/landing';
import { OnboardingModal } from '@/components/OnboardingModal';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Footer />
      <OnboardingModal />
    </main>
  );
}
