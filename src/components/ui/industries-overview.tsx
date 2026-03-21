import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { industriesOverview } from '@/lib/industry-data';

export const IndustriesOverview: React.FC = () => {
  return (
    <section
      id="sectors"
      className="relative overflow-hidden bg-gradient-to-b from-white to-[#f3f6f8] py-20 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.13] [background:linear-gradient(to_right,#1f293711_1px,transparent_1px),linear-gradient(to_bottom,#1f293711_1px,transparent_1px)] [background-size:42px_42px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full border border-[#1F7A8C]/25 bg-[#1F7A8C]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#1F7A8C]">
            Industries Overview
          </p>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">
            Workforce Built for <span className="text-[#FF6B00]">Critical Manufacturing</span>
          </h2>
          <p className="mt-5 text-lg text-charcoal/75">
            Explore our specialized manpower solutions across automobile, mobile, and die casting sectors.
            Click any industry to view detailed sector capabilities.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {industriesOverview.map((industry) => (
            <Link
              key={industry.slug}
              to={`/industries/${industry.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#1F7A8C]/30 hover:shadow-[0_22px_60px_rgba(15,23,42,0.16)]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/45 bg-black/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  Saha Enterprises
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold leading-snug text-charcoal">{industry.title}</h3>
                <p className="mt-3 text-charcoal/70">{industry.description}</p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[#1F7A8C]">
                  View Sectors
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
