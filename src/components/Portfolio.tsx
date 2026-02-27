import { motion } from 'motion/react';
import { CaseStudy } from '../types';
import { ExternalLink, TrendingUp, ArrowUpRight, BarChart2, Target } from 'lucide-react';

const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Elite HVAC Automation',
    category: 'AI Workflow & Web',
    metrics: [
      { label: 'Booking Rate', value: '+156%' },
      { label: 'Manual Tasks', value: '-80%' }
    ]
  },
  {
    id: '2',
    title: 'Solar Pro CRM Sync',
    category: 'Business Intelligence',
    metrics: [
      { label: 'Lead Velocity', value: '4.2x' },
      { label: 'Revenue Growth', value: '+45%' }
    ]
  },
  {
    id: '3',
    title: 'Modern Law Firm AI',
    category: 'Intelligent Funnels',
    metrics: [
      { label: 'Response Time', value: '< 1min' },
      { label: 'Qualified Leads', value: '+92%' }
    ]
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-brand-blue font-bold tracking-[0.4em] uppercase text-[10px] mb-6"
            >
              <BarChart2 className="w-4 h-4" />
              Proven Results
            </motion.div>
            <h3 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9]">
              CASE STUDIES OF <br />
              <span className="text-gradient uppercase">Digital Dominance</span>
            </h3>
          </div>
          <div className="lg:max-w-sm">
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
              We don't just deliver projects; we deliver measurable business outcomes. Explore how we've transformed local leaders into digital titans.
            </p>
            <motion.a 
              whileHover={{ x: 5 }}
              href="#contact" 
              className="inline-flex items-center gap-2 text-white font-bold text-sm group"
            >
              View All Case Studies
              <ArrowUpRight className="w-5 h-5 text-brand-blue group-hover:rotate-45 transition-transform" />
            </motion.a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group cursor-pointer h-full"
            >
              <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-10 glass-card h-full flex flex-col transition-all duration-500 hover:bg-white/[0.08] border-white/5 hover:border-brand-blue/30 hover:-translate-y-2">
                <div className="mb-6 sm:mb-8">
                  <p className="text-brand-cyan text-[10px] font-black uppercase tracking-[0.3em] mb-3">{study.category}</p>
                  <h4 className="text-2xl sm:text-3xl font-bold text-white leading-tight group-hover:text-brand-blue transition-colors">{study.title}</h4>
                </div>
                
                <div className="grid grid-cols-1 gap-4 mt-auto">
                  {study.metrics.map((metric, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/10 group-hover:border-brand-blue/20 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{metric.label}</p>
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <Target className="w-4 h-4 text-brand-blue" />
                        <span className="text-2xl sm:text-3xl font-black tracking-tighter">{metric.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Full Transmission</span>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>

                {/* Subtle Background Decoration */}
                <div className="absolute -right-4 -top-4 w-32 h-32 bg-brand-blue/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
