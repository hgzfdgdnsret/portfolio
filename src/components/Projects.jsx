import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Database, ChevronRight, ChevronDown, FileText, BarChart, LineChart } from 'lucide-react';

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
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

const ExpandableCard = ({ project }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="bg-white rounded-[1.5rem] border border-warm-100 overflow-hidden transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] hover:-translate-y-1">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full text-left p-8 flex items-start justify-between gap-4 cursor-pointer">
        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-xl bg-cream border border-warm-100 flex items-center justify-center shrink-0 text-ink">
            {project.icon}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-warm-500 mb-2">{project.type}</p>
            <h4 className="text-lg font-bold text-ink mb-1">{project.title}</h4>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tech.map((t, i) => (
                <span key={i} className="px-3 py-1 bg-cream text-warm-700 text-xs font-medium rounded-lg border border-warm-100">{t}</span>
              ))}
            </div>
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-warm-300 shrink-0 mt-1">
          <ChevronDown size={20} />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-8 pt-0 border-t border-warm-100">
              <p className="text-warm-700 font-light leading-relaxed mt-6 mb-6">{project.description}</p>
              <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-ink text-cream px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:bg-warm-900 hover:-translate-y-0.5 hover:shadow-lg">
                <GithubIcon size={16} />
                Voir sur GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Projects = () => {
  const githubProjects = [
    {
      title: "Dassault S&OP Analytics",
      description: "Ce projet simule une architecture Data orientée Sales & Operations Planning (S&OP) chez Dassault Aviation. Face à un carnet de commandes historique à l'export, l'objectif est d'identifier les goulots d'étranglement capacitaires de la Supply Chain (focus marché indien). Question clé : Quels contrats commerciaux sont financièrement à risque à cause des retards logistiques (Tata, HAL, Reliance) ?",
      tech: ["Data", "CRM", "ERP", "S&OP"],
      type: "Cas d'entraînement Pratique Avancé",
      link: "https://github.com/hgzfdgdnsret/Dassault-SOP-Analytics",
      icon: <LineChart size={20} strokeWidth={1.5} />
    },
    {
      title: "Stratégie B2B & Salesforce (Air Liquide)",
      description: "Ce projet simule un cycle de vente B2B complexe dans les gaz industriels. J'ai modélisé l'activité d'Air Liquide pour démontrer comment un pipeline Data complet — de la génération de données brutes via Python jusqu'à la BI dans Salesforce — permet de piloter la croissance.",
      tech: ["Salesforce", "Python", "Business Dev"],
      type: "Projet d'Entraînement",
      link: "https://github.com/hgzfdgdnsret/b2b-sales-strategy-salesforce",
      icon: <BarChart size={20} strokeWidth={1.5} />
    },
    {
      title: "Analyse SAP MM/SD",
      description: "Simulation d'une mission de consultant Data/SAP. L'enjeu est de briser le silo entre le module MM (Achats) et SD (Ventes) pour répondre à une question critique : Quels produits génèrent réellement du profit après déduction des coûts de revient et des remises ?",
      tech: ["Python (Pandas)", "SAP MM", "SAP SD"],
      type: "Projet d'Entraînement",
      link: "https://github.com/hgzfdgdnsret/sap-mm-sd-analysis/blob/main/README.md",
      icon: <Database size={20} strokeWidth={1.5} />
    }
  ];

  return (
    <section id="projets" className="py-28 lg:py-36 bg-cream">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInSection className="text-center mb-20">
          <p className="text-[13px] uppercase tracking-[0.2em] font-semibold text-warm-500 mb-6">Projets</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-ink">La Preuve par l'Action</h2>
          <p className="text-warm-700 max-w-2xl mx-auto text-xl font-light">
            De la stratégie opérationnelle au déploiement d'outils analytiques.
          </p>
        </FadeInSection>

        {/* Highlight: Lidl+ Memoir */}
        <FadeInSection className="mb-20">
          <div className="bg-white rounded-[2rem] border border-warm-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream text-ink text-sm font-semibold mb-8 w-fit border border-warm-100">
                  <FileText size={16} />
                  Mémoire Stratégique
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight text-ink leading-[1.1]">Étude Lidl+ : Stratégie & Fidélité</h3>
                <p className="text-warm-700 mb-8 text-lg font-light leading-relaxed">
                  Enquête terrain et optimisation de la fidélité client. J'ai mené une analyse de marché complète couplée à une enquête qualitative et quantitative via Sphinx IQ3.
                </p>
                
                <div className="space-y-5 mb-10">
                  {[
                    { n: "1", t: "Analyse Stratégique", d: "Enjeux du marché retail discount et positionnement concurrentiel." },
                    { n: "2", t: "Étude Sphinx IQ3", d: "Enquête terrain qualitative et quantitative." },
                    { n: "3", t: "Recommandations", d: "Plans d'action concrets pour optimiser l'adoption et le ROI." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-full bg-cream border border-warm-100 flex items-center justify-center shrink-0 text-sm font-bold text-ink">{item.n}</div>
                      <div>
                        <h4 className="font-semibold text-ink">{item.t}</h4>
                        <p className="text-warm-500 text-sm font-light">{item.d}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <a href="https://1drv.ms/b/c/c5c4c04342833cbb/IQBzjb94NIhCQ6A5XnU_s02UATpVpxYIqfmrfXnPhDx4Mgk?e=V6xxBP" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-warm-900 hover:-translate-y-1 hover:shadow-xl w-fit">
                  Télécharger le rapport complet
                  <ChevronRight size={18} />
                </a>
              </div>
              
              <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full bg-cream border-l border-warm-100">
                {/* PDF Preview iframe */}
                <iframe 
                  src="/Projet_tutore_Marin_Boulard.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH" 
                  className="absolute inset-0 w-full h-full border-0"
                  title="Aperçu du Mémoire Lidl+"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* GitHub Projects — Expandable Cards */}
        <FadeInSection>
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-white rounded-xl shadow-sm border border-warm-100 text-ink">
              <GithubIcon size={24} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-ink">Les Laboratoires Personnels</h3>
          </div>
        </FadeInSection>
        
        <div className="flex flex-col gap-5">
          {githubProjects.map((project, index) => (
            <FadeInSection key={index} delay={index * 0.1}>
              <ExpandableCard project={project} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
