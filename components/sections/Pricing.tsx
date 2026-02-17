"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

const plans = [
    {
        name: "Basic",
        priceMonthly: "49",
        priceYearly: "39",
        period: "/mo",
        features: ["Gym Access", "Locker Room", "Free WiFi", "Open 24/7"],
        highlight: false,
    },
    {
        name: "Pro",
        priceMonthly: "89",
        priceYearly: "69",
        period: "/mo",
        features: ["All Basic Features", "Group Classes", "Sauna Access", "1 Guest Pass/mo", "Nutrition Guide"],
        highlight: true,
    },
    {
        name: "Elite",
        priceMonthly: "149",
        priceYearly: "119",
        period: "/mo",
        features: ["All Pro Features", "Unlimited Guest Access", "Personal Training (2x)", "Private Locker", "Merch Discount"],
        highlight: false,
    },
];

export default function Pricing() {
    const [activePlan, setActivePlan] = useState("Pro");
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
            <div className="absolute top-20 left-0 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-neon/5 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="text-center mb-8 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-7xl font-heading font-bold text-black uppercase mb-3">
                        Membership <span className="text-neon">Plans</span>
                    </h2>
                    <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-lg mb-6 sm:mb-8">
                        Invest in yourself. Choose the tier that fits your ambition.
                    </p>

                    {/* Monthly/Yearly Toggle */}
                    <div className="flex items-center justify-center gap-3 sm:gap-4">
                        <span className={`text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors ${!isYearly ? "text-black" : "text-gray-400"}`}>Monthly</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="relative w-12 sm:w-14 h-7 sm:h-8 bg-black rounded-full p-1 transition-colors flex-shrink-0"
                        >
                            <motion.div
                                className="w-5 sm:w-6 h-5 sm:h-6 bg-neon rounded-full"
                                animate={{ x: isYearly ? 18 : 0 }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        </button>
                        <span className={`text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${isYearly ? "text-black" : "text-gray-400"}`}>
                            Yearly
                            <span className="text-[9px] sm:text-[10px] bg-neon text-black px-1.5 sm:px-2 py-0.5 rounded-full font-bold whitespace-nowrap">SAVE 20%</span>
                        </span>
                    </div>
                </div>

                {/* Mobile Plan Switcher */}
                <div className="flex md:hidden justify-center mb-6">
                    <div className="flex bg-white p-1 rounded-full border border-gray-200 shadow-sm relative">
                        {plans.map((plan) => (
                            <button
                                key={plan.name}
                                onClick={() => setActivePlan(plan.name)}
                                className={`relative z-10 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${activePlan === plan.name
                                    ? (plan.name === "Pro" ? "text-[#FFD700]" : "text-white")
                                    : (plan.name === "Pro" ? "text-yellow-600" : "text-gray-500")
                                    }`}
                            >
                                {plan.name}
                                {activePlan === plan.name && (
                                    <motion.div
                                        layoutId="activePlanTab"
                                        className="absolute inset-0 bg-black rounded-full -z-10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:py-12 md:px-4"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            visible: { transition: { staggerChildren: 0.2 } }
                        }}
                    >
                        {plans.map((plan, index) => {
                            const price = isYearly ? plan.priceYearly : plan.priceMonthly;
                            return (
                                <motion.div
                                    key={index}
                                    variants={{
                                        hidden: { opacity: 0, y: 50 },
                                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                                    }}
                                    className={`relative flex-col h-full w-full p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border transition-all duration-300 group ${activePlan === plan.name ? "flex" : "hidden md:flex"
                                        } ${plan.highlight
                                            ? "bg-black text-white border-black scale-100 md:scale-105 shadow-2xl z-10"
                                            : "bg-white text-black border-gray-200 hover:border-black hover:shadow-xl"
                                        }`}
                                >
                                    {plan.highlight && (
                                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-neon text-black text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full animate-pulse-glow flex items-center gap-1">
                                            <Sparkles className="w-3 h-3" />
                                            Most Popular
                                        </div>
                                    )}

                                    <h3 className="text-xl sm:text-2xl font-bold uppercase mb-2 tracking-wide">{plan.name}</h3>
                                    <div className="flex items-baseline mb-5 sm:mb-6">
                                        <motion.span
                                            key={price}
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-4xl sm:text-5xl font-heading font-bold"
                                        >
                                            ${price}
                                        </motion.span>
                                        <span className={`ml-2 text-base sm:text-lg ${plan.highlight ? "text-gray-400" : "text-gray-500"}`}>/month</span>
                                    </div>
                                    <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center">
                                                <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${plan.highlight ? "bg-white/10" : "bg-black/5"}`}>
                                                    <Check className={`w-3 h-3 sm:w-4 sm:h-4 ${plan.highlight ? "text-neon" : "text-black"}`} />
                                                </div>
                                                <span className={`text-xs sm:text-sm font-medium ${plan.highlight ? "text-gray-300" : "text-gray-600"}`}>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="#contact" className={`block mt-auto text-center w-full py-3.5 sm:py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 active:scale-95 ${plan.highlight
                                        ? "bg-neon text-black"
                                        : "bg-black text-white"
                                        }`}>
                                        Choose Plan
                                    </Link>

                                    {plan.highlight && (
                                        <div className="absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] gradient-border pointer-events-none" />
                                    )}
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
