import React from 'react';
import { motion } from 'framer-motion';
import { Bus, ShieldCheck, Users } from 'lucide-react';

export const SuccessStory: React.FC = () => {
    return (
        <section className="py-16 relative overflow-hidden bg-transparent">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 to-red-900/10" />

            <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 mb-8 text-orange-400 text-sm font-semibold uppercase tracking-wider"
                >
                    Success Story
                </motion.div>

                <motion.blockquote
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-xl md:text-3xl font-bold text-white leading-relaxed mb-6"
                >
                    Keeping Industries Running During COVID-19
                </motion.blockquote>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 }}
                    className="text-slate-300 leading-relaxed max-w-3xl mx-auto mb-8"
                >
                    During the COVID-19 period, Saha Enterprises addressed critical workforce shortages by arranging
                    safe transportation of workers from Odisha, ensuring industries could continue operations without
                    compromising worker safety.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
                >
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <Bus className="mx-auto w-5 h-5 text-orange-400 mb-2" />
                        <p className="text-slate-300 text-sm">Safe worker transportation from Odisha</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <Users className="mx-auto w-5 h-5 text-orange-400 mb-2" />
                        <p className="text-slate-300 text-sm">50 workers per bus in planned batches</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <ShieldCheck className="mx-auto w-5 h-5 text-orange-400 mb-2" />
                        <p className="text-slate-300 text-sm">Strict adherence to all safety protocols</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                        Outcome
                    </div>
                    <div className="text-slate-400 mt-2">
                        Enabled manufacturing continuity while protecting workforce well-being.
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
