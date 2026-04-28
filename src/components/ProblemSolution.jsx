import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';

const ProblemSolution = () => {
  const problems = [
    "Trop de CV non pertinents",
    "Temps perdu en tri manuel",
    "Entretiens inutiles",
    "Difficulté à trouver des profils spécialisés"
  ];

  const solutions = [
    "Matching intelligent par IA",
    "CV filtrés automatiquement",
    "Profils qualifiés uniquement",
    "Gain de temps énorme",
    "Recrutement simplifié"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
            Pourquoi changer votre façon de recruter ?
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Le recrutement logistique traditionnel est lent et coûteux. CoinCarrière automatise les tâches chronophages pour vous concentrer sur l'essentiel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Problems */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-slate-50 rounded-2xl p-8 border border-slate-100"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center">
                <XCircle size={18} />
              </span>
              Problèmes Actuels
            </h3>
            <ul className="space-y-4">
              {problems.map((prob, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-600">
                  <XCircle className="text-red-400 mt-1 flex-shrink-0" size={18} />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solutions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-brand-dark rounded-2xl p-8 shadow-xl relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-cyan/20 rounded-full blur-3xl"></div>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 relative z-10">
              <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle size={18} />
              </span>
              Solution CoinCarrière
            </h3>
            <ul className="space-y-4 relative z-10">
              {solutions.map((sol, idx) => (
                <li key={idx} className="flex items-start gap-3 text-brand-light">
                  <CheckCircle className="text-emerald-400 mt-1 flex-shrink-0" size={18} />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
