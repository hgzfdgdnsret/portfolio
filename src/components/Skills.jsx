import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Database, Code, Briefcase, Award, CheckCircle2 } from 'lucide-react';

const FadeInSection = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

const Skills = () => {
  const categories = [
    {
      title: "Data & Analyse",
      icon: <Database size={22} strokeWidth={1.5} />,
      skills: ["Power BI", "Excel (TCD, Power Query)"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Python (Pandas)",
      icon: <Code size={22} strokeWidth={1.5} />,
      skills: ["Lecture/Nettoyage de données", "Analyse de volumes complexes", "Automatisation pragmatique"],
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Écosystème Business",
      icon: <Briefcase size={22} strokeWidth={1.5} />,
      skills: ["CRM (Salesforce)", "Flux CRM vers ERP (SAP)", "Optimisation des processus"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Stratégie & Leadership",
      icon: <Award size={22} strokeWidth={1.5} />,
      skills: ["Raisonnement critique", "Décision orientée ROI", "Négociation & aisance relationnelle", "Maîtrise des langues", "Leadership d'équipe"],
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="expertise" className="py-28 lg:py-36 bg-cream">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInSection className="text-center mb-20">
          <p className="text-[13px] uppercase tracking-[0.2em] font-semibold text-warm-500 mb-6">Compétences</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-ink">Mon Arsenal</h2>
          <p className="text-warm-700 max-w-2xl mx-auto text-xl font-light">
            Utiliser le bon outil pour le bon problème. Auto-formation continue sur les technologies de la donnée et de la relation client.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <FadeInSection key={idx} delay={idx * 0.1}>
              <div className="group relative bg-white rounded-[1.5rem] overflow-hidden border border-warm-100 transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] h-full">
                <div className="h-44 overflow-hidden relative">
                  <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/5 transition-colors duration-700 z-10"></div>
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover transform transition-transform duration-[1.5s] group-hover:scale-110" />
                </div>
                
                <div className="p-8 relative z-20 -mt-8">
                  <div className="w-14 h-14 bg-cream rounded-2xl shadow-sm flex items-center justify-center mb-6 border border-warm-100 text-ink group-hover:scale-110 transition-transform duration-500">
                    {cat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-ink mb-5">{cat.title}</h3>
                  <ul className="space-y-3">
                    {cat.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-3 text-warm-700">
                        <CheckCircle2 size={18} className="text-warm-300 shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span className="font-light text-[15px]">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
