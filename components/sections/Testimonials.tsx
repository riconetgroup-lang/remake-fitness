"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Member since 2021",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
        quote: "The trainers here didn't just change my body, they changed my mindset. I've never felt stronger.",
        rating: 5,
    },
    {
        name: "Mike Ross",
        role: "Pro Athlete",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
        quote: "World-class facilities. The equipment is top-tier and the community is incredibly supportive.",
        rating: 5,
    },
    {
        name: "Jessica Pearson",
        role: "Yoga Enthusiast",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
        quote: "The group classes are addictive! High energy, great music, and amazing instructors.",
        rating: 5,
    },
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollToIndex = (index: number) => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollWidth = container.scrollWidth;
            const itemWidth = scrollWidth / testimonials.length;

            container.scrollTo({
                left: itemWidth * index,
                behavior: 'smooth'
            });
            setActiveIndex(index);
        }
    };

    // Auto-swipe functionality
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            const nextIndex = (activeIndex + 1) % testimonials.length;
            scrollToIndex(nextIndex);
        }, 5000);

        return () => clearInterval(interval);
    }, [activeIndex, isPaused]);

    // Update active index on manual scroll
    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollPosition = container.scrollLeft;
            const itemWidth = container.scrollWidth / testimonials.length;

            const newIndex = Math.round(scrollPosition / itemWidth);
            if (newIndex !== activeIndex) {
                setActiveIndex(newIndex);
            }
        }
    };

    return (
        <section className="py-16 md:py-24 bg-gray-50 overflow-hidden relative">
            {/* Background decorative */}
            <div className="absolute top-0 right-0 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-neon/5 rounded-full blur-[80px] sm:blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="text-center mb-10 sm:mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold text-black uppercase mb-3 sm:mb-6"
                    >
                        SUCCESS <span className="text-neon">STORIES</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 text-sm sm:text-lg max-w-2xl mx-auto"
                    >
                        Real results from real people. Join the community that celebrates every victory.
                    </motion.p>
                </div>

                <div
                    className="relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onTouchStart={() => setIsPaused(true)}
                    onTouchEnd={() => setIsPaused(false)}
                >
                    {/* Gradient Masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none md:hidden" />
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none md:hidden" />

                    <div
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        className="flex overflow-x-auto md:grid md:grid-cols-3 gap-0 md:gap-8 pb-8 md:pb-0 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide"
                    >
                        {testimonials.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="flex-shrink-0 w-[85vw] sm:w-full md:w-auto snap-center p-2 sm:p-4 md:p-0"
                            >
                                <div className="h-full bg-white p-5 sm:p-8 rounded-2xl sm:rounded-[2rem] hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-neon/20 group relative overflow-hidden">
                                    {/* Large decorative quote */}
                                    <div className="absolute top-4 right-6 opacity-[0.06] pointer-events-none">
                                        <Quote className="w-24 h-24 text-neon fill-neon" />
                                    </div>

                                    <div className="flex items-center gap-1 mb-4 sm:mb-6 relative z-10">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-neon text-neon" />
                                        ))}
                                    </div>
                                    <p className="text-gray-700 text-sm sm:text-lg mb-5 sm:mb-8 leading-relaxed relative z-10 italic">&quot;{item.quote}&quot;</p>
                                    <div className="flex items-center gap-4 relative z-10">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-neon/20 ring-offset-2"
                                        />
                                        <div>
                                            <h4 className="font-bold text-black uppercase text-sm sm:text-base">{item.name}</h4>
                                            <p className="text-xs sm:text-sm text-gray-500">{item.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Indicators */}
                    <div className="flex justify-center mt-8 gap-2">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToIndex(i)}
                                className={`h-2 rounded-full transition-all duration-500 ${i === activeIndex
                                    ? "bg-black w-8"
                                    : "bg-gray-300 hover:bg-gray-400 w-2"
                                    }`}
                                aria-label={`Go to testimonial ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
