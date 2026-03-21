import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Cpu,
  Factory,
  Leaf,
  Settings,
  Users,
} from 'lucide-react';
import { serviceDetails, serviceOrder } from '@/lib/service-data';

interface Service {
  slug: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
}

export const ServiceGrid: React.FC = () => {
  const iconBySlug: Record<string, React.ReactNode> = {
    'industrial-manpower': <Users className="h-7 w-7" />,
    automobile: <Factory className="h-7 w-7" />,
    'mobile-manufacturing': <Cpu className="h-7 w-7" />,
    'die-casting': <Settings className="h-7 w-7" />,
    recruitment: <Briefcase className="h-7 w-7" />,
    'housekeeping-gardening': <Leaf className="h-7 w-7" />,
  };

  const accentBySlug: Record<string, string> = {
    'industrial-manpower': 'from-[#FF6B00] to-orange-500',
    automobile: 'from-[#1F7A8C] to-cyan-600',
    'mobile-manufacturing': 'from-slate-700 to-slate-900',
    'die-casting': 'from-[#FF6B00] to-[#1F7A8C]',
    recruitment: 'from-[#1F7A8C] to-slate-800',
    'housekeeping-gardening': 'from-slate-800 to-[#FF6B00]',
  };

  const services: Service[] = serviceOrder.map((slug) => ({
    slug,
    title: serviceDetails[slug].title,
    description: serviceDetails[slug].introduction,
    icon: iconBySlug[slug],
    accent: accentBySlug[slug],
  }));

  return (
    <section id="services" className="bg-white py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1F7A8C]/20 bg-[#1F7A8C]/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#1F7A8C]">
            Industrial Workforce Solutions
          </div>

          <h2 className="mb-4 text-balance">
            Our <span className="text-safety-orange">Services</span>
          </h2>
          <p className="text-body-lg text-charcoal/70 max-w-2xl mx-auto">
            Professional manpower solutions built for modern manufacturing operations, scalable workforce deployment, and reliable industrial support.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              aria-label={`Open ${service.title} details`}
              className="group relative block cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-left shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-slate-300 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F7A8C] focus-visible:ring-offset-2"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.accent}`}
              />

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <div className="text-[#FF6B00] transition-colors duration-300 group-hover:text-[#1F7A8C]">
                  {service.icon}
                </div>
              </div>

              <h3 className="mb-4 text-[1.45rem] leading-tight text-charcoal">
                {service.title}
              </h3>

              <p className="text-body leading-7 text-charcoal/70">
                {service.description}
              </p>

              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-slate-100/80 transition-transform duration-300 group-hover:scale-125" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
