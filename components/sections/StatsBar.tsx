"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Award, Clock, Dumbbell } from "lucide-react";

const stats = [
    { icon: Users, value: 15000, suffix: "+", label: "Active Members", prefix: "" },
    { icon: Award, value: 50, suffix: "+", label: "Expert Trainers", prefix: "" },
    { icon: Clock, value: 12, suffix: "", label: "Years of Excellence", prefix: "" },
    { icon: Dumbbell, value: 200, suffix: "+", label: "Training Programs", prefix: "" },
];

function AnimatedCounter({ value, suffix, prefix, duration = 2 }: { value: number; suffix: string; prefix: string; duration?: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (!isInView) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [isInView, value, duration]);

    return (
        <span ref={ref} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white tabular-nums">
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}

export default function StatsBar() {
    return (
        <section className="relative py-10 sm:py-16 md:py-20 bg-black overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-1/4 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-neon/30 rounded-full blur-[80px] sm:blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-[150px] sm:w-[300px] h-[150px] sm:h-[300px] bg-cyan-500/20 rounded-full blur-[60px] sm:blur-[100px]" />
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                >
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                                }}
                                className="relative text-center group"
                            >
                                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 mb-3 sm:mb-5 group-hover:border-neon/50 group-hover:bg-neon/10 transition-all duration-500">
                                    <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-neon" />
                                </div>

                                <div className="mb-1 sm:mb-2">
                                    <AnimatedCounter
                                        value={stat.value}
                                        suffix={stat.suffix}
                                        prefix={stat.prefix}
                                    />
                                </div>

                                <p className="text-gray-400 text-[10px] sm:text-xs md:text-base font-medium uppercase tracking-wider leading-tight">
                                    {stat.label}
                                </p>

                                {/* Separator — hide on last, hide on mobile between rows */}
                                <div className="absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 h-12 sm:h-16 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block last:hidden" />
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
