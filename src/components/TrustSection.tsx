import { motion } from 'motion/react';
import { Zap, Smartphone, Search, Cpu, ShieldCheck, Star } from 'lucide-react';

const logos = [
  { name: 'TechFlow', seed: 'tech' },
  { name: 'Solaris', seed: 'solar' },
  { name: 'LawGroup', seed: 'law' },
  { name: 'BuildIt', seed: 'build' },
  { name: 'HealthAI', seed: 'health' },
  { name: 'EcoSmart', seed: 'eco' },
];

export default function TrustSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center justify-center gap-1 mb-4"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-brand-blue text-brand-blue" />
            ))}
          </motion.div>
          <p className="text-slate-400 text-[10px] sm:text-sm font-bold uppercase tracking-[0.3em]">Trusted by 100+ Industry Leaders</p>
        </div>

        <div className="relative overflow-hidden">
          {/* Logo Marquee */}
          <div className="flex whitespace-nowrap animate-marquee mb-16 sm:mb-20">
            {[...logos, ...logos].map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.4 }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer mx-12"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded bg-white/10 flex items-center justify-center">
                  <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold tracking-tighter text-white">{logo.name}</span>
              </motion.div>
            ))}
          </div>

          {/* Gradient Masks for Marquee */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-brand-navy to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-brand-navy to-transparent z-10 pointer-events-none" />

          {/* Key Indicators */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-8 sm:gap-12 pt-12 sm:pt-16 border-t border-white/5">
            {[
              { icon: Zap, label: '99.9% Uptime', sub: 'Enterprise Grade' },
              { icon: ShieldCheck, label: 'ISO Certified', sub: 'Security First' },
              { icon: Search, label: 'SEO Dominance', sub: 'Rank #1 Guaranteed' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-4 w-full sm:w-auto justify-center sm:justify-start"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-brand-blue" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-none mb-1">{item.label}</p>
                  <p className="text-slate-500 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">{item.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
