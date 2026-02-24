export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="relative bg-[#020c14] border-t border-white/5 py-8">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.2em]">
                    © {year} Daham Silva <span className="text-white/20 mx-2">|</span> All Rights Reserved
                </p>
                <div className="flex items-center gap-6">
                    <a href="mailto:dahamsilva84@gmail.com" className="text-slate-500 hover:text-cyan-400 text-[10px] font-black uppercase tracking-widest transition-colors">
                        Email
                    </a>
                    <a href="https://lk.linkedin.com/in/daham-silva-68716b358" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 text-[10px] font-black uppercase tracking-widest transition-colors">
                        LinkedIn
                    </a>
                </div>
            </div>
        </footer>
    )
}
