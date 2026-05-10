import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Calendar, ShoppingCart, Wine, GraduationCap, BookOpen } from 'lucide-react';

const FadeInSection = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

const timeline = [
  {
    title: "Directeur Adjoint Manager",
    entity: "Lidl",
    period: "2024 – 2025",
    type: "Alternance",
    icon: <ShoppingCart size={22} strokeWidth={1.5} />,
    color: "bg-ink text-cream",
    tagColor: "bg-warm-100 text-ink",
    highlights: [
      "Pilotage du magasin leader (Top 1) de la région AURA sur la fidélité client.",
      "Management direct et animation commerciale d'une équipe de 4 à 6 personnes.",
      "Analyse des KPIs et mise en place d'actions correctives (baisse significative de la démarque inconnue).",
      "Gestion d'un centre de profit : approvisionnement, merchandising et satisfaction client."
    ]
  },
  {
    title: "BUT3 Techniques de Commercialisation",
    entity: "IUT",
    period: "2023 – 2025",
    type: "Diplôme",
    icon: <GraduationCap size={22} strokeWidth={1.5} />,
    color: "bg-cream text-ink border border-warm-200",
    tagColor: "bg-warm-100 text-ink",
    highlights: [
      "Spécialisation en Business Development et gestion de la relation client.",
      "Formation axée sur la prospection, la négociation B2B et la stratégie commerciale.",
      "Réalisation d'un mémoire stratégique sur le programme de fidélité Lidl+."
    ]
  },
  {
    title: "Business Developer B2B & B2C",
    entity: "Le Caveau Stéphanois",
    period: "Été 2023",
    type: "Stage",
    icon: <Wine size={22} strokeWidth={1.5} />,
    color: "bg-ink text-cream",
    tagColor: "bg-warm-100 text-ink",
    highlights: [
      "Prospection active et commercialisation de vins et spiritueux sur une cible B2B et B2C.",
      "Développement des ventes par une approche consultative et technique (terroirs, cépages).",
      "Gestion de la relation client haut de gamme et fidélisation."
    ]
  },
  {
    title: "CPGE ENS D2 & Licence Éco-Gestion",
    entity: "Lycée Juliette Récamier & Lyon 2",
    period: "2021 – 2023",
    type: "Diplôme",
    icon: <BookOpen size={22} strokeWidth={1.5} />,
    color: "bg-cream text-ink border border-warm-200",
    tagColor: "bg-warm-100 text-ink",
    highlights: [
      "Classe préparatoire aux grandes écoles (CPGE) ENS D2 Paris-Saclay.",
      "Double cursus exigeant validé avec une Licence en Économie et Gestion.",
      "Acquisition d'une forte rigueur analytique, capacité de synthèse et modélisation économique."
    ]
  }
];

const Experience = () => {
  return (
    <section id="parcours" className="py-28 lg:py-36 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInSection className="text-center mb-24">
          <p className="text-[13px] uppercase tracking-[0.2em] font-semibold text-warm-500 mb-6">Parcours</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-ink">Expérience & Formation</h2>
          <p className="text-warm-700 max-w-2xl mx-auto text-xl font-light">
            Une base académique analytique solide (Prépa), couplée à une réelle expérience du terrain et de la vente.
          </p>
        </FadeInSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-warm-200 -translate-x-1/2"></div>
          
          <div className="flex flex-col gap-16 lg:gap-24">
            {timeline.map((item, idx) => (
              <FadeInSection key={idx} delay={idx * 0.1}>
                <div className={`lg:flex items-start gap-16 ${idx % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                  
                  {/* Content */}
                  <div className={`lg:w-[calc(50%-2rem)] ${idx % 2 === 0 ? 'lg:text-right' : ''}`}>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-widest font-semibold mb-6 ${item.tagColor}`}>
                      <Calendar size={14} strokeWidth={2} />
                      {item.period} · {item.type}
                    </div>
                    
                    <h3 className="text-2xl lg:text-3xl font-bold text-ink mb-3">{item.title}</h3>
                    <p className="text-warm-500 text-lg font-medium mb-8 flex items-center gap-2 ${idx % 2 === 0 ? 'lg:justify-end' : ''}">
                      <MapPin size={16} className="shrink-0" />
                      {item.entity}
                    </p>
                    
                    <ul className={`space-y-4 ${idx % 2 === 0 ? 'lg:ml-auto' : ''}`}>
                      {item.highlights.map((h, hIdx) => (
                        <li key={hIdx} className={`flex items-start gap-3 text-warm-700 font-light ${idx % 2 === 0 ? 'lg:flex-row-reverse lg:text-right' : ''}`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-warm-400 mt-2.5 shrink-0"></div>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Timeline node */}
                  <div className="hidden lg:flex w-16 shrink-0 flex-col items-center relative">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-md z-10 ${item.color}`}>
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-[calc(50%-2rem)]"></div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
