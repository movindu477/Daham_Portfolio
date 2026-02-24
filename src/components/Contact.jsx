import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [sent, setSent] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Construct the mailto link
        const mailtoLink = `mailto:dahamsilva84@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`

        // Open the email client
        window.location.href = mailtoLink

        setSent(true)
        setIsSubmitting(false)
        setTimeout(() => setSent(false), 4000)
        setForm({ name: '', email: '', subject: '', message: '' })
    }

    const contacts = [
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            label: 'Email',
            value: 'dahamsilva84@gmail.com',
            href: 'mailto:dahamsilva84@gmail.com',
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            label: 'LinkedIn',
            value: 'Daham Silva',
            href: 'https://lk.linkedin.com/in/daham-silva-68716b358',
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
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
        <section id="contact" className="relative py-24 lg:py-32 bg-[#020c14] overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-cyan-400/50 to-transparent opacity-30" />
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[120px]" />
                <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-sky-600/10 blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="w-10 h-px bg-cyan-400/50" />
                        <span className="text-cyan-400 text-xs font-black tracking-[0.3em] uppercase">Connect</span>
                        <span className="w-10 h-px bg-cyan-400/50" />
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                        Let&apos;s Build Something <span className="text-cyan-400">Great</span>
                    </h2>
                    <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        I&apos;m currently looking for new opportunities in Accounting & Finance.
                        If you have a question or just want to say hi, my inbox is always open!
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
                    {/* Left Side: Contact Info */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="lg:col-span-5 space-y-10"
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
                            <p className="text-slate-400 leading-relaxed mb-8">
                                Feel free to reach out through any of these channels. I typically respond within 24 hours.
                            </p>

                            <div className="space-y-4">
                                {contacts.map((c, idx) => (
                                    <motion.a
                                        key={c.label}
                                        variants={itemVariants}
                                        href={c.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-300 group"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all duration-300 shadow-inner">
                                            {c.icon}
                                        </div>
                                        <div>
                                            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{c.label}</p>
                                            <p className="text-white font-semibold">{c.value}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        <motion.div variants={itemVariants}>
                            <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-6">Socials</p>
                            <div className="flex gap-4">
                                {[
                                    {
                                        label: 'LinkedIn',
                                        icon: (
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                            </svg>
                                        ),
                                        href: 'https://lk.linkedin.com/in/daham-silva-68716b358'
                                    }
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 hover:scale-110 transition-all duration-300 shadow-lg"
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-7"
                    >
                        <form onSubmit={handleSubmit} className="p-8 lg:p-10 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm relative">
                            {/* Form Decoration */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/10 blur-[60px] rounded-full pointer-events-none" />

                            <div className="grid sm:grid-cols-2 gap-6 mb-6">
                                <div className="space-y-2">
                                    <label className="text-slate-300 text-xs font-bold uppercase tracking-widest ml-1">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Daham Silva"
                                        className="w-full h-14 px-5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 focus:bg-cyan-400/5 transition-all outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-slate-300 text-xs font-bold uppercase tracking-widest ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="dahamsilva84@gmail.com"
                                        className="w-full h-14 px-5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 focus:bg-cyan-400/5 transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 mb-6">
                                <label className="text-slate-300 text-xs font-bold uppercase tracking-widest ml-1">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="Collaboration Inquiry"
                                    className="w-full h-14 px-5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 focus:bg-cyan-400/5 transition-all outline-none"
                                />
                            </div>

                            <div className="space-y-2 mb-8">
                                <label className="text-slate-300 text-xs font-bold uppercase tracking-widest ml-1">Message</label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Tell me about your project..."
                                    className="w-full p-5 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 focus:bg-cyan-400/5 transition-all outline-none resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-500 relative overflow-hidden group ${sent
                                    ? 'bg-green-500 text-white shadow-green-500/20'
                                    : 'bg-cyan-400 text-black hover:bg-cyan-300 shadow-xl shadow-cyan-400/10 hover:shadow-cyan-400/20 hover:-translate-y-1'
                                    }`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                                {isSubmitting ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-5 h-5 border-3 border-black/20 border-t-black rounded-full animate-spin" />
                                        Sending...
                                    </div>
                                ) : sent ? (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Sent Successfully
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
