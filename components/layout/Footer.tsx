import Link from "next/link";
import { Twitter, Instagram, Facebook, ArrowUp, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="bg-black text-white py-12 md:py-24 pb-28 md:pb-24 border-t border-gray-900 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[600px] h-[150px] sm:h-[300px] bg-neon/5 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div className="mb-10 sm:mb-20 text-center">
                    <h2 className="text-[20vw] sm:text-[15vw] leading-[0.8] font-heading font-bold select-none text-transparent bg-clip-text bg-gradient-to-b from-white/15 via-white/5 to-transparent">
                        REMAKE
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-16 relative z-10">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="text-xl sm:text-3xl font-heading font-bold tracking-tighter text-white block mb-4 sm:mb-6">
                            REMAKE <span className="text-neon">FITNESS</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Forging bodies and minds since 2010. The premier destination for serious fitness enthusiasts.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-3 mt-6">
                            {[
                                { icon: Instagram, label: "Instagram" },
                                { icon: Twitter, label: "Twitter" },
                                { icon: Facebook, label: "Facebook" },
                                { icon: Youtube, label: "YouTube" },
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-neon hover:text-black hover:border-neon hover:scale-110 hover:shadow-[0_0_15px_rgba(255,200,21,0.3)] transition-all duration-300"
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-heading font-bold uppercase mb-4 sm:mb-6 tracking-[0.1em] text-sm sm:text-lg">Quick Links</h4>
                        <ul className="space-y-2 sm:space-y-4 text-gray-400 text-xs sm:text-sm font-medium">
                            {[
                                { label: "Features", href: "#features" },
                                { label: "Pricing", href: "#pricing" },
                                { label: "Trainers", href: "#trainers" },
                                { label: "Schedule", href: "#schedule" },
                            ].map((link, i) => (
                                <li key={i}>
                                    <Link href={link.href} className="hover:text-neon transition-colors duration-300 block hover:translate-x-1 transform">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-heading font-bold uppercase mb-4 sm:mb-6 tracking-[0.1em] text-sm sm:text-lg">Contact</h4>
                        <ul className="space-y-2 sm:space-y-4 text-gray-400 text-xs sm:text-sm font-medium">
                            <li className="flex items-start">123 Remake Street,<br />Muscle City, MC 90210</li>
                            <li>(555) 123-4567</li>
                            <li><a href="mailto:info@remakefitness.com" className="hover:text-neon transition-colors">info@remakefitness.com</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-heading font-bold uppercase mb-4 sm:mb-6 tracking-[0.1em] text-sm sm:text-lg">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe for tips and updates.</p>
                        <div className="flex relative group">
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="bg-white/5 border border-white/10 rounded-xl text-white px-4 py-3 w-full focus:outline-none focus:border-neon text-sm placeholder-gray-600 transition-all"
                            />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-neon text-black text-xs font-bold uppercase rounded-lg hover:bg-white transition-colors duration-300">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p className="tracking-wide">© 2026 Remake Fitness. All rights reserved.</p>
                    <div className="flex space-x-6 mt-6 md:mt-0 items-center">
                        <a href="#" className="hover:text-neon transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-neon transition-colors">Terms of Service</a>

                        <a href="#home" className="ml-4 p-3 bg-white/5 hover:bg-neon hover:text-black rounded-full transition-all duration-300 group border border-white/10 hover:border-neon" aria-label="Back to top">
                            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
