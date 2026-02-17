"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "What are your opening hours?",
        answer: "We are open 24/7 for members with keycard access. Staffed hours are from 6:00 AM to 10:00 PM on weekdays and 8:00 AM to 8:00 PM on weekends.",
    },
    {
        question: "Do you offer a free trial?",
        answer: "Yes! We offer a complimentary 3-day pass for local residents. You can sign up on our website or visit the front desk.",
    },
    {
        question: "Can I freeze my membership?",
        answer: "Absolutely. You can freeze your membership for up to 3 months per year for medical or travel reasons with a small administrative fee.",
    },
    {
        question: "Are personal trainers included?",
        answer: "Our 'Elite' membership includes 2 personal training sessions per month. For other tiers, personal training packages can be purchased separately.",
    },
    {
        question: "Is there a cancellation fee?",
        answer: "We have flexible month-to-month plans with no cancellation fee if you give 30 days notice. 12-month contracts have an early termination fee.",
    },
];

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
                <div className="text-center mb-8 sm:mb-16">
                    <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold text-black uppercase mb-4">
                        FAQ <span className="text-neon">QUESTIONS</span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="border border-gray-200 rounded-2xl overflow-hidden group hover:border-black transition-colors duration-300"
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-4 sm:p-6 text-left bg-white hover:bg-gray-50 transition-colors active:bg-gray-100"
                            >
                                <span className="text-sm sm:text-lg font-bold text-black uppercase pr-4 sm:pr-8 group-hover:text-neon transition-colors duration-300">{faq.question}</span>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${activeIndex === index ? "bg-black" : "bg-gray-100 group-hover:bg-black"}`}>
                                    {activeIndex === index ? (
                                        <Minus className="w-4 h-4 text-neon" />
                                    ) : (
                                        <Plus className="w-4 h-4 text-black group-hover:text-white transition-colors duration-300" />
                                    )}
                                </div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="p-4 sm:p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 text-sm sm:text-base">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Free Pass CTA */}
                <div className="mt-12 sm:mt-20 bg-black rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold text-white uppercase mb-4 sm:mb-6">
                            Ready to Start?
                        </h3>
                        <p className="text-gray-400 mb-6 sm:mb-8 max-w-xl mx-auto text-sm sm:text-base">
                            Don&apos;t just take our word for it. Experience the difference yourself with a free day pass.
                        </p>
                        <button className="px-8 sm:px-10 py-3.5 sm:py-4 bg-neon text-black font-bold uppercase rounded-full hover:bg-white transition-colors transform hover:scale-105 duration-300 active:scale-95 text-sm sm:text-base">
                            Get Free Pass
                        </button>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-neon/20 blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />
                </div>
            </div>
        </section>
    );
}
