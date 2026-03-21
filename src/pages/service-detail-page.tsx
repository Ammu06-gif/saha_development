import React from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { serviceDetails, type ServiceSlug } from '@/lib/service-data';
import workersImage from '@/assets/workers.png';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay },
  }),
};

const ServiceDetailPage: React.FC = () => {
  const { serviceSlug } = useParams<{ serviceSlug: ServiceSlug }>();

  const detail = serviceSlug ? serviceDetails[serviceSlug] : undefined;

  if (!detail) {
    return (
      <main className="min-h-screen bg-white py-24 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-charcoal">Service Not Found</h1>
          <p className="mt-4 text-charcoal/70">
            The service page you are trying to access does not exist.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center rounded-full bg-[#FF6B00] px-6 py-3 text-white font-semibold transition-all duration-300 hover:bg-[#e75f00]"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-charcoal">
      <section
        className="relative min-h-[42vh] flex items-end bg-cover bg-center"
        style={{ backgroundImage: `url('${detail.heroImage}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/65" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-24 lg:px-12">
          <Link
            to="/"
            className="mb-5 inline-flex rounded-full border border-white/30 bg-black/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/40"
          >
            Back to Services
          </Link>
          <h1 className="max-w-3xl text-white text-3xl font-extrabold leading-tight md:text-5xl">
            {detail.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85 md:text-lg">
            {detail.introduction}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={fadeUp}
            className="mb-7 inline-flex items-center rounded-full bg-[#1F7A8C]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#1F7A8C]"
          >
            Services Provided
          </motion.div>

          <div className="space-y-4">
            {detail.servicesProvided.map((service, index) => {
              return (
                <motion.article
                  key={service.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  variants={fadeUp}
                  custom={index * 0.08}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_28px_rgba(2,8,23,0.08)] transition-all duration-300 hover:border-orange-400/40 hover:shadow-[0_16px_36px_rgba(2,8,23,0.12)]"
                >
                  <div className="grid items-stretch md:grid-cols-[300px,1fr]">
                    <div className="h-44 md:h-44">
                      <img
                        src={service.image}
                        alt={service.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = workersImage;
                        }}
                      />
                    </div>

                    <div className="flex flex-col justify-center p-5 md:p-7">
                      <h2 className="text-xl font-bold leading-tight text-charcoal md:text-2xl">{service.name}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 md:text-base">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-7 py-3.5 text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e75f00] hover:shadow-[0_12px_28px_rgba(255,107,0,0.35)]"
            >
              Request Workforce
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#1F7A8C] px-7 py-3.5 text-[#1F7A8C] font-semibold transition-all duration-300 hover:bg-[#1F7A8C] hover:text-white"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetailPage;
