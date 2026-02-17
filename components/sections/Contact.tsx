"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, CheckCircle } from "lucide-react";

export default function Contact() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [focusedField, setFocusedField] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <section id="contact-form" className="py-16 md:py-24 bg-white relative overflow-hidden">
            {/* Background gradient orb */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-gradient-to-br from-neon/10 via-amber-100/10 to-transparent rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">

                    {/* Text & Info */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold text-black uppercase mb-4 sm:mb-8 text-center lg:text-left"
                        >
                            GET IN <span className="text-neon">TOUCH</span>
                        </motion.h2>
                        <p className="text-gray-600 text-sm sm:text-lg mb-8 sm:mb-12 leading-relaxed text-center lg:text-left">
                            Have questions? Ready to start your transformation? Drop us a line or visit us in person.
                        </p>

                        <div className="space-y-5 sm:space-y-8">
                            {[
                                { icon: MapPin, title: "Visit Us", info: "123 Remake Street, Muscle City, MC 90210" },
                                { icon: Phone, title: "Call Us", info: "(555) 123-4567" },
                                { icon: Mail, title: "Email Us", info: "info@remakefitness.com" },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-black flex items-center justify-center flex-shrink-0 group-hover:bg-neon transition-colors duration-300">
                                        <item.icon className="text-neon w-4 h-4 sm:w-5 sm:h-5 group-hover:text-black transition-colors duration-300" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-base sm:text-xl uppercase mb-0.5 sm:mb-1">{item.title}</h4>
                                        <p className="text-gray-600 text-sm sm:text-base">{item.info}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-neon/20 via-amber-200/10 to-transparent rounded-[2rem] sm:rounded-[3rem] blur-xl transform rotate-3 animate-gradient-shift" style={{ backgroundSize: '200% 200%' }} />
                        <form onSubmit={handleSubmit} className="relative bg-black p-6 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-2xl space-y-4 sm:space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2 relative">
                                    <label className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${focusedField === 'firstName' ? 'text-neon' : 'text-gray-400'}`}>
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        onFocus={() => setFocusedField('firstName')}
                                        onBlur={() => setFocusedField(null)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-neon focus:bg-white/10 transition-all placeholder-gray-600"
                                        placeholder="John"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${focusedField === 'lastName' ? 'text-neon' : 'text-gray-400'}`}>
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        onFocus={() => setFocusedField('lastName')}
                                        onBlur={() => setFocusedField(null)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-neon focus:bg-white/10 transition-all placeholder-gray-600"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${focusedField === 'email' ? 'text-neon' : 'text-gray-400'}`}>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    onFocus={() => setFocusedField('email')}
                                    onBlur={() => setFocusedField(null)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-neon focus:bg-white/10 transition-all placeholder-gray-600"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${focusedField === 'message' ? 'text-neon' : 'text-gray-400'}`}>
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    onFocus={() => setFocusedField('message')}
                                    onBlur={() => setFocusedField(null)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-neon focus:bg-white/10 transition-all placeholder-gray-600 resize-none"
                                    placeholder="Tell us about your goals..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitted}
                                className={`w-full py-3.5 sm:py-4 font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 group transition-all duration-300 active:scale-[0.97] text-sm sm:text-base ${isSubmitted
                                    ? "bg-green-500 text-white"
                                    : "bg-neon text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                                    }`}
                            >
                                {isSubmitted ? (
                                    <>
                                        <CheckCircle className="w-5 h-5" /> Message Sent!
                                    </>
                                ) : (
                                    <>
                                        Send Message <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
