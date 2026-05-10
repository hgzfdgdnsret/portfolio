import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, TrendingUp, Zap } from 'lucide-react';

const FadeInSection = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="vision" className="py-28 lg:py-36 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <FadeInSection>
              <p className="text-[13px] uppercase tracking-[0.2em] font-semibold text-warm-500 mb-6">À propos</p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-ink leading-[1.1]">La donnée au service du terrain</h2>
            </FadeInSection>
            
            <FadeInSection delay={0.15}>
              <p className="text-warm-700 mb-8 text-lg font-light leading-relaxed">
                En tant que futur Ingénieur d'Affaires, je m'appuie sur la donnée et les outils métiers (Power BI, Python, CRM) pour analyser l'information et piloter la performance.
              </p>
              <p className="text-warm-700 mb-10 text-lg font-light leading-relaxed">
                Sans être un expert IT, ma capacité à comprendre la data et à l'exploiter me permet de cibler les opportunités commerciales, de résoudre des problématiques complexes et d'orienter les décisions de manière pragmatique.
              </p>
            </FadeInSection>
            
            <div className="flex flex-col gap-8">
              <FadeInSection delay={0.25}>
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-ink shrink-0">
                    <Target size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-ink">Stratégie & KPI</h3>
                    <p className="text-warm-500 font-light">Définition d'indicateurs de performance et alignement sur les objectifs business.</p>
                  </div>
                </div>
              </FadeInSection>
              
              <FadeInSection delay={0.35}>
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-ink shrink-0">
                    <Zap size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-ink">Data & Analyse</h3>
                    <p className="text-warm-500 font-light">Compréhension des flux de données, dashboards Power BI et automatisation Python.</p>
                  </div>
                </div>
              </FadeInSection>
              
              <FadeInSection delay={0.45}>
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-ink shrink-0">
                    <TrendingUp size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-ink">Business Development</h3>
                    <p className="text-warm-500 font-light">Identification de leviers de croissance, gestion CRM et optimisation opérationnelle.</p>
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
          
          <FadeInSection delay={0.2} className="relative">
            <div className="relative h-[550px] lg:h-[650px] rounded-[2rem] overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop" alt="Strategic Business Meeting" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent"></div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default About;
