import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, Cpu, Factory, Leaf, Settings, Users } from 'lucide-react';
import { serviceDetails, serviceOrder, type ServiceSlug } from '@/lib/service-data';

const iconMap: Record<ServiceSlug, React.ReactNode> = {
    'industrial-manpower': <Users className="w-8 h-8" />,
    automobile: <Car className="w-8 h-8" />,
    'mobile-manufacturing': <Cpu className="w-8 h-8" />,
    'die-casting': <Settings className="w-8 h-8" />,
    recruitment: <Factory className="w-8 h-8" />,
    'housekeeping-gardening': <Leaf className="w-8 h-8" />,
};

const services = serviceOrder.map((slug) => ({
    slug,
    icon: iconMap[slug],
    title: serviceDetails[slug].title,
    description: serviceDetails[slug].introduction,
    route: serviceDetails[slug].route,
}));

export const ServicesSummary: React.FC = () => {
    return (
        <section id="services" className="py-20 relative bg-white">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-charcoal mb-6"
                    >
                        Our Services
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-1 w-24 bg-gradient-to-r from-orange-500 to-red-600 mx-auto rounded-full mb-8"
                    />
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-charcoal/75 max-w-3xl mx-auto text-lg leading-relaxed"
                    >
                        Professional manpower solutions built for modern manufacturing operations, scalable workforce deployment, and reliable industrial support.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <Link
                                to={service.route}
                                className="block rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_12px_36px_rgba(2,8,23,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/50 hover:shadow-[0_18px_48px_rgba(2,8,23,0.14)]"
                            >
                                <div className="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-orange-500/15 to-[#1F7A8C]/15 p-4 text-orange-400 transition-all duration-300 group-hover:from-orange-500 group-hover:to-[#1F7A8C] group-hover:text-white">
                                    {service.icon}
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-charcoal transition-colors group-hover:text-orange-500">
                                    {service.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-charcoal/70">
                                    {service.description}
                                </p>
                                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1F7A8C] transition-colors group-hover:text-orange-500">
                                    View More
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
