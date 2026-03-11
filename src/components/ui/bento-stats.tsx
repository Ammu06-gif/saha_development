import React from 'react';
import { Award, Users, Factory, CheckCircle } from 'lucide-react';

export const BentoStats: React.FC = () => {
  return (
    <section className="py-24 bg-white-smoke">
      <div className="container mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="mb-4">
            Our <span className="text-safety-orange">Impact</span>
          </h2>
          <p className="text-body-lg text-charcoal/70 max-w-2xl mx-auto">
            Numbers that speak to our commitment and scale
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-fr">
          {/* Large Orange Box - Span 2 columns */}
          <div className="stat-box-orange md:col-span-2 flex flex-col justify-between min-h-[280px]">
            <div>
              <Users className="w-12 h-12 mb-4 text-white/80" />
              <div className="text-6xl font-extrabold mb-2">2000+</div>
              <div className="text-white/90 text-heading-sm font-semibold">Active Employees</div>
            </div>
            <p className="text-white/70 text-body-sm mt-4">
              Deployed across leading manufacturing units in India
            </p>
          </div>

          {/* White Box - 1 column */}
          <div className="stat-box-white md:col-span-1 flex flex-col justify-between min-h-[280px]">
            <div>
              <Award className="w-10 h-10 mb-4 text-safety-orange" />
              <div className="text-5xl font-extrabold text-safety-orange mb-2">4+</div>
              <div className="text-charcoal text-heading-sm font-semibold">Years</div>
            </div>
            <p className="text-charcoal/60 text-body-sm mt-4">
              Of excellence
            </p>
          </div>

          {/* White Box - 1 column */}
          <div className="stat-box-white md:col-span-1 flex flex-col justify-between min-h-[280px]">
            <div>
              <Factory className="w-10 h-10 mb-4 text-safety-orange" />
              <div className="text-5xl font-extrabold text-safety-orange mb-2">20+</div>
              <div className="text-charcoal text-heading-sm font-semibold">Units</div>
            </div>
            <p className="text-charcoal/60 text-body-sm mt-4">
              Manufacturing partners
            </p>
          </div>

          {/* Full Width Orange Box */}
          <div className="stat-box-orange md:col-span-3 flex items-center justify-between min-h-[200px]">
            <div>
              <CheckCircle className="w-12 h-12 mb-4 text-white/80" />
              <div className="text-5xl font-extrabold mb-2">100%</div>
              <div className="text-white/90 text-heading-sm font-semibold">Safety & Compliance</div>
              <p className="text-white/70 text-body mt-2">
                Zero-incident track record with complete adherence to labor regulations
              </p>
            </div>
          </div>

          {/* Small White Box */}
          <div className="stat-box-white md:col-span-1 flex flex-col justify-center items-center text-center min-h-[200px]">
            <div className="text-6xl font-extrabold text-safety-orange mb-2">8</div>
            <div className="text-charcoal text-heading-sm font-semibold">Industries</div>
            <p className="text-charcoal/60 text-body-sm mt-2">
              Served
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoStats;
