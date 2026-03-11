import React from 'react';
import { Users, Factory, Briefcase } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

export const ServiceGrid: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Workforce Deployment',
      description: 'Skilled manpower for manufacturing, assembly, and production lines',
      image: 'https://images.unsplash.com/photo-1581092918484-8313e1f7e8d4?q=80&w=800',
      icon: <Users className="w-8 h-8" />
    },
    {
      title: 'Training & Development',
      description: 'Comprehensive skill development programs for industrial workers',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800',
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      title: 'Facility Management',
      description: 'Complete workforce management solutions for manufacturing units',
      image: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=800',
      icon: <Factory className="w-8 h-8" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="mb-4">
            Our <span className="text-safety-orange">Services</span>
          </h2>
          <p className="text-body-lg text-charcoal/70 max-w-2xl mx-auto">
            Comprehensive manpower solutions tailored for India's leading manufacturing industries
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              {/* Image with Grayscale Hover */}
              <div className="relative overflow-hidden rounded-sm aspect-[4/3] bg-gray-200">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                {/* Icon Overlay */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-safety-orange rounded-sm flex items-center justify-center text-white">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3>{service.title}</h3>
              <p className="text-charcoal/70 text-body mt-2">
                {service.description}
              </p>

              {/* Learn More Link */}
              <button className="mt-4 text-safety-orange font-semibold text-body hover:underline inline-flex items-center gap-2 group">
                Learn More
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
