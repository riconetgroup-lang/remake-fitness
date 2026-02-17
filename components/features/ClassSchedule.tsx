"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User, ArrowRight, Flame } from "lucide-react";

const schedule = {
    Monday: [
        { time: "06:00 AM", class: "Morning HIIT", trainer: "Alex Cooper", duration: "45 min", intensity: "high", spots: 3 },
        { time: "09:00 AM", class: "Power Yoga", trainer: "Julie Marie", duration: "60 min", intensity: "medium", spots: 8 },
        { time: "05:00 PM", class: "CrossFit", trainer: "Saket Sharma", duration: "60 min", intensity: "high", spots: 2 },
        { time: "07:00 PM", class: "Boxing", trainer: "Mike Tyson", duration: "60 min", intensity: "high", spots: 5 },
    ],
    Tuesday: [
        { time: "06:00 AM", class: "Cardio Blast", trainer: "Rachel Joe", duration: "45 min", intensity: "high", spots: 6 },
        { time: "08:00 AM", class: "Pilates", trainer: "Julie Marie", duration: "60 min", intensity: "low", spots: 12 },
        { time: "06:00 PM", class: "Strength Training", trainer: "Saket Sharma", duration: "75 min", intensity: "high", spots: 4 },
    ],
    Wednesday: [
        { time: "06:00 AM", class: "Morning HIIT", trainer: "Alex Cooper", duration: "45 min", intensity: "high", spots: 7 },
        { time: "05:00 PM", class: "Zumba", trainer: "Jessica Pearson", duration: "60 min", intensity: "medium", spots: 15 },
        { time: "07:00 PM", class: "MMA", trainer: "Mike Tyson", duration: "90 min", intensity: "high", spots: 3 },
    ],
    Thursday: [
        { time: "07:00 AM", class: "Spin Class", trainer: "Rachel Joe", duration: "45 min", intensity: "medium", spots: 10 },
        { time: "06:00 PM", class: "Body Pump", trainer: "Alex Cooper", duration: "60 min", intensity: "medium", spots: 8 },
    ],
    Friday: [
        { time: "06:00 AM", class: "Functional Training", trainer: "Saket Sharma", duration: "60 min", intensity: "high", spots: 5 },
        { time: "05:00 PM", class: "Yoga Flow", trainer: "Julie Marie", duration: "60 min", intensity: "low", spots: 20 },
    ],
    Saturday: [
        { time: "08:00 AM", class: "Weekend Warrior", trainer: "Team", duration: "90 min", intensity: "high", spots: 6 },
        { time: "10:00 AM", class: "Open Gym", trainer: "Staff", duration: "120 min", intensity: "low", spots: 30 },
    ],
    Sunday: [
        { time: "09:00 AM", class: "Recovery Session", trainer: "Physio Team", duration: "60 min", intensity: "low", spots: 15 },
    ],
};

const days = Object.keys(schedule);

const getIntensityConfig = (intensity: string) => {
    switch (intensity) {
        case "high": return { bars: 3, color: "bg-red-500", label: "High" };
        case "medium": return { bars: 2, color: "bg-neon", label: "Medium" };
        case "low": return { bars: 1, color: "bg-green-400", label: "Low" };
        default: return { bars: 1, color: "bg-gray-400", label: "Low" };
    }
};

