"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const bmiCategories = [
    { label: "Underweight", range: "< 18.5", color: "from-blue-400 to-cyan-400", textColor: "text-cyan-500" },
    { label: "Normal", range: "18.5 - 24.9", color: "from-green-400 to-emerald-400", textColor: "text-green-500" },
    { label: "Overweight", range: "25 - 29.9", color: "from-yellow-400 to-orange-400", textColor: "text-orange-500" },
    { label: "Obese", range: "30+", color: "from-red-400 to-rose-500", textColor: "text-red-500" },
];

export default function BMICalculator() {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState<number | null>(null);
    const [category, setCategory] = useState("");
    const [error, setError] = useState("");

    const calculateBMI = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const h = parseFloat(height);
        const w = parseFloat(weight);

        if (!height || !weight || isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
            setError("Please enter valid positive numbers.");
            setBmi(null);
            setCategory("");
            return;
        }

        const heightInMeters = h / 100;
        const bmiValue = w / (heightInMeters * heightInMeters);
        setBmi(parseFloat(bmiValue.toFixed(1)));

        if (bmiValue < 18.5) setCategory("Underweight");
        else if (bmiValue < 24.9) setCategory("Normal");
        else if (bmiValue < 29.9) setCategory("Overweight");
        else setCategory("Obese");
    };

    const getCategoryColor = () => {
        const cat = bmiCategories.find(c => c.label === category);
        return cat?.textColor || "text-neon";
    };

    const getCategoryGradient = () => {
        const cat = bmiCategories.find(c => c.label === category);
        return cat?.color || "from-neon to-amber-400";
    };

    return (
        <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-neon/5 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold text-black uppercase mb-4 sm:mb-6 text-center lg:text-left">
                            CALCULATE <br /> YOUR <span className="text-neon">BMI</span>
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-lg mb-6 sm:mb-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
                            Understanding your Body Mass Index is the first step towards your fitness goals.
                        </p>

                        <form onSubmit={calculateBMI} className="space-y-4 sm:space-y-6 max-w-md mx-auto lg:mx-0">
                            <div className="grid grid-cols-2 gap-4 sm:gap-6">
                                <div>
                                    <label className="block text-xs sm:text-sm font-bold text-black uppercase mb-1.5 sm:mb-2">Height (cm)</label>
                                    <input
                                        type="number"
                                        value={height}
                                        onChange={(e) => setHeight(e.target.value)}
                                        className="w-full bg-white border-2 border-gray-200 px-3 sm:px-4 py-3 sm:py-3.5 rounded-xl focus:outline-none focus:border-black transition-colors font-medium text-sm sm:text-base"
                                        placeholder="180"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs sm:text-sm font-bold text-black uppercase mb-1.5 sm:mb-2">Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={weight}
                                        onChange={(e) => setWeight(e.target.value)}
                                        className="w-full bg-white border-2 border-gray-200 px-3 sm:px-4 py-3 sm:py-3.5 rounded-xl focus:outline-none focus:border-black transition-colors font-medium text-sm sm:text-base"
                                        placeholder="75"
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3.5 sm:py-4 bg-black text-white font-heading font-bold uppercase tracking-wider rounded-full hover:bg-gray-800 transition-all duration-300 active:scale-[0.97] shimmer-btn text-sm sm:text-base"
                            >
                                Calculate Now
                            </button>
                            {error && (
                                <p className="text-red-500 text-xs sm:text-sm font-bold mt-2">{error}</p>
                            )}
                        </form>

                        {bmi !== null && (
                            <motion.div
                                role="status"
                                aria-live="polite"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className="mt-6 sm:mt-8 p-4 sm:p-6 bg-white rounded-2xl border border-gray-100 shadow-lg max-w-md mx-auto lg:mx-0"
                            >
                                <div className="flex items-center gap-4 sm:gap-6 mb-3 sm:mb-4">
                                    <div className="text-center">
                                        <motion.span
                                            key={bmi}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className={`text-3xl sm:text-4xl font-bold block ${getCategoryColor()}`}
                                        >
                                            {bmi}
                                        </motion.span>
                                        <span className="text-gray-400 text-[9px] sm:text-[10px] uppercase font-bold tracking-wider">BMI</span>
                                    </div>
                                    <div className="h-10 w-px bg-gray-200" />
                                    <div>
                                        <span className="text-gray-400 text-[9px] sm:text-[10px] uppercase font-bold tracking-wider block mb-0.5">Category</span>
                                        <motion.span
                                            key={category}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`text-lg sm:text-xl font-bold ${getCategoryColor()}`}
                                        >
                                            {category}
                                        </motion.span>
                                    </div>
                                </div>

                                {/* Category reference bar */}
                                <div className="flex gap-1 mt-2 sm:mt-3">
                                    {bmiCategories.map((cat, i) => (
                                        <div key={i} className={`flex-1 h-1.5 rounded-full bg-gradient-to-r ${cat.color} ${category === cat.label ? "opacity-100 h-2" : "opacity-30"} transition-all duration-300`} />
                                    ))}
                                </div>
                                <div className="flex justify-between mt-1">
                                    {bmiCategories.map((cat, i) => (
                                        <span key={i} className={`text-[8px] sm:text-[9px] font-bold uppercase tracking-wider ${category === cat.label ? getCategoryColor() : "text-gray-300"} transition-colors`}>
                                            {cat.label}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[600px] rounded-[3rem] overflow-hidden hidden lg:block"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Fitness Calculation"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
                            <div className="text-white">
                                <h3 className="text-3xl font-heading font-bold uppercase mb-2">Data Driven Results</h3>
                                <p className="text-gray-200">We use science to build your perfect program.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
