import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream">
      {/* Subtle grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22noise%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23noise)%22%2F%3E%3C%2Fsvg%3E')]"></div>
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Photo */}
          <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden mb-10 shadow-xl ring-4 ring-warm-100">
            <img 
              src="/photo_cv.png" 
              alt="Marin Boulard" 
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-10 text-ink max-w-4xl">
            Futur alternant en Business Development<br />
            <span className="text-warm-500 font-light">&</span>{' '}
            Ingénierie d'Affaires
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg lg:text-xl text-warm-700 leading-relaxed max-w-3xl mx-auto font-light"
        >
          Admis en Master Business Développement & Ingénierie d'Affaires, j'ai réalisé mon BUT3 en alternance comme Directeur Adjoint chez Lidl, où j'ai piloté le magasin leader de la région Auvergne-Rhône-Alpes sur la fidélité client. Familier avec les outils de la data (Power BI, Power Query) et la gestion d'indicateurs de performance (KPIs), j'allie une rigueur d'analyse issue de ma CPGE Économie-Gestion à une solide expérience de gestionnaire de centre de profit. Je recherche une alternance pour 2026-2027 en Business Développement.
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-warm-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[11px] uppercase tracking-[0.2em] font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
