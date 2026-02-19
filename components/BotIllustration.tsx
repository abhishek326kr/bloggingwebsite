
"use client";

import { motion } from "framer-motion";

export default function BotIllustration() {
    return (
        <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center perspective-1000">

            {/* Dynamic Background Pulse */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-blue-500/20 rounded-full blur-[80px]" />

            {/* Floating Container for the Bot */}
            <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full flex items-center justify-center"
            >

                {/* Orbiting Elements (Rings) */}
                <svg className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite] opacity-30 pointer-events-none" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="#00FFFF" strokeWidth="0.2" fill="none" strokeDasharray="4 4" />
                </svg>

                {/* THE CUTE 3D WHITE BOT */}
                <svg
                    viewBox="0 0 400 400"
                    className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] z-10 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        {/* Glossy White Body Gradient */}
                        <linearGradient id="whiteBody" x1="20%" y1="0%" x2="80%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="50%" stopColor="#f0f0f0" />
                            <stop offset="100%" stopColor="#d0d0d0" />
                        </linearGradient>

                        {/* Dark Screen Gradient */}
                        <linearGradient id="faceScreen" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#222" />
                            <stop offset="100%" stopColor="#000" />
                        </linearGradient>

                        {/* Neon Cyan Gradient */}
                        <linearGradient id="neonCyan" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#00FFFF" />
                            <stop offset="100%" stopColor="#00CCFF" />
                        </linearGradient>

                        {/* Glow Filter */}
                        <filter id="eyeGlow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Centered Bot Group */}
                    <g transform="translate(200, 200)">

                        {/* --- BODY --- */}
                        {/* Main Body Shape */}
                        <path
                            d="M-50 60 C-50 60, -60 120, -40 160 C-20 190, 20 190, 40 160 C 60 120, 50 60, 50 60 Z"
                            fill="url(#whiteBody)"
                        />

                        {/* Chest Core */}
                        <circle cx="0" cy="110" r="22" fill="#3366FF" opacity="0.2" />
                        <circle cx="0" cy="110" r="15" fill="#00FFFF" filter="url(#eyeGlow)" />
                        <circle cx="0" cy="110" r="8" fill="#fff" opacity="0.8" />


                        {/* --- ARMS --- */}
                        {/* Left Arm (Down) */}
                        <path
                            d="M-45 80 Q-70 110 -60 160"
                            stroke="url(#whiteBody)"
                            strokeWidth="25"
                            strokeLinecap="round"
                            fill="none"
                        />
                        <path
                            d="M-45 80 Q-70 110 -60 160"
                            stroke="#3366FF"
                            strokeWidth="25"
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray="10 200"
                            opacity="0.3"
                        />

                        {/* Right Arm (Waving Animation) */}
                        <motion.g
                            animate={{ rotate: [0, 20, 0, 20, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                            style={{ originX: "45px", originY: "80px" }}
                        >
                            <path
                                d="M45 80 Q70 110 90 60"
                                stroke="url(#whiteBody)"
                                strokeWidth="25"
                                strokeLinecap="round"
                                fill="none"
                            />
                            {/* Blue Ring Detail on Arm */}
                            <path
                                d="M50 90 Q60 100 65 95"
                                stroke="#3366FF"
                                strokeWidth="26"
                                strokeLinecap="butt"
                                fill="none"
                                strokeDasharray="5 100"
                                opacity="0.8"
                            />
                        </motion.g>


                        {/* --- HEAD --- */}
                        {/* Neck */}
                        <rect x="-20" y="40" width="40" height="20" fill="#3366FF" rx="5" />

                        {/* Main Head Shape (Rounded) */}
                        <rect x="-80" y="-80" width="160" height="130" rx="50" ry="50" fill="url(#whiteBody)" />

                        {/* Highlight/Reflection on Head Top */}
                        <ellipse cx="0" cy="-60" rx="50" ry="20" fill="#fff" opacity="0.3" />

                        {/* Headphones / Ears */}
                        <path d="M-80 -20 L-90 -20 Q-95 -20 -95 -5 C-95 10 -90 10 -80 10" stroke="#3366FF" strokeWidth="8" fill="none" strokeLinecap="round" />
                        <path d="M80 -20 L90 -20 Q95 -20 95 -5 C95 10 90 10 80 10" stroke="#3366FF" strokeWidth="8" fill="none" strokeLinecap="round" />
                        {/* Glowing Ear Lights */}
                        <rect x="-85" y="-15" width="4" height="20" fill="#00FFFF" filter="url(#eyeGlow)" />
                        <rect x="81" y="-15" width="4" height="20" fill="#00FFFF" filter="url(#eyeGlow)" />


                        {/* Face Screen (Black Glass) */}
                        <rect x="-60" y="-55" width="120" height="90" rx="35" ry="35" fill="url(#faceScreen)" stroke="#111" strokeWidth="2" />

                        {/* Eyes (Glowing Cyan Circles) */}
                        <g filter="url(#eyeGlow)">
                            <motion.circle
                                cx="-25" cy="-20" r="14"
                                fill="#00FFFF"
                                animate={{ scaleY: [1, 0.1, 1] }}
                                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                            />
                            <motion.circle
                                cx="25" cy="-20" r="14"
                                fill="#00FFFF"
                                animate={{ scaleY: [1, 0.1, 1] }}
                                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                            />
                        </g>

                        {/* Smile (Cyan Curve) */}
                        <path d="M-10 15 Q0 25 10 15" stroke="#00FFFF" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#eyeGlow)" />

                    </g>

                </svg>

                {/* Floating Data Cards (Glassmorphism) - Kept and re-positioned */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-1/4 left-0 p-3 rounded-xl bg-black/60 backdrop-blur-md border border-neon-green/30 shadow-[0_0_20px_rgba(57,255,20,0.15)] flex items-center gap-3 z-20"
                >
                    <div className="w-2 h-2 rounded-full bg-neon-green animate-ping" />
                    <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider">Bot Status</div>
                        <div className="text-sm font-bold text-white font-mono">Running</div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-1/4 right-0 p-3 rounded-xl bg-black/60 backdrop-blur-md border border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.15)] flex items-center gap-3 z-20"
                >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                        AI
                    </div>
                    <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider">Accuarcy</div>
                        <div className="text-sm font-bold text-white">99.9%</div>
                    </div>
                </motion.div>

            </motion.div>
        </div>
    );
}
