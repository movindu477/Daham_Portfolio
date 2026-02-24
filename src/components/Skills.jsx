import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const skills = [
    { num: '01', name: 'Financial & Business Fundamentals', pct: 88, desc: 'Accounting, Finance & Economics' },
    { num: '02', name: 'Analytical Thinking', pct: 85, desc: 'Data interpretation & problem solving' },
    { num: '03', name: 'Leadership & Team Collaboration', pct: 82, desc: 'Sports & academic team leadership' },
    { num: '04', name: 'Communication Skills', pct: 90, desc: 'Written & verbal proficiency' },
    { num: '05', name: 'Time Management', pct: 87, desc: 'Balancing academics & activities' },
    { num: '06', name: 'Discipline & Professional Responsibility', pct: 92, desc: 'Consistent performance & ethics' },
]

const RADIUS = 44
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function CircleRing({ pct, animated, index }) {
    const offset = CIRCUMFERENCE * (1 - pct / 100)
    const gradId = `cg-${index}`

    return (
        <div className="relative w-[120px] h-[120px]">

            {/* Outer glow ring */}
            <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ boxShadow: '0 0 32px rgba(34,211,238,0.25)' }}
            />

            <svg
                width="120" height="120"
                viewBox="0 0 120 120"
                className="-rotate-90"
            >
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="1" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
                    </linearGradient>
                </defs>

                {/* Outer decorative ring */}
                <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                {/* Background track */}
                <circle
                    cx="60" cy="60" r={RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="8"
                    strokeDasharray="4 4"
                />

                {/* Progress arc */}
                <circle
                    cx="60" cy="60" r={RADIUS}
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={animated ? offset : CIRCUMFERENCE}
                    style={{
                        transition: `stroke-dashoffset 1.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 120}ms`,
                        filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.8))',
                    }}
                />
            </svg>

            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                    className="text-white font-black leading-none"
                    style={{ fontSize: '1.6rem' }}
                >
                    {animated ? `${pct}` : '0'}
                </span>
                <span className="text-cyan-400 font-bold text-xs leading-none mt-0.5">%</span>
            </div>
        </div>
    )
}

export default function Skills() {
    const [animated, setAnimated] = useState(false)
    const sectionRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
            { threshold: 0.15 }
        )
        if (sectionRef.current) observer.observe(sectionRef.current)
        return () => observer.disconnect()
    }, [])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            }
        }
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    }

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="relative bg-[#030d18] overflow-hidden py-24 lg:py-32"
        >

            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #38bdf8 1px, transparent 1px)',
                        backgroundSize: '36px 36px',
                    }}
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-cyan-500/[0.04] blur-3xl" />
            </div>

            <div className="relative max-w-[1400px] mx-auto px-6 lg:px-16">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
                >
                    <div>
                        <span className="text-cyan-400/70 text-xs font-mono tracking-wider">{'{ 02 Skills }'}</span>
                        <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 leading-tight">
                            Core <span className="text-cyan-400">Competencies</span>
                        </h2>
                    </div>
                    <p className="text-slate-500 text-sm max-w-xs leading-relaxed lg:text-right">
                        Academic excellence and leadership built through commerce studies
                        and competitive sports experience.
                    </p>
                </motion.div>

                {/* Skills grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]"
                >
                    {skills.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            variants={itemVariants}
                            className="group relative flex flex-col items-center text-center
                         bg-[#030d18] hover:bg-[#061a28]
                         p-6 lg:p-10 transition-colors duration-500"
                        >
                            {/* Hover top border accent */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-px bg-cyan-400 group-hover:w-full transition-all duration-500 pointer-events-none" />

                            {/* Number badge */}
                            <span className="absolute top-4 right-5 text-[10px] font-black text-white/10 group-hover:text-cyan-400/30 tracking-widest transition-colors duration-500 select-none">
                                {skill.num}
                            </span>

                            {/* Circle ring */}
                            <CircleRing pct={skill.pct} animated={animated} index={i} />

                            {/* Skill name */}
                            <h3 className="text-white font-bold text-sm leading-snug mt-6 mb-2 group-hover:text-cyan-50 transition-colors duration-300 max-w-[160px]">
                                {skill.name}
                            </h3>

                            {/* Sub desc */}
                            <p className="text-slate-600 text-xs leading-relaxed group-hover:text-slate-500 transition-colors duration-300">
                                {skill.desc}
                            </p>

                            {/* Bottom fill bar */}
                            <div className="mt-5 w-full h-px bg-transparent group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-cyan-400/20 group-hover:to-transparent transition-all duration-500" />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Section bottom separator */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        </section>
    )
}
