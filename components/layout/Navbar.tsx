"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navItems = ["Home", "Features", "Pricing", "Trainers"];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("Home");

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const isScrolled = latest > 50;
        if (isScrolled !== scrolled) setScrolled(isScrolled);

        // Scroll spy - determine active section
        const sections = navItems.map(item => ({
            name: item,
            element: document.getElementById(item.toLowerCase())
        })).filter(s => s.element);

        for (let i = sections.length - 1; i >= 0; i--) {
            const el = sections[i].element;
            if (el && el.offsetTop <= latest + 200) {
                setActiveSection(sections[i].name);
                break;
            }
        }
    });

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out hidden md:block ${scrolled ? "bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-[90rem] mx-auto px-4 md:px-8 flex items-center justify-between">
                <Link href="/" className="text-2xl md:text-3xl font-heading font-bold tracking-widest text-black uppercase relative z-50 group">
                    REMAKE<span className="text-neon transition-colors duration-300 group-hover:text-amber-400">FITNESS</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-12">
                    {navItems.map((item) => (
                        <Link key={item} href={`#${item.toLowerCase()}`} className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors relative group ${activeSection === item ? "text-black" : "text-gray-500 hover:text-black"
                            }`}>
                            {item}
                            <span className={`absolute -bottom-2 left-0 h-[2px] bg-neon transition-all duration-300 ${activeSection === item ? "w-full" : "w-0 group-hover:w-full"
                                }`} />
                        </Link>
                    ))}
                    <Link href="#contact-form" className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full hover:bg-neon hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,200,21,0.4)] hover:-translate-y-1">
                        Contact
                    </Link>
                </div>

                {/* Mobile Menu Replaced by BottomNav */}
            </div>
        </motion.nav>
    );
}
