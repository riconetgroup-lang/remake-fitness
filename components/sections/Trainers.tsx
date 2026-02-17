"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { Instagram, Twitter, Linkedin, ChevronLeft, ChevronRight } from "lucide-react";

const trainers = [
    {
        name: "Saket Sharma",
        role: "2 times Mr. India",
        badge: "🏆",
        image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        speciality: "Strength & Conditioning",
        experience: "15+ years",
    },
    {
        name: "Alex Cooper",
        role: "National level Trainer",
        badge: "🥇",
        image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        speciality: "HIIT & CrossFit",
        experience: "12+ years",
    },
    {
        name: "Julie Marie",
        role: "Tennis Champion",
        badge: "🎾",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        speciality: "Flexibility & Yoga",
        experience: "10+ years",
    },
    {
        name: "Rachel Joe",
        role: "Olympic Swimmer",
        badge: "🏅",
        image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        speciality: "Cardio & Endurance",
        experience: "8+ years",
    },
];

export default function Trainers() {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextTrainer = () => setActiveIndex((prev) => (prev + 1) % trainers.length);
    const prevTrainer = () => setActiveIndex((prev) => (prev - 1 + trainers.length) % trainers.length);

    return (
        <section id="trainers" className="py-16 md:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

                {/* ── MOBILE LAYOUT ── */}
                <div className="block lg:hidden">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl font-heading font-bold text-black leading-tight mb-2 text-center"
                    >
                        Our <span className="text-gray-400">Trainers</span>
                    </motion.h2>
                    <p className="text-gray-500 text-center mb-8 text-sm">Swipe to meet the team</p>

                    {/* Trainer Card — swipeable */}
                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className="relative rounded-[2rem] overflow-hidden h-[480px] bg-gray-100"
                            >
                                <Image
                                    src={trainers[activeIndex].image}
                                    alt={trainers[activeIndex].name}
                                    fill
                                    className="object-cover"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                                {/* Trainer info overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-2xl font-heading font-bold text-white">{trainers[activeIndex].name}</h3>
                                        <span className="text-xl">{trainers[activeIndex].badge}</span>
                                    </div>
                                    <p className="text-neon text-xs font-bold uppercase tracking-widest mb-3">{trainers[activeIndex].role}</p>

                                    <div className="flex gap-3 mb-4">
                                        <div className="bg-white/10 backdrop-blur-md rounded-lg px-3 py-1.5 border border-white/10">
                                            <p className="text-[9px] text-white/50 uppercase font-bold tracking-wider">Speciality</p>
                                            <p className="text-xs font-bold text-white">{trainers[activeIndex].speciality}</p>
                                        </div>
                                        <div className="bg-white/10 backdrop-blur-md rounded-lg px-3 py-1.5 border border-white/10">
                                            <p className="text-[9px] text-white/50 uppercase font-bold tracking-wider">Experience</p>
                                            <p className="text-xs font-bold text-white">{trainers[activeIndex].experience}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                                            <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/10 active:scale-95 transition-transform">
                                                <Icon size={14} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Nav arrows */}
                        <button
                            onClick={prevTrainer}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 active:scale-90 transition-transform z-10"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={nextTrainer}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 active:scale-90 transition-transform z-10"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Dot indicators */}
                    <div className="flex justify-center gap-2 mt-4">
                        {trainers.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? "bg-black w-6" : "bg-gray-300 w-2"}`}
                            />
                        ))}
                    </div>
                </div>

                {/* ── DESKTOP LAYOUT (accordion) ── */}
                <div className="hidden lg:flex flex-row gap-20 items-stretch">
                    <div className="w-1/3 flex flex-col justify-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-6xl font-heading font-bold text-black leading-tight mb-6"
                        >
                            Faces behind our <span className="block text-gray-400">fitness revolution</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-500 text-lg mb-12 leading-relaxed"
                        >
                            We work closely with our clients to understand their vision and deliver unique tailored solutions.
                        </motion.p>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="mt-auto"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-4xl font-heading font-bold text-black">{trainers[activeIndex].name}</h3>
                                    <span className="text-2xl">{trainers[activeIndex].badge}</span>
                                </div>
                                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4">{trainers[activeIndex].role}</p>

                                <div className="flex gap-6 mb-6">
                                    <div className="bg-gray-50 rounded-xl px-4 py-2 border border-gray-100">
                                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Speciality</p>
                                        <p className="text-sm font-bold text-black">{trainers[activeIndex].speciality}</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-xl px-4 py-2 border border-gray-100">
                                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Experience</p>
                                        <p className="text-sm font-bold text-black">{trainers[activeIndex].experience}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 mb-8">
                                    {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                                        <a key={i} href="#" className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white hover:bg-neon hover:text-black transition-all duration-300 hover:scale-110">
                                            <Icon size={16} />
                                        </a>
                                    ))}
                                </div>

                                <p className="text-gray-600 leading-relaxed">
                                    With over 10 years of experience, {trainers[activeIndex].name.split(' ')[0]} leads our team with a visionary approach and passion for innovation.
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="w-2/3 h-[600px] flex gap-4">
                        {trainers.map((trainer, index) => (
                            <motion.div
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                layout
                                className={`relative rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-500 ease-in-out ${index === activeIndex ? "flex-[4] grayscale-0" : "flex-[1] grayscale hover:grayscale-0 hover:flex-[1.5]"
                                    }`}
                            >
                                <Image
                                    src={trainer.image}
                                    alt={trainer.name}
                                    fill
                                    className="object-cover"
                                    sizes="50vw"
                                />
                                <div className={`absolute inset-0 transition-all duration-300 ${index === activeIndex
                                    ? "bg-gradient-to-t from-black/40 via-transparent to-transparent"
                                    : "bg-gradient-to-t from-black/60 to-black/20"
                                    }`} />

                                {index === activeIndex && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute bottom-6 left-6 bg-black/50 backdrop-blur-md rounded-xl px-4 py-2 border border-white/10"
                                    >
                                        <p className="text-neon text-xs font-bold uppercase tracking-wider">{trainer.speciality}</p>
                                    </motion.div>
                                )}

                                {index !== activeIndex && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <h3 className="text-white font-bold uppercase tracking-widest -rotate-90 text-lg whitespace-nowrap opacity-80">
                                            {trainer.name}
                                        </h3>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
