import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, Target, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/5 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-3 text-brand-blue font-bold tracking-[0.4em] uppercase text-[10px] mb-8"
            >
              <div className="w-8 h-[1px] bg-brand-blue" />
              The Agency
              <div className="w-8 h-[1px] bg-brand-blue" />
            </motion.div>
            
            <h3 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-[1.1] sm:leading-[0.9] mb-8 sm:mb-12">
              WE ARE THE <br />
              <span className="text-gradient uppercase">Architects</span> <br />
              OF AUTOMATION.
            </h3>
            
            <p className="text-base sm:text-xl md:text-2xl mb-12 sm:mb-16 leading-relaxed font-light max-w-3xl mx-auto">
              N8NMAX was founded on a single principle: <span className="text-white font-medium">Local businesses deserve elite technology.</span> We bridge the gap between complex AI and practical business growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mb-16 sm:mb-20">
              {[
                { icon: Zap, title: 'Speed', desc: 'Lightning-fast delivery.' },
                { icon: Target, title: 'Precision', desc: 'Data-driven strategies.' },
                { icon: Users, title: 'Partnership', desc: 'We grow with you.' },
                { icon: Award, title: 'Quality', desc: 'No-compromise code.' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 sm:p-8 glass-card rounded-2xl sm:rounded-3xl border-white/5 hover:border-brand-blue/30 transition-all duration-500">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-3 sm:mb-4">
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-brand-blue" />
                  </div>
                  <p className="text-white font-bold text-sm mb-1 sm:mb-2">{item.title}</p>
                  <p className="text-slate-500 text-[10px] sm:text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-12 border-t border-white/5">
              <div className="flex flex-col items-center md:items-end">
                <span className="text-2xl font-bold text-white tracking-tight">Bhavani Shankar</span>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Founder & Lead Architect</span>
              </div>
              <div className="hidden md:block w-px h-12 bg-white/10" />
              <div className="flex items-center gap-2 grayscale opacity-30">
                <Zap className="w-6 h-6 text-white" />
                <span className="font-display font-bold text-white tracking-tighter text-xl italic">N8NMAX</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