export default function ClassSchedule() {
    const [activeDay, setActiveDay] = useState("Monday");

    return (
        <section id="schedule" className="py-16 md:py-24 bg-black text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[200px] sm:w-[500px] h-[200px] sm:h-[500px] bg-neon/5 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="text-center mb-8 sm:mb-16">
                    <h2 className="text-3xl sm:text-5xl md:text-8xl font-heading font-bold text-white uppercase mb-4 sm:mb-6 tracking-tighter">
                        CLASS <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-amber-400">SCHEDULE</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-lg md:text-xl">
                        Find your fit. Join our high-energy classes.
                    </p>
                </div>

                {/* Day Tabs — horizontal scroll on mobile */}
                <div className="mb-8 sm:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0">
                    <div className="flex overflow-x-auto gap-2 sm:gap-4 pb-2 sm:pb-0 sm:flex-wrap sm:justify-center scrollbar-hide">
                        {days.map((day) => (
                            <button
                                key={day}
                                onClick={() => setActiveDay(day)}
                                className={`relative flex-shrink-0 px-4 py-2 sm:px-6 sm:py-3 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 border active:scale-95 ${activeDay === day
                                    ? "bg-neon border-neon text-black shadow-[0_0_20px_rgba(255,200,21,0.4)]"
                                    : "bg-transparent border-white/20 text-gray-400"
                                    }`}
                            >
                                {/* Show short names on very small screens, M T W T F S S with first 3 letters on small+ */}
                                <span className="sm:hidden">{day.slice(0, 3)}</span>
                                <span className="hidden sm:inline">{day}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Schedule List */}
                <div className="max-w-5xl mx-auto min-h-[300px] sm:min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeDay}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid gap-3 sm:gap-4"
                        >
                            {schedule[activeDay as keyof typeof schedule].map((session, index) => {
                                const intensity = getIntensityConfig(session.intensity);
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="group bg-white/5 backdrop-blur-sm p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-[2rem] flex flex-col md:flex-row items-start md:items-center justify-between border border-white/10 hover:border-neon/50 transition-all duration-300 active:bg-white/10"
                                    >
                                        <div className="flex flex-col md:flex-row md:items-center gap-2 sm:gap-4 md:gap-12 w-full md:w-auto">
                                            {/* Time + Class Name Row on mobile */}
                                            <div className="flex items-center justify-between md:justify-start gap-3 w-full md:w-auto">
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4 text-neon flex-shrink-0" />
                                                    <span className="text-base sm:text-xl md:text-2xl font-heading font-bold text-white whitespace-nowrap">{session.time}</span>
                                                </div>
                                                {/* Intensity — inline on mobile */}
                                                <div className="flex items-center gap-1 md:hidden" title={`${intensity.label} intensity`}>
                                                    {[...Array(3)].map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={`w-1 rounded-full ${i < intensity.bars ? intensity.color : "bg-white/10"} ${i < intensity.bars ? "h-2.5" : "h-1.5"}`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex-grow">
                                                <div className="flex items-center gap-2 sm:gap-3 mb-0.5 sm:mb-1">
                                                    <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white uppercase group-hover:text-neon transition-colors truncate">
                                                        {session.class}
                                                    </h4>
                                                    {/* Intensity — hidden on mobile, shown on md+ */}
                                                    <div className="hidden md:flex items-center gap-1" title={`${intensity.label} intensity`}>
                                                        {[...Array(3)].map((_, i) => (
                                                            <div
                                                                key={i}
                                                                className={`w-1 rounded-full ${i < intensity.bars ? intensity.color : "bg-white/10"} ${i < intensity.bars ? "h-3" : "h-2"}`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400 flex-wrap">
                                                    <span className="flex items-center gap-1"><User className="w-3 h-3 sm:w-4 sm:h-4" /> {session.trainer}</span>
                                                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                                                    <span>{session.duration}</span>
                                                    {session.spots <= 5 && (
                                                        <>
                                                            <span className="w-1 h-1 rounded-full bg-gray-600" />
                                                            <span className="text-red-400 flex items-center gap-1 text-[10px] sm:text-xs font-bold">
                                                                <Flame className="w-3 h-3" /> {session.spots} spots left
                                                            </span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <button className="mt-3 sm:mt-4 md:mt-0 w-full md:w-auto px-6 sm:px-8 py-2.5 sm:py-3 border border-white/30 rounded-full text-xs sm:text-sm font-bold uppercase hover:bg-neon hover:border-neon hover:text-black transition-all flex items-center justify-center gap-2 active:scale-95">
                                            Book <span className="hidden sm:inline">Now</span> <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
