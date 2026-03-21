import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { industryDetails, type IndustrySlug } from '@/lib/industry-data';
import workersImage from '@/assets/workers.png';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay },
  }),
};

const IndustryDetailPage: React.FC = () => {
  const { industrySlug } = useParams<{ industrySlug: IndustrySlug }>();
  const detail = industrySlug ? industryDetails[industrySlug] : undefined;

  if (!detail) {
    return (
      <main className="min-h-screen bg-white px-6 py-24">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <h1 className="text-4xl font-extrabold text-charcoal">Industry Not Found</h1>
          <p className="mx-auto mt-4 max-w-xl text-charcoal/70">
            The industry page you are trying to access does not exist. Please return to the industries
            overview page.
          </p>
          <Link
            to="/#sectors"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e75f00]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Industries
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-charcoal">
      <section
        className="relative min-h-[42vh] flex items-end bg-cover bg-center"
        style={{ backgroundImage: `url('${detail.image}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/65" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-24 lg:px-12">
          <Link
            to="/#sectors"
            className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black/40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Industries
          </Link>

          <div className="inline-flex w-fit items-center rounded-full border border-white/30 bg-black/25 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white/95">
            Saha Enterprises
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
            {detail.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85 md:text-lg">{detail.description}</p>
        </div>
      </section>

      <section className="py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={fadeUp}
            className="mb-7 flex w-fit items-center gap-2 rounded-full bg-[#1F7A8C]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#1F7A8C]"
          >
            <span>Industry Sectors</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-charcoal/70 normal-case tracking-normal">{detail.sectors.length} segments</span>
          </motion.div>

          <div className="space-y-4">
            {detail.sectors.map((sector, index) => (
              <motion.article
                key={sector.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={fadeUp}
                custom={index * 0.08}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_28px_rgba(2,8,23,0.08)] transition-all duration-300 hover:border-orange-400/40 hover:shadow-[0_16px_36px_rgba(2,8,23,0.12)]"
              >
                <div className="grid items-stretch md:grid-cols-[300px,1fr]">
                  <div className="relative h-44 md:h-44">
                    <img
                      src={sector.image}
                      alt={sector.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = workersImage;
                      }}
                    />
                  </div>

                  <div className="flex flex-col justify-center p-5 md:p-7">
                    <h2 className="text-xl font-bold leading-tight text-charcoal md:text-2xl">{sector.name}</h2>
                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-charcoal/75 md:text-base">
                      {sector.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default IndustryDetailPage;
