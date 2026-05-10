import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Send, Globe, Dumbbell, Plane, BookOpen } from 'lucide-react';

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const PhoneIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const FadeInSection = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

const hobbies = [
  { icon: <Dumbbell size={20} strokeWidth={1.5} />, label: "Lutte", detail: "Compétiteur libre & gréco-romaine" },
  { icon: <Plane size={20} strokeWidth={1.5} />, label: "Voyages", detail: "Finlande, Grèce, Géorgie, Italie..." },
  { icon: <BookOpen size={20} strokeWidth={1.5} />, label: "Intérêts", detail: "Économie, géopolitique, histoire" },
  { icon: <Globe size={20} strokeWidth={1.5} />, label: "Analyse", detail: "Analyse de marché, stratégie" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-28 lg:py-36 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        {/* Hobbies */}
        <FadeInSection className="mb-24">
          <div className="text-center mb-12">
            <p className="text-[13px] uppercase tracking-[0.2em] font-semibold text-warm-500 mb-6">Au-delà du business</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-ink">Ce qui me définit</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {hobbies.map((hobby, idx) => (
              <motion.div key={idx} whileHover={{ y: -4, scale: 1.02 }} transition={{ duration: 0.3 }} className="bg-cream rounded-2xl p-6 text-center border border-warm-100 cursor-default">
                <div className="w-12 h-12 rounded-full bg-white border border-warm-100 flex items-center justify-center mx-auto mb-4 text-ink">
                  {hobby.icon}
                </div>
                <h4 className="font-semibold text-ink mb-1">{hobby.label}</h4>
                <p className="text-warm-500 text-sm font-light">{hobby.detail}</p>
              </motion.div>
            ))}
          </div>
        </FadeInSection>

        {/* Contact Card */}
        <FadeInSection>
          <div className="bg-ink rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              
              <div className="lg:col-span-2 p-12 lg:p-16 text-cream relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-warm-900 rounded-full blur-[100px] opacity-30"></div>
                
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.2em] font-semibold text-warm-500 mb-6">Contact</p>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">Prêt à accélérer ?</h2>
                    <p className="text-warm-300 mb-12 text-lg font-light leading-relaxed">
                      Je suis à la recherche d'une alternance pour mon Master en Ingénierie d'Affaires. Échangeons.
                    </p>
                  </div>
                  
                  <div className="space-y-6">
                    <a href="mailto:marinboulard@gmail.com" className="group flex items-center gap-4 text-warm-300 hover:text-cream transition-colors duration-300">
                      <div className="w-12 h-12 bg-warm-900/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Mail size={18} />
                      </div>
                      <span className="font-medium">marinboulard@gmail.com</span>
                    </a>
                    <a href="tel:0783587837" className="group flex items-center gap-4 text-warm-300 hover:text-cream transition-colors duration-300">
                      <div className="w-12 h-12 bg-warm-900/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <PhoneIcon size={18} />
                      </div>
                      <span className="font-medium">07 83 58 78 37</span>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-warm-300 hover:text-cream transition-colors duration-300">
                      <div className="w-12 h-12 bg-warm-900/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <LinkedinIcon size={18} />
                      </div>
                      <span className="font-medium">LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-3 bg-cream p-12 lg:p-16">
                <form action="https://formsubmit.co/marinboulard@gmail.com" method="POST" className="space-y-8">
                  <input type="hidden" name="_subject" value="Nouveau message depuis le Portfolio !" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="name" className="block text-[11px] font-semibold text-warm-700 mb-3 uppercase tracking-[0.15em]">Nom / Entreprise</label>
                      <input type="text" id="name" name="name" required className="w-full bg-white border border-warm-100 rounded-xl px-5 py-4 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-all duration-300 shadow-sm text-ink" placeholder="Jean Dupont" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-[11px] font-semibold text-warm-700 mb-3 uppercase tracking-[0.15em]">Email</label>
                      <input type="email" id="email" name="email" required className="w-full bg-white border border-warm-100 rounded-xl px-5 py-4 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-all duration-300 shadow-sm text-ink" placeholder="jean@entreprise.com" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-[11px] font-semibold text-warm-700 mb-3 uppercase tracking-[0.15em]">Message</label>
                    <textarea id="message" name="message" required rows="4" className="w-full bg-white border border-warm-100 rounded-xl px-5 py-4 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-all duration-300 shadow-sm resize-none text-ink" placeholder="Comment pouvons-nous collaborer ?"></textarea>
                  </div>
                  
                  <button type="submit" className="bg-ink text-cream font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-warm-900 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer text-sm uppercase tracking-[0.06em]">
                    Envoyer
                    <Send size={16} />
                  </button>
                </form>
              </div>
              
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Contact;
