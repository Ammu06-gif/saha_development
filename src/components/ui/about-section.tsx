import React from 'react';
import { motion } from 'framer-motion';
import {
    Target, Users, ShieldCheck, Eye, Compass,
    TrendingUp,
    Bus, CheckCircle
} from 'lucide-react';
import aboutImage from '@/assets/about-team.png';
import workersImage from '@/assets/workers.png';
import ceoImage from '@/assets/ceo-muthusamy-v2.png';

/* ─── reusable fade-up variant ─── */
const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: d } }),
};
const fadeLeft  = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } };
const fadeRight = { hidden: { opacity: 0, x:  50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } };

export const AboutSection: React.FC = () => {
    const [ceoImageSrc, setCeoImageSrc] = React.useState(ceoImage);

    return (
        <div id="about" className="scroll-mt-24 sm:scroll-mt-28">

            {/* ═══════════════════════════════════════════════
                1. HERO BANNER
            ═══════════════════════════════════════════════ */}
            <section
                className="relative h-72 md:h-96 flex items-center justify-center bg-cover bg-center"
                style={{ backgroundImage: `url(${aboutImage})` }}
            >
                <div className="absolute inset-0 bg-black/65" />
                <motion.div
                    className="relative z-10 text-center px-6"
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={fadeUp}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/50 bg-orange-500/10 text-orange-400 text-sm font-medium uppercase tracking-widest mb-4">
                        <Users className="w-4 h-4" />
                        About Us
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                        Who We <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Are</span>
                    </h1>
                    <p className="text-slate-300 mt-3 text-lg max-w-xl mx-auto">
                        Trusted end-to-end manpower solutions for India's leading manufacturing industries
                    </p>
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════════════
                2. INTRODUCTION + IMAGE
            ═══════════════════════════════════════════════ */}
            <section className="py-20 bg-[#0d0d0d]">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeLeft}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 mb-6">
                            <Target className="w-4 h-4 text-orange-500" />
                            <span className="text-sm font-medium uppercase tracking-wider">Our Story</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                            Bridging the Gap Between<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">
                                Talent &amp; Opportunity
                            </span>
                        </h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-6">
                            Saha Enterprises is a trusted manpower solutions provider committed to delivering quality,
                            reliability, operational efficiency, and customer satisfaction in every engagement. We provide
                            end-to-end manpower solutions to manufacturing industries and help businesses maintain smooth
                            production, workforce continuity, and process efficiency.
                        </p>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Through structured recruitment, deployment planning, and on-ground workforce coordination,
                            we support organizations with skilled and semi-skilled manpower. Our strong workforce network
                            enables clients to improve productivity and keep operations running without disruption across
                            automobile, mobile manufacturing, and die casting sectors.
                        </p>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        className="relative"
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeRight}
                    >
                        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                            <img
                                src={workersImage}
                                alt="People working in a manufacturing workspace"
                                className="w-full h-80 object-contain bg-slate-900/40 p-2"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-between">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">2000+</div>
                                    <div className="text-xs text-slate-300">Employees</div>
                                </div>
                                <div className="h-8 w-px bg-white/20" />
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">25+</div>
                                    <div className="text-xs text-slate-300">Manufacturing Units</div>
                                </div>
                                <div className="h-8 w-px bg-white/20" />
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">4+</div>
                                    <div className="text-xs text-slate-300">Years Experience</div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-orange-600/15 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════
                3. COMPANY HIGHLIGHTS
            ═══════════════════════════════════════════════ */}
            <section className="py-20 bg-[#111111]">
                <div className="max-w-6xl mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeUp}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-medium uppercase tracking-wider mb-4">
                            <TrendingUp className="w-4 h-4" />
                            Company Highlights
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Built on Experience, Scale, and Reliability
                        </h2>
                        <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
                            Over the years, Saha Enterprises has built a strong workforce network and continues to
                            deliver reliable manpower services that support manufacturing operations with consistency.
                        </p>
                    </motion.div>

                </div>
            </section>

            {/* ═══════════════════════════════════════════════
                4. FOUNDER & CEO
            ═══════════════════════════════════════════════ */}
            <section className="py-20 bg-[#0d0d0d]">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* CEO Photo — left */}
                    <motion.div
                        className="relative flex justify-center"
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeLeft}
                    >
                        <div className="relative w-72 h-80 rounded-3xl overflow-hidden border border-orange-500/30 shadow-2xl">
                            <img
                                src={ceoImageSrc}
                                alt="S. Muthusamy - Founder and CEO, Saha Enterprises"
                                className="w-full h-full object-contain bg-slate-900/40 p-2"
                                onError={() => setCeoImageSrc(aboutImage)}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 text-center">
                                <p className="text-white font-bold text-sm">S. Muthusamy</p>
                                <p className="text-orange-400 text-xs font-medium tracking-wide">Founder &amp; CEO</p>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-orange-600/15 rounded-full blur-3xl -z-10" />
                    </motion.div>

                    {/* Text — right */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeRight}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 mb-6">
                            <Users className="w-4 h-4 text-orange-500" />
                            <span className="text-sm font-medium uppercase tracking-wider">Leadership</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                            S. Muthusamy
                        </h2>
                        <p className="text-orange-400 font-semibold text-lg mb-6 tracking-wide">Founder &amp; CEO — Saha Enterprises</p>
                        <p className="text-slate-400 text-base leading-relaxed mb-6">
                            S. Muthusamy, Founder &amp; CEO of Saha Enterprises, is a visionary leader who established
                            the company to provide reliable manpower solutions tailored to manufacturing needs. His
                            practical understanding of industrial operations and workforce planning has helped build
                            a dependable service model trusted by leading clients.
                        </p>
                        <div className="space-y-4">
                            {[
                                { icon: Target,      text: 'Championing workforce development and continuous skill enhancement.' },
                                { icon: ShieldCheck, text: 'Driving operational excellence through disciplined execution and compliance.' },
                                { icon: Users,       text: 'Building long-lasting, trust-based relationships with clients across sectors.' },
                                { icon: TrendingUp,  text: 'Supporting industries with skilled manpower and expanding across automobile, mobile manufacturing, and die casting sectors.' },
                            ].map(({ icon: Icon, text }, i) => (
                                <div key={i} className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500/15 flex items-center justify-center mt-0.5">
                                        <Icon className="w-4 h-4 text-orange-400" />
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════
                5. SUCCESS STORY
            ═══════════════════════════════════════════════ */}
            <section className="py-20 bg-[#111111]">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text — left */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeLeft}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-medium uppercase tracking-wider mb-6">
                            <CheckCircle className="w-4 h-4" />
                            Success Story
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                            Keeping Industries Running<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                                During COVID-19
                            </span>
                        </h2>
                        <p className="text-slate-400 text-base leading-relaxed mb-6">
                            When the pandemic disrupted supply chains and halted workforce mobility across the country,
                            Saha Enterprises stepped up to ensure that critical manufacturing operations could continue
                            without interruption.
                        </p>
                        <div className="space-y-4 mb-6">
                            {[
                                { icon: Bus,         text: 'Arranged safe, dedicated transportation for workers from Odisha.' },
                                { icon: Users,       text: 'Workers transported in batches of 50 per bus, maintaining distancing norms.' },
                                { icon: ShieldCheck, text: 'All safety protocols and government guidelines strictly followed throughout.' },
                                { icon: CheckCircle, text: 'Industries maintained production continuity while worker safety was ensured.' },
                            ].map(({ icon: Icon, text }, i) => (
                                <div key={i} className="flex gap-3 items-start">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/15 flex items-center justify-center mt-0.5">
                                        <Icon className="w-4 h-4 text-green-400" />
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-slate-500 text-sm italic border-l-2 border-orange-500/50 pl-4">
                            "This effort stands as a testament to our commitment — putting worker welfare and client
                            continuity at the heart of everything we do."
                        </p>
                    </motion.div>

                    {/* Image — right */}
                    <motion.div
                        className="relative"
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeRight}
                    >
                        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                            <img src={workersImage} alt="Workers with safety gear" className="w-full h-96 object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>
                        <div className="absolute -top-6 -right-6 w-36 h-36 bg-green-600/10 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════
                6. VISION  (text only)
            ═══════════════════════════════════════════════ */}
            <section className="py-20 bg-[#0d0d0d]">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeUp}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 mb-6">
                            <Eye className="w-4 h-4 text-orange-500" />
                            <span className="text-sm font-medium uppercase tracking-wider">Our Vision</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                            Building a <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Trusted Future</span>
                        </h2>
                        <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                            To become the most trusted manpower partner for manufacturing industries by delivering
                            dependable workforce solutions and expanding our presence across multiple industrial sectors.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════
                7. MISSION  (text only)
            ═══════════════════════════════════════════════ */}
            <section className="py-20 bg-gradient-to-br from-orange-900/10 via-[#111111] to-red-900/10">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeUp}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 mb-6">
                            <Compass className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Our Mission</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                            Committed to <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Operational Excellence</span>
                        </h2>
                        <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                            Our mission is to deliver reliable manpower solutions with quality, professionalism, and
                            accountability, helping clients improve productivity and operational efficiency across
                            their manufacturing operations.
                        </p>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default AboutSection;
