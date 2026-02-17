"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Home, Zap, DollarSign, Users, Mail } from "lucide-react";

// Navigation items
const navItems = [
    { name: "Home", icon: Home, href: "#home" },
    { name: "Features", icon: Zap, href: "#features" },
    { name: "Pricing", icon: DollarSign, href: "#pricing" },
    { name: "Trainers", icon: Users, href: "#trainers" },
    { name: "Contact", icon: Mail, href: "#contact-form" },
];

export default function BottomNav() {
    const [active, setActive] = useState(0);



    // Scroll Spy Logic
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 3; // Offset to trigger slightly before center

            // Find the section that is currently active
            // We iterate backwards to find the last section that we have scrolled past
            for (let i = navItems.length - 1; i >= 0; i--) {
                const item = navItems[i];
                // Strip the '#' to get ID
                const id = item.href.substring(1);
                const element = document.getElementById(id);

                if (element) {
                    const { offsetTop } = element;
                    // If we have scrolled past this section's top
                    if (scrollPosition >= offsetTop) {
                        setActive(i);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Call once on mount to set initial state
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [setActive]);

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] md:hidden w-[90%] max-w-[400px]">
            {/* Glass Dock Container */}
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-full h-16 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-between px-6">

                {navItems.map((item, index) => {
                    const isActive = active === index;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={index}
                            href={item.href}
                            onClick={() => setActive(index)}
                            className="relative flex flex-col items-center justify-center w-10 h-10"
                        >
                            {/* Active Glow/Indicator Background */}
                            {isActive && (
                                <motion.div
                                    layoutId="dock-active"
                                    className="absolute inset-0 bg-neon/20 rounded-full blur-md"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}

                            {/* Icon */}
                            <motion.div
                                animate={{
                                    scale: isActive ? 1.2 : 1,
                                    y: isActive ? -2 : 0
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className={`relative z-10 p-2 rounded-full transition-colors duration-300 ${isActive ? 'text-neon' : 'text-gray-400 hover:text-gray-200'}`}
                            >
                                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                            </motion.div>

                            {/* Active Dot */}
                            {isActive && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -bottom-1 w-1 h-1 bg-neon rounded-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
