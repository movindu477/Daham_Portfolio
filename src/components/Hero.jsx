import { motion } from 'framer-motion'
import meImage from '../assets/images/me.png'

const fields = [
    { num: '01', label: 'Accounting' },
    { num: '02', label: 'Finance' },
    { num: '03', label: 'Business Econ' },
    { num: '04', label: 'Market Analysis' },
    { num: '05', label: 'Financial Modeling' },
]

export default function Hero() {
    return (
        <section
            id="home"
            className="relative w-full h-screen min-h-[600px] max-h-[1080px] overflow-hidden bg-[#020c14] flex flex-col"
        >

            {/* ══════════════════════════════════════
          LAYER 0 — Background
      ══════════════════════════════════════ */}
            <div className="absolute inset-0 z-0 pointer-events-none">

                {/* Dot grid */}
                <div
                    className="absolute inset-0 opacity-[0.055]"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #38bdf8 1px, transparent 1px)',
                        backgroundSize: '36px 36px',
                    }}
                />

                {/* Sea-blue radial glow — "sun" effect behind person */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute rounded-full
                     left-1/2 -translate-x-1/2
                     top-[38%] md:top-[46%] -translate-y-1/2
                     w-[320px] h-[320px]
                     sm:w-[420px] sm:h-[420px]
                     md:w-[600px] md:h-[600px]
                     lg:w-[820px] lg:h-[820px]"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(6,182,212,0.55) 0%, rgba(14,165,233,0.28) 35%, rgba(2,132,199,0.09) 62%, transparent 78%)',
                    }}
                />

                {/* Outer halo */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.2 }}
                    transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                    className="absolute rounded-full
                     left-1/2 -translate-x-1/2
                     top-[38%] md:top-[46%] -translate-y-1/2
                     w-[520px] h-[520px]
                     sm:w-[700px] sm:h-[700px]
                     md:w-[960px] md:h-[960px]
                     lg:w-[1200px] lg:h-[1200px]"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(34,211,238,0.18) 0%, transparent 70%)',
                    }}
                />

                {/* Dark edge vignette */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(ellipse 90% 90% at 50% 48%, transparent 22%, #020c14 100%)',
                    }}
                />
            </div>

            {/* ══════════════════════════════════════
          LAYER 1 — Heading text (BEHIND image)
      ══════════════════════════════════════ */}
            <div
                className="absolute inset-0 z-10 pointer-events-none
                   flex flex-col justify-start
                   px-5 sm:px-8 lg:px-16
                   pt-[88px] sm:pt-[100px] lg:pt-[110px]
                   max-w-[1400px] mx-auto w-full"
            >
                {/* Small intro label */}
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.6 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-white/60 font-semibold tracking-wide select-none mb-1
                     text-sm sm:text-base md:text-lg lg:text-xl"
                >
                    Hi I&apos;m
                </motion.p>

                {/* Big name — massive, behind person */}
                <motion.h1
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                    className="font-black leading-[0.88] tracking-tighter text-white uppercase select-none
                     text-[2.6rem]
                     sm:text-[4rem]
                     md:text-[5.5rem]
                     lg:text-[7.5rem]
                     xl:text-[9rem]"
                >
                    DAHAM<br />
                    <span className="text-cyan-400">SILVA</span>
                </motion.h1>

                {/* Slogan — "Accounting & Finance" as secondary line */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-3 sm:mt-4 select-none"
                >
                    <p
                        className="font-extrabold uppercase tracking-widest text-white/80
                       text-sm sm:text-base md:text-lg lg:text-xl"
                    >
                        Accounting &amp; Finance
                    </p>
                    <p
                        className="font-bold tracking-[0.22em] uppercase text-cyan-400/70 mt-1
                       text-[9px] sm:text-[10px] md:text-xs"
                    >
                        Business &amp; Economics Enthusiast
                    </p>
                </motion.div>
            </div>

            {/* ══════════════════════════════════════
          LAYER 2 — Person image (IN FRONT of text)
      ══════════════════════════════════════ */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                className="absolute inset-0 z-20 flex items-end justify-center pointer-events-none pb-[14vh] sm:pb-[10vh] md:pb-0"
            >
                <img
                    src={meImage}
                    alt="Daham Silva"
                    className="w-auto select-none object-cover object-top
                     h-[58vh]
                     sm:h-[68vh]
                     md:h-[78vh]
                     lg:h-[86vh]"
                    style={{
                        maskImage: 'linear-gradient(to top, transparent 0%, black 20%)',
                        WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 20%)',
                    }}
                />
            </motion.div>

            {/* ══════════════════════════════════════
          LAYER 3 — Bottom UI (IN FRONT of everything)
      ══════════════════════════════════════ */}
            <div
                className="absolute bottom-0 left-0 right-0 z-30
                   max-w-[1400px] mx-auto w-full
                   px-5 sm:px-8 lg:px-16"
            >
                {/* Description + CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-5 sm:pb-7">

                    <motion.p
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 0.55 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="text-white/55 text-xs sm:text-sm leading-relaxed max-w-[260px] sm:max-w-[300px] lg:max-w-xs"
                    >
                        Portfolio of Daham — Passionate about financial analysis,
                        business economics, and data-driven strategy.
                    </motion.p>

                    {/* CTA Pill */}
                    <motion.a
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        href="#contact"
                        className="inline-flex items-center gap-2.5 shrink-0
                       bg-white/90 hover:bg-white text-[#020c14]
                       font-bold rounded-full
                       transition-all duration-300 hover:-translate-y-0.5
                       shadow-lg shadow-black/40 group
                       text-xs sm:text-sm
                       px-4 py-3 sm:px-5 sm:py-3.5"
                    >
                        <span>Get In Touch</span>
                        <span
                            className="rounded-full bg-cyan-500 flex items-center justify-center shrink-0
                         group-hover:bg-cyan-400 transition-colors
                         w-7 h-7 sm:w-8 sm:h-8"
                        >
                            <svg
                                className="text-white -rotate-45 w-3.5 h-3.5 sm:w-4 sm:h-4"
                                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </span>
                    </motion.a>
                </div>

                {/* Fields strip */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="border-t border-white/[0.12] py-3.5 sm:py-5
                        grid grid-cols-3 sm:grid-cols-5 gap-y-3 gap-x-2 sm:gap-0
                        sm:flex sm:items-center sm:justify-between"
                >
                    {fields.map((f, i) => (
                        <motion.div
                            key={f.num}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 1.3 + (i * 0.1) }}
                            className="flex items-center gap-1.5 sm:gap-2 cursor-default group"
                        >
                            <span className="font-black text-cyan-400 italic leading-none text-[9px] sm:text-[10px]">
                                /{f.num}
                            </span>
                            <span className="text-white/50 font-semibold group-hover:text-white transition-colors tracking-wide
                                text-[10px] sm:text-xs">
                                {f.label}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

        </section>
    )
}
