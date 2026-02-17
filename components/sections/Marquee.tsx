"use client";

import { motion } from "framer-motion";

export default function Marquee() {
    return (
        <div className="relative flex overflow-hidden bg-neon py-3 sm:py-4 border-y border-dark">
            <div className="flex whitespace-nowrap">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                    className="flex whitespace-nowrap"
                >
                    {[...Array(4)].map((_, i) => (
                        <span key={i} className="text-2xl sm:text-4xl md:text-6xl font-heading font-bold text-dark uppercase mx-4 sm:mx-8 tracking-tighter">
                            TRAIN • RECOVER • REPEAT • EVOLVE • DOMINATE •
                        </span>
                    ))}
                </motion.div>
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                    className="flex whitespace-nowrap"
                >
                    {[...Array(4)].map((_, i) => (
                        <span key={i} className="text-2xl sm:text-4xl md:text-6xl font-heading font-bold text-dark uppercase mx-4 sm:mx-8 tracking-tighter">
                            TRAIN • RECOVER • REPEAT • EVOLVE • DOMINATE •
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
