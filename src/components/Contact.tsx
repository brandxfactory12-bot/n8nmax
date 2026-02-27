import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageSquare, User, Briefcase, Send, Calendar as CalendarIcon, CheckCircle2, ArrowRight, Phone, DollarSign, Clock, Search } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://formspree.io/f/mojnyrdr', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const data = await response.json();
        if (Object.hasOwn(data, 'errors')) {
          alert(data['errors'].map((error: any) => error['message']).join(', '));
        } else {
          alert('Oops! There was a problem submitting your form');
        }
      }
    } catch (error) {
      alert('Oops! There was a problem submitting your form');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-blue/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-brand-blue font-bold tracking-[0.4em] uppercase text-[10px] mb-8"
            >
              <div className="w-8 h-[1px] bg-brand-blue" />
              Get In Touch
            </motion.div>
            
            <h3 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] sm:leading-[0.9] mb-6 sm:mb-8">
              READY TO <br />
              <span className="text-gradient uppercase">Ascend?</span>
            </h3>
            
            <p className="text-slate-400 text-base sm:text-xl mb-10 sm:mb-12 leading-relaxed font-light">
              Stop settling for generic solutions. Let's build the <span className="text-white font-medium">automated future</span> of your business together.
            </p>

            <div className="space-y-6 sm:space-y-10">
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-4 sm:gap-6 group cursor-pointer"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass-card rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-blue/20 transition-colors">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-brand-blue" />
                </div>
                <div>
                  <p className="text-slate-500 text-[8px] sm:text-[10px] font-black uppercase tracking-widest mb-1">Direct Email</p>
                  <p className="text-lg sm:text-xl font-bold text-white">hello@n8nmax.online</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-4 sm:gap-6 group cursor-pointer"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass-card rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                  <CalendarIcon className="w-5 h-5 sm:w-6 sm:h-6 text-brand-cyan" />
                </div>
                <div>
                  <p className="text-slate-500 text-[8px] sm:text-[10px] font-black uppercase tracking-widest mb-1">Strategy Call</p>
                  <p className="text-lg sm:text-xl font-bold text-white">Book on Calendly</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-4 sm:gap-6 group cursor-pointer"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass-card rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-indigo/20 transition-colors">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-brand-indigo" />
                </div>
                <div>
                  <p className="text-slate-500 text-[8px] sm:text-[10px] font-black uppercase tracking-widest mb-1">Instant Chat</p>
                  <p className="text-lg sm:text-xl font-bold text-white">WhatsApp Business</p>
                </div>
              </motion.div>
            </div>

            <div className="mt-20 p-10 glass-card rounded-[2.5rem] border-brand-blue/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 blur-3xl rounded-full -mr-16 -mt-16" />
              <p className="text-white text-lg font-medium mb-6 relative z-10 leading-relaxed">
                "The ROI was immediate. N8NMAX didn't just build a site; they built a system that generates revenue 24/7."
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <img 
                  src="https://picsum.photos/seed/client-ceo/100/100" 
                  alt="Client" 
                  className="w-12 h-12 rounded-2xl object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-sm font-bold text-white">Jonathan Vance</p>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Founder, Vance Logistics</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-2xl border-white/10 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6 sm:space-y-8" 
                    onSubmit={handleSubmit}
                  >
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Full Name</label>
                        <div className="relative group">
                          <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                          <input 
                            required
                            type="text" 
                            name="name"
                            placeholder="John Doe" 
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Email Address</label>
                        <div className="relative group">
                          <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                          <input 
                            required
                            type="email" 
                            name="email"
                            placeholder="john@agency.com" 
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Phone Number</label>
                        <div className="relative group">
                          <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                          <input 
                            type="tel" 
                            name="phone"
                            placeholder="+1 (555) 000-0000" 
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Industry</label>
                        <div className="relative group">
                          <Briefcase className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                          <select 
                            name="industry"
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all appearance-none cursor-pointer"
                          >
                            <option className="bg-brand-navy">Local Service (Plumbing/HVAC)</option>
                            <option className="bg-brand-navy">E-commerce / Retail</option>
                            <option className="bg-brand-navy">SaaS / Tech Startup</option>
                            <option className="bg-brand-navy">Professional Services</option>
                            <option className="bg-brand-navy">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Estimated Budget</label>
                        <div className="relative group">
                          <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                          <select 
                            name="budget"
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all appearance-none cursor-pointer"
                          >
                            <option className="bg-brand-navy">$2k - $5k</option>
                            <option className="bg-brand-navy">$5k - $10k</option>
                            <option className="bg-brand-navy">$10k - $25k</option>
                            <option className="bg-brand-navy">$25k+</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Timeline</label>
                        <div className="relative group">
                          <Clock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                          <select 
                            name="timeline"
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all appearance-none cursor-pointer"
                          >
                            <option className="bg-brand-navy">Urgent (ASAP)</option>
                            <option className="bg-brand-navy">1-2 Months</option>
                            <option className="bg-brand-navy">3+ Months</option>
                            <option className="bg-brand-navy">Just Researching</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">How did you hear about us?</label>
                      <div className="relative group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                        <select 
                          name="referral"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all appearance-none cursor-pointer"
                        >
                          <option className="bg-brand-navy">Google Search</option>
                          <option className="bg-brand-navy">Social Media (LinkedIn/X)</option>
                          <option className="bg-brand-navy">Referral / Word of Mouth</option>
                          <option className="bg-brand-navy">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Project Vision</label>
                      <div className="relative group">
                        <MessageSquare className="absolute left-5 top-6 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                        <textarea 
                          required
                          name="message"
                          placeholder="What are we building together?" 
                          rows={5}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-brand-blue focus:bg-white/[0.05] outline-none transition-all resize-none"
                        />
                      </div>
                    </div>

                    <motion.button 
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      disabled={loading}
                      className="w-full py-6 bg-gradient-brand text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-[0_20px_50px_rgba(59,130,246,0.2)] disabled:opacity-70"
                    >
                      {loading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Initiate Project
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </motion.button>
                    
                    <div className="flex items-center justify-center gap-8 pt-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">NDA Protected</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">24h Response</span>
                      </div>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-20 text-center"
                  >
                    <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                    </div>
                    <h4 className="text-4xl font-extrabold mb-4 tracking-tight">MISSION RECEIVED</h4>
                    <p className="text-slate-400 text-lg max-w-sm mx-auto mb-10">
                      Our strategists are reviewing your project. Expect a transmission within 24 hours.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="px-8 py-4 glass-card hover:bg-white/10 rounded-2xl font-bold text-sm transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
