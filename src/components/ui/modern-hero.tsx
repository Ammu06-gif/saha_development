import React from 'react';

export const ModernHero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-cover bg-center" 
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070')" }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-transparent"></div>
      
      {/* Content */}
      <div className="relative container mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-block mb-6 px-4 py-2 bg-safety-orange/20 border border-safety-orange rounded-sm">
            <span className="text-safety-orange font-semibold text-sm uppercase tracking-wider">
              End-to-End Manpower Solutions
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-white mb-6">
            Powering India's <br />
            <span className="text-safety-orange">Manufacturing Excellence</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white-smoke text-body-lg mb-10 max-w-2xl leading-relaxed">
            Trusted workforce solutions for leading automobile, electronics, and manufacturing giants. 
            From skilled labor to complete workforce management—we deliver excellence at scale.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-cta"
            >
              Get Started Today
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline"
            >
              Our Services
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl">
            <div>
              <div className="text-safety-orange text-heading-xl font-extrabold">4+</div>
              <div className="text-white-smoke text-body-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-safety-orange text-heading-xl font-extrabold">2000+</div>
              <div className="text-white-smoke text-body-sm">Employees</div>
            </div>
            <div>
              <div className="text-safety-orange text-heading-xl font-extrabold">20+</div>
              <div className="text-white-smoke text-body-sm">Partner Units</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModernHero;
