"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const programs = [
    {
        title: "Hypertrophy",
        description: "Maximize muscle growth with science-based volume training.",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tag: "Popular",
    },
    {
        title: "Strength",
        description: "Build raw power with compound movements and heavy lifting.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tag: "Intense",
    },
    {
        title: "Conditioning",
        description: "High-intensity metabolic conditioning to shred fat.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tag: "Fat Loss",
    },
    {
        title: "Mobility",
        description: "Enhance flexibility and prevent injury with functional flow.",
        image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tag: "Recovery",
    },
];

export default function Programs() {
    return (
        <section className="py-16 md:py-24 bg-black border-t border-white/5 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/3 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-neon/5 rounded-full blur-[80px] sm:blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="mb-8 sm:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold uppercase mb-2 sm:mb-4">
                            <span className="text-white/20 mr-2 sm:mr-4">Our</span>
                            <span className="text-neon">Programs</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl text-sm sm:text-lg">
                            Designed by elite coaches to push your limits.
                        </p>
                    </div>
                    <button className="self-center md:self-auto px-6 sm:px-8 py-2.5 sm:py-3 border border-white/20 rounded-full text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-neon hover:text-black hover:border-neon transition-all duration-300 flex items-center gap-2 active:scale-95">
                        View All <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex overflow-x-auto gap-4 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 scrollbar-hide">
                    {programs.map((program, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                            whileHover={{ y: -8 }}
                            className="group relative flex-shrink-0 w-[80vw] sm:w-full h-[300px] sm:h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-gray cursor-pointer snap-center"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={program.image}
                                alt={program.title}
                                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 sm:grayscale sm:group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300" />

                            {/* Tag */}
                            <div className="absolute top-4 left-4 z-10">
                                <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full border border-white/10 group-hover:bg-neon group-hover:text-black group-hover:border-neon transition-all duration-300">
                                    {program.tag}
                                </span>
                            </div>

                            {/* Arrow */}
                            <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-neon group-hover:border-neon">
                                <ArrowUpRight className="w-4 h-4 text-white group-hover:text-black" />
                            </div>

                            <div className="absolute bottom-0 left-0 p-4 sm:p-6 z-10">
                                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white uppercase mb-1 sm:mb-2 group-hover:text-neon transition-colors duration-300">
                                    {program.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                                    {program.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
