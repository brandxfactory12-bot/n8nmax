import { motion } from 'motion/react';
import { 
  Globe, 
  ArrowRight, 
  Bot, 
  Cpu, 
  Zap, 
  Scale, 
  Thermometer, 
  Sun 
} from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '1',
    title: 'AI Workflow Automation',
    description: 'Custom n8n & Make.com engines that handle lead intake, CRM updates, and customer follow-ups automatically.',
    icon: 'Bot',
    cta: 'Explore Automation'
  },
  {
    id: '2',
    title: 'High-Conversion Web',
    description: 'Lightning-fast, SEO-optimized sales machines engineered to turn local searchers into loyal clients.',
    icon: 'Globe',
    cta: 'View Web Solutions'
  },
  {
    id: '3',
    title: 'Smart Lead Generation',
    description: 'Automated funnels that qualify leads before they reach your inbox, eliminating tire-kickers.',
    icon: 'Zap',
    cta: 'Start Generating'
  },
  {
    id: '4',
    title: 'Managed AI Hosting',
    description: 'Premium, secure infrastructure designed for high-traffic and complex AI integrations with 99.9% uptime.',
    icon: 'Cpu',
    cta: 'Check Infrastructure'
  },
  {
    id: '5',
    title: 'Modern Law Firm AI',
    description: 'Intelligent intake systems and automated document routing for high-performance legal practices.',
    icon: 'Scale',
    cta: 'Legal Solutions'
  },
  {
    id: '6',
    title: 'Elite HVAC Automation',
    description: 'Custom booking and dispatch automation engines for high-volume residential service companies.',
    icon: 'Thermometer',
    cta: 'HVAC Solutions'
  },
  {
    id: '7',
    title: 'Solar Pro CRM Sync',
    description: 'Real-time lead velocity and CRM synchronization for elite solar sales and installation teams.',
    icon: 'Sun',
    cta: 'Solar Solutions'
  }
];

const IconMap: any = {
  Bot,
  Globe,
  Zap,
  Cpu,
  Scale,
  Thermometer,
  Sun
};

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-indigo/20 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-brand-blue font-bold tracking-[0.3em] uppercase text-xs mb-4"
            >
              <div className="w-8 h-[1px] bg-brand-blue" />
              Our Capabilities
            </motion.div>
            <h3 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter leading-[0.9]">
              ENGINEERED FOR <br />
              <span className="text-gradient uppercase">Maximum Impact</span>
            </h3>
          </div>
          <p className="text-slate-400 max-w-md text-lg sm:text-xl leading-relaxed font-light">
            We architect digital assets that work for you <span className="text-white font-medium">24/7</span>, powered by the latest in AI and web engineering.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative h-full"
              >
                <div className="glass-card p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] flex flex-col h-full transition-all duration-500 hover:bg-white/[0.08] border-white/5 hover:border-brand-blue/30 hover:-translate-y-2 relative overflow-hidden">
                  {/* Subtle Background Icon */}
                  <Icon className="absolute -right-8 -top-8 w-40 h-40 text-white/[0.02] group-hover:text-brand-blue/[0.05] transition-colors duration-500" />
                  
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-brand-blue/20 to-brand-indigo/20 rounded-2xl flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/10 group-hover:border-brand-blue/50">
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-brand-blue" />
                  </div>
                  
                  <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 group-hover:text-brand-blue transition-colors leading-tight relative z-10">{service.title}</h4>
                  <p className="text-slate-400 mb-8 sm:mb-10 flex-grow leading-relaxed text-sm font-light relative z-10">
                    {service.description}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5 relative z-10">
                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold text-white uppercase tracking-widest hover:text-brand-blue transition-colors"
                    >
                      {service.cta}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </a>
                  </div>

                  {/* Hover Glow */}
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
