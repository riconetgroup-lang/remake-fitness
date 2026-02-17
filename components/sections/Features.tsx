"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";

const fitnessComponents = [
    {
        id: "composition",
        title: "Body Composition",
        description: "Optimize your muscle-to-fat ratio. We focus on building lean mass for a sculpted, athletic physique that performs as good as it looks.",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        progress: 85,
    },
    {
        id: "flexibility",
        title: "Flexibility",
        description: "Unlock your full range of motion. Enhanced flexibility prevents injury, improves posture, and accelerates recovery after intense workouts.",
        image: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        progress: 72,
    },
    {
        id: "mobility",
        title: "Mobility",
        description: "Move with purpose and control. Joint mobility is the foundation of functional strength, allowing you to train harder and safer.",
        image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        progress: 68,
    },
    {
        id: "strength",
        title: "Strength & Endurance",
        description: "Power through barriers. Build the raw strength to lift heavy and the endurance to sustain peak performance over time.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        progress: 92,
    },
    {
        id: "training",
        title: "Personal Training",
        description: "Expert guidance tailored to you. Our elite coaches design custom programs to smash your specific goals and keep you accountable.",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        progress: 95,
    }
];

export default function Features() {
    const [activeComponent, setActiveComponent] = useState(fitnessComponents[0]);

    return (
        <section id="features" className="py-12 md:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

                {/* Section 1: Beyond the Workout */}
                <div className="mb-16 md:mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-10 md:mb-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl sm:text-4xl md:text-7xl font-heading font-bold text-black uppercase mb-4 lg:mb-6 text-center lg:text-left">
                                BEYOND THE <br /> WORKOUT
                            </h2>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative h-[200px] sm:h-[250px] md:h-[300px] rounded-[1.5rem] md:rounded-[3rem] overflow-hidden bg-neon flex items-center justify-center group"
                        >
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
                            <div className="relative z-10 text-center px-4">
                                <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-black uppercase mb-2">
                                    BUILD MUSCLE,<br />BURN CALORIES,<br />BOOST ENDURANCE
                                </h3>
                                <button className="mt-4 md:mt-6 px-6 md:px-8 py-2.5 md:py-3 bg-transparent border-2 border-black rounded-full font-bold uppercase text-sm flex items-center mx-auto hover:bg-black hover:text-white transition-all duration-300 group/btn">
                                    Watch Video <Play className="ml-2 w-4 h-4 fill-current" />
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Card Grid — horizontal scroll on mobile */}
                    <div className="relative">
                        <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none md:hidden" />
                        <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none md:hidden" />

                        <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-8 scrollbar-hide">
                            {/* Card 1: Image Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="relative flex-shrink-0 w-[85vw] sm:w-[300px] md:w-full h-[320px] md:h-[450px] rounded-[2rem] overflow-hidden group cursor-pointer snap-center border border-transparent hover:border-neon/30 transition-all duration-300"
                            >
                                <Image src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Functional Training" fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 85vw, 33vw" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-6 left-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2 leading-none">Functional<br />Training</h3>
                                    <p className="text-gray-300 text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-[200px]">Build real-world strength that translates to daily life.</p>
                                </div>
                                <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md rounded-full p-3 md:p-4 group-hover:bg-neon group-hover:text-black transition-all duration-300 shadow-xl">
                                    <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black" />
                                </div>
                            </motion.div>

                            {/* Card 2: CTA Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="flex-shrink-0 w-[85vw] sm:w-[300px] md:w-full bg-black rounded-[2rem] p-8 md:p-10 flex flex-col justify-between h-[320px] md:h-[450px] group hover:bg-zinc-900 transition-colors duration-300 border border-white/10 relative overflow-hidden snap-center"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-neon/5 rounded-full blur-[60px] pointer-events-none" />
                                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-neon group-hover:shadow-[0_0_15px_rgba(255,200,21,0.3)] transition-all duration-300">
                                    <ArrowUpRight className="w-5 h-5 text-white group-hover:text-neon transition-colors duration-300" />
                                </div>
                                <div>
                                    <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3 md:mb-4">Personal<br /><span className="text-neon">Training</span></h3>
                                    <p className="text-gray-400 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">See real progress with expert guidance and proven training methods.</p>
                                    <button className="px-6 md:px-8 py-3.5 md:py-4 bg-white text-black font-bold rounded-full w-full hover:bg-neon hover:scale-105 transition-all duration-300 text-sm md:text-base">Join Today</button>
                                </div>
                            </motion.div>

                            {/* Card 3: Image Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="relative flex-shrink-0 w-[85vw] sm:w-[300px] md:w-full h-[320px] md:h-[450px] rounded-[2rem] overflow-hidden group cursor-pointer snap-center"
                            >
                                <Image src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Group Fitness" fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 85vw, 33vw" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-6 left-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2 leading-none">Group Fitness<br />Classes</h3>
                                    <p className="text-gray-300 text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-[200px]">High energy, community driven workouts.</p>
                                </div>
                                <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md rounded-full p-3 md:p-4 group-hover:bg-neon group-hover:text-black transition-all duration-300">
                                    <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Section 2: Components of Body Fitness */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    {/* Interactive image — shown first on mobile for visual impact */}
                    <div className="relative h-[300px] sm:h-[380px] lg:h-[600px] rounded-[1.5rem] lg:rounded-[3rem] overflow-hidden bg-gray-100 order-1 lg:order-2 gradient-border">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeComponent.id}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="absolute inset-0 w-full h-full"
                            >
                                <Image
                                    src={activeComponent.image}
                                    alt={activeComponent.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </motion.div>
                        </AnimatePresence>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeComponent.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-black/60 backdrop-blur-md rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 border border-white/10"
                            >
                                <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider">{activeComponent.title}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Text & selection */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-7xl font-heading font-bold text-black uppercase mb-6 lg:mb-12 text-center lg:text-left">
                            COMPONENTS <br /> OF BODY FITNESS
                        </h2>

                        <div className="flex flex-col gap-3">
                            {fitnessComponents.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08, duration: 0.5 }}
                                    onClick={() => setActiveComponent(item)}
                                    className={`relative px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5 rounded-xl sm:rounded-2xl border cursor-pointer transition-all duration-300 active:scale-[0.98] ${activeComponent.id === item.id
                                        ? "bg-black border-black text-white scale-[1.02] shadow-xl"
                                        : "bg-white border-gray-200 text-gray-800 hover:border-black hover:bg-gray-50"
                                        }`}
                                >
                                    <div className="flex items-center justify-between relative z-10">
                                        <span className="text-sm sm:text-base lg:text-lg font-bold mr-2">{item.title}</span>
                                        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                                            {activeComponent.id === item.id && (
                                                <span className="text-neon text-xs sm:text-sm font-bold">{item.progress}%</span>
                                            )}
                                            <ArrowUpRight className={`w-4 h-4 sm:w-5 sm:h-5 ${activeComponent.id === item.id ? "text-neon" : "text-gray-400"}`} />
                                        </div>
                                    </div>
                                    {activeComponent.id === item.id && (
                                        <motion.div
                                            className="mt-2 sm:mt-3 h-1 bg-white/10 rounded-full overflow-hidden"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-neon to-amber-400 rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${item.progress}%` }}
                                                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                                            />
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.p
                                key={activeComponent.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="mt-6 lg:mt-12 text-gray-600 max-w-md text-sm sm:text-base lg:text-lg leading-relaxed mx-auto lg:mx-0 text-center lg:text-left"
                            >
                                {activeComponent.description}
                            </motion.p>
                        </AnimatePresence>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
