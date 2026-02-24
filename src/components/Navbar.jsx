import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-[#020c14]/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl shadow-black/20'
                    : 'bg-transparent py-5'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">

                    {/* Logo */}
                    <a href="#home" className={`group flex items-center gap-2 transition-opacity duration-300 ${menuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                        <div className="w-10 h-10 rounded-xl bg-cyan-400 flex items-center justify-center text-[#020c14] font-black text-xl shadow-lg shadow-cyan-400/20 group-hover:scale-110 transition-transform duration-300">
                            D
                        </div>
                        <span className="text-xl font-black tracking-tighter text-white">
                            SILVA<span className="text-cyan-400">.</span>
                        </span>
                    </a>

                    {/* Desktop Nav Links */}
                    <ul className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    className="text-slate-400 hover:text-white text-[13px] font-bold uppercase tracking-widest transition-all duration-300 relative group"
                                >
                                    {link.label}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full rounded-full" />
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTA */}
                    <a
                        href="#contact"
                        className={`hidden md:inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-cyan-400 hover:text-[#020c14] hover:border-cyan-400 transition-all duration-300 group shadow-lg ${menuOpen ? 'md:opacity-0 pointer-events-none' : 'opacity-100'}`}
                    >
                        Let&apos;s Connect
                    </a>

                    {/* Hamburger */}
                    <button
                        id="hamburger-btn"
                        className="md:hidden flex flex-col justify-center items-end w-10 h-10 gap-1.5 z-50 relative group"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block h-0.5 rounded-full transition-all duration-300 origin-center ${menuOpen ? 'w-8 rotate-45 translate-y-2 bg-cyan-400' : 'w-8 bg-white'}`} />
                        <span className={`block h-0.5 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 w-0 bg-cyan-400' : 'w-5 bg-white'}`} />
                        <span className={`block h-0.5 rounded-full transition-all duration-300 origin-center ${menuOpen ? 'w-8 -rotate-45 -translate-y-2 bg-cyan-400' : 'w-6 bg-white'}`} />
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <div className="fixed inset-0 z-40 md:hidden">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                            onClick={() => setMenuOpen(false)}
                        />
                        {/* Drawer content */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute inset-0 bg-[#020c14] flex flex-col p-10 pt-32"
                        >
                            <nav className="flex flex-col gap-8">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.label}
                                        href={link.href}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => setMenuOpen(false)}
                                        className="text-5xl font-black text-white hover:text-cyan-400 transition-colors uppercase tracking-tighter"
                                    >
                                        {link.label}
                                    </motion.a>
                                ))}
                            </nav>

                            <div className="mt-auto">
                                <motion.a
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    href="#contact"
                                    onClick={() => setMenuOpen(false)}
                                    className="block w-full py-6 rounded-2xl bg-cyan-400 text-[#020c14] font-black text-center uppercase tracking-widest text-base shadow-xl shadow-cyan-400/20"
                                >
                                    Get In Touch
                                </motion.a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
