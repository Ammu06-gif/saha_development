// New Modern Components
import { ModernHero } from '@/components/ui/modern-hero';
import { BentoStats } from '@/components/ui/bento-stats';
import { ModernFooter } from '@/components/ui/modern-footer';
import { ServicesSummary } from '@/components/ui/services-summary';
import { IndustriesOverview } from '@/components/ui/industries-overview';

// Existing Components (keeping for additional content)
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
    <div className="homepage-theme min-h-screen text-charcoal selection:bg-yellow-300 selection:text-black">
      <div className="lemonade-glow lemonade-glow--top" aria-hidden="true" />
      <div className="lemonade-glow lemonade-glow--bottom" aria-hidden="true" />
      <div className="lemonade-pattern" aria-hidden="true" />

      {/* Navigation */}
      <NavBar items={navItems} />

      {/* Modern Hero Section with Split Screen Design */}
      <ModernHero />

      {/* About Section */}
      <div className="surface-white">
        <AboutSection />
      </div>

      {/* Services */}
      <div id="services" className="surface-white">
        <ServicesSummary />
      </div>

      {/* Bento Stats Grid - Asymmetrical Layout */}
      <BentoStats />

      <div id="sectors" className="surface-white">
        {/* Sectors */}
        <IndustriesOverview />
      </div>

      <div id="network" className="surface-white">
        {/* Client Network Section */}
        <ClientNetwork />
      </div>

      {/* Contact Section */}
      <div id="contact" className="surface-white">
        <ContactSection />
      </div>

      {/* Modern Footer - Dark with Orange CTA */}
      <ModernFooter />
    </div>
  );
}

export default App;
