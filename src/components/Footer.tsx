import { Rocket, Twitter, Linkedin, Github, Instagram, Zap, Shield, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-32 pb-12 relative overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-blue/5 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-16 mb-16 sm:mb-24">
          <div className="lg:col-span-4">
            <a href="/" className="flex items-center gap-3 mb-6 sm:mb-8 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-brand rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-blue/20 group-hover:scale-110 transition-transform duration-500">
                <Rocket className="text-white w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tighter text-white leading-none">N8N<span className="text-brand-blue">MAX</span></span>
                <span className="text-[8px] font-black tracking-[0.4em] text-slate-500 uppercase mt-1">Digital Agency</span>
              </div>
            </a>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 font-light">
              We architect the future of local business through <span className="text-white font-medium">elite automation</span> and high-performance digital assets.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all duration-300 border border-white/5 hover:border-brand-blue/50 group"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-6 sm:mb-8">Capabilities</h5>
            <ul className="space-y-3 sm:space-y-4">
              {['AI Automation', 'Elite Web Design', 'Lead Systems', 'Cloud Infrastructure'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-slate-500 text-sm hover:text-brand-blue transition-colors font-medium">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-6 sm:mb-8">Intelligence</h5>
            <ul className="space-y-3 sm:space-y-4">
              <li><a href="#portfolio" className="text-slate-500 text-sm hover:text-brand-blue transition-colors font-medium">Case Studies</a></li>
              <li><a href="#how-it-works" className="text-slate-500 text-sm hover:text-brand-blue transition-colors font-medium">Methodology</a></li>
              <li><a href="#contact" className="text-slate-500 text-sm hover:text-brand-blue transition-colors font-medium">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h5 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-6 sm:mb-8">Headquarters</h5>
            <div className="space-y-4 sm:space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand-blue" />
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  123 Automation Way, Suite 500<br />
                  Silicon Valley, CA 94025
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-brand-blue" />
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  transmissions@n8nmax.com
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
              © {currentYear} N8NMAX ARCHITECTURE
            </p>
            <div className="hidden md:flex gap-6">
              <a href="#" className="text-slate-600 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-slate-600 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">Terms</a>
            </div>
          </div>
          
          <div className="flex items-center gap-4 px-6 py-3 glass-card rounded-2xl border-emerald-500/20">
            <div className="relative">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            </div>
            <span className="text-[10px] text-emerald-500 font-black tracking-[0.2em] uppercase">All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
