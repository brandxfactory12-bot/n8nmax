import { motion } from 'motion/react';
import { Step } from '../types';
import { Target, Code2, Rocket, TrendingUp, Clock } from 'lucide-react';

const steps: Step[] = [
  {
    number: '01',
    title: 'Strategic Blueprint',
    description: 'We deep-dive into your operational bottlenecks to architect a custom AI roadmap that eliminates manual labor.'
  },
  {
    number: '02',
    title: 'Precision Engineering',
    description: 'Our engineers build your high-performance digital engine, integrating custom n8n workflows and elite web design.'
  },
  {
    number: '03',
    title: 'System Deployment',
    description: 'We launch your automated asset with rigorous testing, ensuring every lead is captured and every workflow is flawless.'
  },
  {
    number: '04',
    title: 'Exponential Scaling',
    description: 'Continuous optimization and AI training to ensure your business stays ahead of the curve as technology evolves.'
  }
];

const IconMap = [Target, Code2, Rocket, TrendingUp];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-brand-blue font-bold tracking-[0.4em] uppercase text-[10px] mb-8"
            >
              <div className="w-8 h-[1px] bg-brand-blue" />
              The Methodology
            </motion.div>
            
            <h3 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] sm:leading-[0.9] mb-6 sm:mb-8">
              FROM CHAOS TO <br />
              <span className="text-gradient uppercase">Precision</span>
            </h3>
            
            <p className="text-base sm:text-xl mb-10 sm:mb-12 leading-relaxed font-light max-w-lg">
              We've engineered a battle-tested process that delivers <span className="text-white font-medium">enterprise-grade automation</span> to local leaders in record time.
            </p>
            
            <div className="inline-flex items-center gap-4 p-5 sm:p-6 glass-card rounded-2xl sm:rounded-3xl border-brand-blue/20">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-brand-blue/10 rounded-xl sm:rounded-2xl flex items-center justify-center">
                <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-brand-blue" />
              </div>
              <div>
                <p className="text-white font-bold text-base sm:text-lg leading-none mb-1">Rapid Deployment</p>
                <p className="text-slate-500 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">14-21 Days to Full Automation</p>
              </div>
            </div>

            {/* Decorative Background Element */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-blue/10 blur-[100px] rounded-full -z-10" />
          </div>

          <div className="space-y-12 sm:space-y-16 relative">
            {/* Timeline Line */}
            <div className="absolute left-[27px] sm:left-[31px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-brand-blue via-brand-cyan to-transparent hidden sm:block opacity-20" />

            {steps.map((step, index) => {
              const Icon = IconMap[index];
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="flex gap-6 sm:gap-10 relative z-10 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-brand-navy border border-white/10 flex items-center justify-center text-brand-blue font-black text-lg sm:text-xl shadow-2xl group-hover:border-brand-blue/50 transition-colors duration-500">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="pt-1 sm:pt-2">
                    <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
                      <span className="text-[8px] sm:text-[10px] font-black text-brand-blue uppercase tracking-[0.3em]">{step.number}</span>
                      <div className="h-[1px] w-6 sm:w-8 bg-white/10" />
                      <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{step.title}</h4>
                    </div>
                    <p className="text-slate-400 leading-relaxed max-w-md text-xs sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
