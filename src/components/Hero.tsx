import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play, Sparkles, Zap, Shield, MousePointer2 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsDesktop(window.innerWidth > 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-24 pb-20 lg:pt-32 lg:pb-20 overflow-hidden bg-grid">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-indigo/10 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-navy/50" />
      </div>

      {/* Side Rail Text */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <p className="rail-text">ESTABLISHED 2024 • PREMIUM DIGITAL SOLUTIONS</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        <motion.div
          className="lg:col-span-7 text-center lg:text-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card border-white/10 text-brand-blue text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-8"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            The Future of Local Business
          </motion.div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold leading-[1.1] sm:leading-[0.9] mb-6 sm:mb-8 tracking-tighter">
            WE BUILD <br className="hidden sm:block" />
            <span className="text-gradient">AI ASSETS</span> <br className="hidden sm:block" />
            NOT JUST SITES.
          </h1>
          
          <p className="text-base sm:text-xl md:text-2xl text-slate-400 mb-10 sm:mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            N8NMAX transforms traditional service businesses into <span className="text-white font-medium">automated powerhouses</span>. We combine elite design with custom AI workflows to 10x your efficiency.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact" 
              className="w-full sm:w-auto group px-10 py-5 bg-gradient-brand text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
            >
              Get Free Strategy Call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              href="#portfolio" 
              className="w-full sm:w-auto px-10 py-5 glass-card hover:bg-white/10 border border-white/10 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
            >
              <Play className="w-4 h-4 fill-current text-brand-cyan" />
              View Case Studies
            </motion.a>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap items-center justify-center lg:justify-start gap-8 sm:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-blue" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-sm">Lightning Fast</p>
                <p className="text-slate-500 text-xs">99+ PageSpeed Score</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-indigo/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-brand-indigo" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-sm">Enterprise Security</p>
                <p className="text-slate-500 text-xs">Bank-grade encryption</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-5 relative mt-16 lg:mt-0 px-4 sm:px-0 max-w-lg mx-auto lg:max-w-none">
          <motion.div
            style={{ y: isDesktop ? y1 : 0 }}
            className="relative z-20"
          >
            <div className="glass-card rounded-[2rem] lg:rounded-[2.5rem] p-2 sm:p-4 shadow-2xl border-white/10 group">
              <div className="relative overflow-hidden rounded-[1.5rem] lg:rounded-[2rem]">
                <img 
                  src="https://n8niostorageaccount.blob.core.windows.net/n8nio-strapi-blobs-prod/assets/Agent_chat_818315ae64.webp" 
                  alt="AI Agent Chat Interface" 
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Interactive Cursor Mockup */}
              <motion.div 
                animate={{ 
                  x: [0, 40, -20, 0],
                  y: [0, -30, 20, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 pointer-events-none z-30"
              >
                <MousePointer2 className="w-4 h-4 sm:w-6 sm:h-6 text-white drop-shadow-lg fill-brand-blue" />
                <div className="ml-2 sm:ml-4 mt-1 sm:mt-2 px-2 sm:px-3 py-0.5 sm:py-1 bg-brand-blue text-white text-[8px] sm:text-[10px] font-bold rounded-full shadow-lg whitespace-nowrap">
                  AI AUTOMATING...
                </div>
              </motion.div>
            </div>

            {/* Floating Cards - Hidden on very small screens, adjusted for mobile */}
            <motion.div 
              style={{ y: isDesktop ? y2 : 0 }}
              className="absolute -top-6 -right-4 sm:-top-12 sm:-right-8 glass-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-2xl border-brand-blue/30 z-30 backdrop-blur-3xl scale-75 sm:scale-100 origin-bottom-right"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-1 sm:mb-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-widest">Live Performance</p>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white tracking-tighter">+284%</p>
              <p className="text-[8px] sm:text-[10px] text-emerald-400 font-medium mt-0.5 sm:mt-1">ROI INCREASE</p>
            </motion.div>

            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -left-4 sm:-bottom-10 sm:-left-12 glass-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-2xl border-brand-cyan/30 z-30 backdrop-blur-3xl scale-75 sm:scale-100 origin-top-left"
            >
              <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1 sm:mb-2">Workflows Active</p>
              <div className="flex items-end gap-1 sm:gap-2">
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tighter">1,240</p>
                <p className="text-[10px] sm:text-xs text-brand-cyan mb-0.5 sm:mb-1">tasks/mo</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Background Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-10 hidden sm:block" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-full -z-10 hidden sm:block" />
        </div>
      </div>
    </section>
  );
}
