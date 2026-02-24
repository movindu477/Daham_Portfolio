import { motion } from 'framer-motion'
import meImage from '../assets/images/me2.png'
import cvFile from '../assets/images/DAHAM SILVA.pdf'

const tags = [
    { label: 'Accounting & Finance', primary: true },
    { label: 'Business Studies', primary: false },
    { label: 'Economics', primary: false },
]

const stats = [
    { value: 'A/L', label: 'Commerce Stream' },
    { value: '3+', label: 'Years Leadership' },
    { value: '10+', label: 'Achievements' },
]

export default function About() {
    return (
        <section id="about" className="relative bg-[#020c14] overflow-hidden">

            {/* Subtle top separator line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

            {/* BG accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />

            <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row min-h-[85vh]">

                {/* ── LEFT: Image panel ── */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative lg:w-[46%] min-h-[50vh] lg:min-h-full overflow-hidden"
                >

                    {/* Dark overlay for blend effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#020c14] z-10 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020c14] via-transparent to-transparent z-10 pointer-events-none lg:hidden" />

                    {/* Image */}
                    <img
                        src={meImage}
                        alt="Daham Silva"
                        className="w-full h-full object-cover object-top select-none"
                        style={{ minHeight: '500px' }}
                    />

                    {/* Cyan corner accent */}
                    <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-cyan-400/60 z-20 pointer-events-none" />
                    <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-cyan-400/30 z-20 pointer-events-none hidden lg:block" />
                </motion.div>

                {/* ── RIGHT: Content panel ── */}
                <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:pl-20 xl:pl-28 lg:pr-16 xl:pr-20 py-16 lg:py-20">

                    {/* Section label */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 mb-6"
                    >
                        <span className="text-cyan-400/70 text-xs font-mono">{'{ 01 About }'}</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.1] tracking-tight mb-6 max-w-xl"
                    >
                        Motivated to build a career in{' '}
                        <span className="text-cyan-400">Accounting</span>{' '}
                        &amp; Finance.
                    </motion.h2>

                    {/* Bio paragraph */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg mb-8"
                    >
                        Motivated Accounting, Business Studies, and Economics student
                        with a strong academic foundation in financial concepts,
                        analytical thinking, and discipline developed through
                        competitive sports leadership. Demonstrates excellent teamwork,
                        time management, and performance under pressure. Passionate
                        about pursuing a career in Accounting and Finance while
                        contributing positively to organizational growth and professional
                        environments.
                    </motion.p>

                    {/* Tag pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap gap-3 mb-10"
                    >
                        {tags.map((tag) => (
                            <span
                                key={tag.label}
                                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${tag.primary
                                    ? 'bg-cyan-400 text-[#020c14]'
                                    : 'bg-white/[0.06] border border-white/15 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300'
                                    }`}
                            >
                                {tag.label}
                            </span>
                        ))}
                    </motion.div>

                    {/* Download CV Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="mb-12"
                    >
                        <a
                            href={cvFile}
                            download="Daham_Silva_CV.pdf"
                            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border-2 border-cyan-400 text-cyan-400 font-bold text-sm hover:bg-cyan-400 hover:text-[#020c14] transition-all duration-300 group shadow-lg shadow-cyan-500/10 hover:shadow-cyan-400/30"
                        >
                            <svg
                                className="w-4 h-4 transition-transform group-hover:translate-y-0.5"
                                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download CV
                        </a>
                    </motion.div>

                    {/* Stats row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex items-center gap-0 border-t border-white/10 pt-8"
                    >
                        {stats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`flex-1 flex flex-col gap-1 ${i > 0 ? 'border-l border-white/10 pl-6' : 'pr-6'}`}
                            >
                                <span className="text-3xl sm:text-4xl font-black text-white">{stat.value}</span>
                                <span className="text-slate-500 text-xs font-medium tracking-wide">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </div>

            {/* Bottom separator */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        </section>
    )
}
