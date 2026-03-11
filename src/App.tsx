// New Modern Components
import { ModernHero } from '@/components/ui/modern-hero';
import { ServiceGrid } from '@/components/ui/service-grid';
import { BentoStats } from '@/components/ui/bento-stats';
import { ModernFooter } from '@/components/ui/modern-footer';

// Existing Components (keeping for additional content)
import { Industries } from '@/components/ui/industries';
import { SuccessStory } from '@/components/ui/success-story';
import { MobileManufacturing } from '@/components/ui/mobile-manufacturing';
import { DieCastingFeature } from '@/components/ui/die-casting-feature';
import { ClientNetwork } from '@/components/ui/client-network';
import { ContactSection } from '@/components/ui/contact-section';
import { AboutSection } from '@/components/ui/about-section';

import { NavBar } from '@/components/ui/tubelight-navbar';
import { Home, User, Briefcase, Layers, Network, Phone } from 'lucide-react';

function App() {
  console.log("Saha Enterprises - Full Site v1.1");

  const navItems = [
    { name: 'Home', url: '#', icon: Home },
    { name: 'About Us', url: '#about', icon: User },
    { name: 'Services', url: '#services', icon: Briefcase },
    { name: 'Sectors', url: '#sectors', icon: Layers },
    { name: 'Network', url: '#network', icon: Network },
    { name: 'Contact', url: '#contact', icon: Phone }
  ];

  return (
    <div className="bg-white min-h-screen text-charcoal selection:bg-safety-orange selection:text-white">
      {/* Navigation */}
      <NavBar items={navItems} />

      {/* Modern Hero Section with Split Screen Design */}
      <ModernHero />

      {/* Service Grid - 3 Column Layout with Hover Effects */}
      <ServiceGrid />

      {/* Bento Stats Grid - Asymmetrical Layout */}
      <BentoStats />

      {/* About Section */}
      <AboutSection />

      <div id="sectors">
        {/* Industries Section */}
        <Industries />

        {/* Mobile Manufacturing Section */}
        <MobileManufacturing />

        {/* Die Casting Section */}
        <DieCastingFeature />
      </div>

      <div id="network">
        {/* Client Network Section */}
        <ClientNetwork />
      </div>

      {/* Success Story */}
      <SuccessStory />

      {/* Contact Section */}
      <ContactSection />

      {/* Modern Footer - Dark with Orange CTA */}
      <ModernFooter />
    </div>
  );
}

export default App;
