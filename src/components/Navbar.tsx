import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Rocket, Zap, Shield, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`relative flex items-center justify-between px-4 sm:px-8 py-4 rounded-3xl transition-all duration-500 ${scrolled ? 'glass-card shadow-2xl' : 'bg-transparent'}`}>
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-brand rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-blue/20 group-hover:scale-110 transition-transform duration-500">
              <Rocket className="text-white w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-white leading-none">N8N<span className="text-brand-blue">MAX</span></span>
              <span className="text-[6px] sm:text-[8px] font-black tracking-[0.4em] text-slate-500 uppercase mt-1">Digital Agency</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Systems Live</span>
            </div>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-brand-blue transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              className="px-8 py-3 bg-gradient-brand text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-brand-blue/20"
            >
              Initiate Project
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden w-12 h-12 glass-card rounded-xl flex items-center justify-center text-white" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 z-[110] bg-brand-navy/95 backdrop-blur-3xl p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-12">
              <a href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-brand rounded-xl flex items-center justify-center">
                  <Rocket className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-black tracking-tighter text-white">N8N<span className="text-brand-blue">MAX</span></span>
              </a>
              <button 
                className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-white" 
                onClick={() => setIsOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name} 
                  href={link.href} 
                  className="text-4xl font-bold text-white flex items-center justify-between group"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                  <Zap className="w-8 h-8 text-brand-blue opacity-50 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </div>

            <div className="mt-auto">
              <div className="h-[1px] bg-white/5 mb-8" />
              <motion.a 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href="#contact" 
                className="w-full py-6 bg-gradient-brand text-center text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-brand-blue/20"
                onClick={() => setIsOpen(false)}
              >
                Initiate Project
              </motion.a>
              <div className="mt-8 flex justify-center gap-6">
                <Sparkles className="w-5 h-5 text-brand-blue animate-pulse" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">All Systems Operational</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
