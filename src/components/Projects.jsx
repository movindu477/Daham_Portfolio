import { motion } from 'framer-motion'

const projects = [
    {
        id: 1,
        tag: 'Financial Analysis',
        title: 'Company Financial Health Dashboard',
        desc: 'A comprehensive financial analysis of a publicly listed company — covering ratio analysis, trend forecasting, and investment recommendations.',
        stack: ['Excel', 'Financial Modeling', 'Ratio Analysis'],
        color: 'from-cyan-500/20 to-sky-500/10',
        border: 'border-cyan-400/20',
        tagColor: 'bg-cyan-400/15 text-cyan-300',
    },
    {
        id: 2,
        tag: 'Business Economics',
        title: 'Market Entry Strategy Report',
        desc: 'A detailed feasibility study and market entry strategy for a new product in an emerging economy, incorporating SWOT and PESTLE frameworks.',
        stack: ['SWOT', 'PESTLE', 'Market Research'],
        color: 'from-sky-500/20 to-blue-500/10',
        border: 'border-sky-400/20',
        tagColor: 'bg-sky-400/15 text-sky-300',
    },
    {
        id: 3,
        tag: 'Accounting',
        title: 'Budget & Variance Analysis',
        desc: 'Prepared a full-cycle budget plan for a mid-size enterprise, along with monthly variance analysis reports to identify cost overruns.',
        stack: ['Budgeting', 'Variance Analysis', 'Management Accounting'],
        color: 'from-teal-500/20 to-cyan-500/10',
        border: 'border-teal-400/20',
        tagColor: 'bg-teal-400/15 text-teal-300',
    },
    {
        id: 4,
        tag: 'Research',
        title: 'Impact of Inflation on Consumer Behaviour',
        desc: 'An economic research paper analyzing how inflationary pressures shift consumer spending patterns across different income groups.',
        stack: ['Econometrics', 'Data Analysis', 'Research Writing'],
        color: 'from-blue-500/20 to-indigo-500/10',
        border: 'border-blue-400/20',
        tagColor: 'bg-blue-400/15 text-blue-300',
    },
]

export default function Projects() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            }
        }
    }

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    }

    return (
        <section id="work" className="relative py-24 lg:py-32 bg-[#020c14] overflow-hidden">
            {/* BG accents */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-8 h-px bg-cyan-400" />
                        <span className="text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">Portfolio</span>
                        <span className="w-8 h-px bg-cyan-400" />
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-white">
                        My <span className="text-cyan-400">Work</span>
                    </h2>
                    <p className="text-slate-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
                        A selection of academic projects, research, and analytical work spanning finance, economics, and business strategy.
                    </p>
                </motion.div>

                {/* Project cards grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className={`group relative p-6 lg:p-8 rounded-2xl bg-gradient-to-br ${project.color} border ${project.border} transition-all duration-300 cursor-pointer overflow-hidden shadow-lg hover:shadow-cyan-500/10`}
                        >
                            {/* Hover glow */}
                            <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

                            {/* Tag */}
                            <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${project.tagColor} mb-4`}>
                                {project.tag}
                            </span>

                            {/* Title */}
                            <h3 className="text-white font-black text-xl mb-3 leading-tight group-hover:text-cyan-100 transition-colors">
                                {project.title}
                            </h3>

                            {/* Desc */}
                            <p className="text-slate-400 text-sm leading-relaxed mb-5">
                                {project.desc}
                            </p>

                            {/* Stack pills */}
                            <div className="flex flex-wrap gap-2">
                                {project.stack.map((s) => (
                                    <span
                                        key={s}
                                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>

                            {/* Arrow icon */}
                            <div className="absolute top-6 right-6 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-slate-400 group-hover:border-cyan-400/50 group-hover:text-cyan-400 transition-all duration-300">
                                <svg className="w-4 h-4 -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    )
}
