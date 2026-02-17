"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Flame, Clock, Shield } from "lucide-react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const wordVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
        },
    };

    return (
        <section ref={ref} id="home" className="relative min-h-[100dvh] flex items-end sm:items-center pb-24 sm:pb-0 pt-6 sm:pt-24 overflow-hidden bg-white noise-overlay">
            {/* Animated gradient orbs — smaller on mobile */}
            <div className="absolute top-10 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-gradient-to-br from-neon/20 via-orange-200/10 to-transparent rounded-full blur-[80px] sm:blur-[120px] animate-float pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-gradient-to-tr from-cyan-200/10 to-transparent rounded-full blur-[60px] sm:blur-[100px] animate-float-reverse pointer-events-none" />

            {/* Decorative geometric shapes — desktop only */}
            <motion.div
                className="absolute top-[20%] right-[15%] w-20 h-20 border border-neon/20 rounded-2xl hidden lg:block"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute bottom-[25%] left-[8%] w-12 h-12 bg-neon/10 rounded-full hidden lg:block"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">

                {/* Mobile: stacked layout with image behind */}
                <div className="block lg:hidden relative">
                    {/* Background Hero Image for mobile — full bleed */}
                    <div className="absolute inset-0 -mx-4 sm:-mx-6 -mt-20 -mb-24">
                        <Image
                            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Athlete Lifting"
                            fill
                            priority
                            className="object-cover"
                            sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/30" />
                    </div>

                    {/* Mobile Content */}
                    <motion.div
                        className="relative z-10 text-center pt-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Floating badges — horizontal scroll on mobile */}
                        <motion.div
                            variants={wordVariants}
                            className="flex justify-center gap-2 mb-6 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide"
                        >
                            {[
                                { icon: Clock, label: "24/7 Access" },
                                { icon: Shield, label: "No Contract" },
                                { icon: Flame, label: "Free Trial" },
                            ].map((badge, i) => (
                                <span key={i} className="inline-flex items-center gap-1 px-3 py-1.5 bg-black/5 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-700 border border-gray-200/50 whitespace-nowrap flex-shrink-0">
                                    <badge.icon className="w-3 h-3 text-neon" /> {badge.label}
                                </span>
                            ))}
                        </motion.div>

                        <motion.div className="mb-6" variants={containerVariants}>
                            <h1 className="text-[14vw] leading-[0.85] font-heading font-bold tracking-tighter text-black select-none">
                                <motion.span variants={wordVariants} className="block">UNLEASH</motion.span>
                                <motion.span variants={wordVariants} className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-600 to-gray-400">YOUR</motion.span>
                                <motion.span variants={wordVariants} className="block text-transparent bg-clip-text bg-gradient-to-r from-neon via-amber-400 to-neon animate-text-gradient" style={{ backgroundSize: '200% auto' }}>POTENTIAL</motion.span>
                            </h1>
                        </motion.div>

                        <motion.p
                            variants={wordVariants}
                            className="text-gray-600 text-base max-w-xs mx-auto mb-8 font-medium leading-relaxed"
                        >
                            State-of-the-art equipment, elite coaching, and a community that drives you further.
                        </motion.p>

                        <motion.div variants={wordVariants} className="flex flex-col gap-3 items-center px-4">
                            <Link href="#contact"
                                className="group relative w-full max-w-[280px] text-center px-8 py-4 bg-black text-white font-bold uppercase text-sm tracking-widest rounded-full overflow-hidden shimmer-btn"
                            >
                                <span className="relative z-10">Start Your Journey</span>
                                <div className="absolute inset-0 bg-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ease-out" />
                            </Link>
                            <Link href="#pricing" className="text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-1 text-gray-700">
                                View Memberships
                            </Link>
                        </motion.div>

                        {/* Mobile stat pill */}
                        <motion.div
                            variants={wordVariants}
                            className="mt-8 inline-flex items-center gap-3 bg-black/80 backdrop-blur-md rounded-full px-5 py-2.5 border border-white/10"
                        >
                            <span className="text-neon text-xl font-heading font-bold">98%</span>
                            <span className="text-white/70 text-[10px] font-bold uppercase tracking-wider">Member Satisfaction</span>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Desktop: side-by-side layout */}
                <div className="hidden lg:grid grid-cols-2 gap-12 xl:gap-24 items-center">
                    <motion.div
                        className="relative z-10 text-left"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div
                            variants={wordVariants}
                            className="flex flex-wrap gap-3 mb-6"
                        >
                            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-black/5 backdrop-blur-sm rounded-full text-[11px] font-bold uppercase tracking-widest text-gray-700 border border-gray-200/50">
                                <Clock className="w-3 h-3 text-neon" /> 24/7 Access
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-black/5 backdrop-blur-sm rounded-full text-[11px] font-bold uppercase tracking-widest text-gray-700 border border-gray-200/50">
                                <Shield className="w-3 h-3 text-neon" /> No Contract
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-black/5 backdrop-blur-sm rounded-full text-[11px] font-bold uppercase tracking-widest text-gray-700 border border-gray-200/50">
                                <Flame className="w-3 h-3 text-neon" /> Free Trial
                            </span>
                        </motion.div>

                        <motion.div className="mb-8" variants={containerVariants}>
                            <h1 className="text-[9rem] xl:text-[11rem] leading-[0.9] font-heading font-bold tracking-tighter text-black select-none flex flex-col">
                                <motion.span variants={wordVariants} className="block">UNLEASH</motion.span>
                                <motion.span variants={wordVariants} className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-600 to-gray-400">YOUR</motion.span>
                                <motion.span variants={wordVariants} className="block text-transparent bg-clip-text bg-gradient-to-r from-neon via-amber-400 to-neon animate-text-gradient" style={{ backgroundSize: '200% auto' }}>POTENTIAL</motion.span>
                            </h1>
                        </motion.div>

                        <motion.p
                            variants={wordVariants}
                            className="text-gray-600 text-2xl max-w-lg mb-12 font-medium leading-relaxed"
                        >
                            Forge your legacy in a gym built for the dedicated.
                            State-of-the-art equipment, elite coaching, and a community that drives you further.
                        </motion.p>

                        <motion.div variants={wordVariants} className="flex flex-row gap-6 items-center">
                            <Link href="#contact"
                                className="group relative px-10 py-5 bg-black text-white font-bold uppercase tracking-widest rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,0,0,0.4)] shimmer-btn"
                            >
                                <span className="relative z-10 group-hover:text-black transition-colors duration-300 flex items-center gap-2">
                                    Start Your Journey
                                </span>
                                <div className="absolute inset-0 bg-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ease-out" />
                            </Link>
                            <Link href="#pricing" className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-neon hover:border-neon transition-colors duration-300">
                                View Memberships
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Hero Image — Desktop */}
                    <motion.div
                        style={{ y: y1 }}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="relative h-[85vh] rounded-[3rem] overflow-hidden shadow-2xl"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Athlete Lifting"
                            fill
                            priority
                            className="object-cover transform hover:scale-105 transition-transform duration-[2s]"
                            sizes="50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2, duration: 0.8 }}
                            className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20"
                        >
                            <p className="text-neon text-3xl font-heading font-bold">98%</p>
                            <p className="text-white/80 text-xs font-medium uppercase tracking-wider">Member Satisfaction</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator — hide on mobile to avoid BottomNav overlap */}
            <motion.div
                style={{ opacity }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-28 sm:bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-gray-400 hidden sm:flex"
            >
                <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
            </motion.div>
        </section>
    );
}
