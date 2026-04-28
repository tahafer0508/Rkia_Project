import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand-blue rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Background decorations */}
          <div className="absolute top-[-50%] left-[-10%] w-[300px] h-[300px] rounded-full bg-brand-cyan/30 blur-3xl"></div>
          <div className="absolute bottom-[-50%] right-[-10%] w-[300px] h-[300px] rounded-full bg-white/10 blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Transformez votre recrutement logistique dès aujourd'hui
            </h2>
            <p className="text-brand-light text-lg mb-10 max-w-2xl mx-auto">
              Rejoignez plus de 120 entreprises qui ont déjà optimisé leur processus de recrutement avec CoinCarrière.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-brand-blue hover:bg-slate-50 px-8 py-4 rounded-xl font-bold transition-all shadow-lg text-lg">
                Essai gratuit
              </button>
              <button className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white px-8 py-4 rounded-xl font-bold transition-all text-lg">
                Planifier une démo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
